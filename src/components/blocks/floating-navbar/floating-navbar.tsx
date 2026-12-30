'use client';

import * as React from 'react';
import { Icon } from '@iconify/react';
import { AnimatePresence, motion } from 'motion/react';
import { useSfx } from '@/hooks/useSfx';
import { cn } from '@/lib/utils';
import { spring, useReducedMotion } from '@/components/ui-kit/motion';
import { DemoLogo } from './demo-logo';
import {
  FLOATING_NAV_ACTIONS,
  FLOATING_NAV_ITEMS,
  type FloatingNavItem,
  type FloatingNavLink,
} from './menu-data';


/* ------------------------------------------------------------------ */
/* Context                                                             */
/* ------------------------------------------------------------------ */

interface FloatingNavbarContextValue {
  navigate: (href: string) => (event: React.MouseEvent) => void;
  hoverSound: (index: number) => void;
}

const FloatingNavbarContext = React.createContext<FloatingNavbarContextValue | null>(null);

function useFloatingNavbar(): FloatingNavbarContextValue {
  const ctx = React.useContext(FloatingNavbarContext);
  if (!ctx) throw new Error('FloatingNavbar parts must render inside <FloatingNavbar>.');
  return ctx;
}

/* ------------------------------------------------------------------ */
/* Parts                                                               */
/* ------------------------------------------------------------------ */

export interface FloatingNavbarLogoProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  name?: string;
  logo?: React.ReactNode;
}

const FloatingNavbarLogo = React.forwardRef<HTMLAnchorElement, FloatingNavbarLogoProps>(
  ({ name = 'Acme', logo, href = '/', className, ...props }, ref) => {
    const { navigate } = useFloatingNavbar();
    return (
      <a
        ref={ref}
        href={href}
        aria-label={`${name} home`}
        data-slot="floating-navbar-logo"
        onClick={navigate(href)}
        className={cn('flex shrink-0 items-center rounded-full outline-offset-4', className)}
        {...props}
      >
        {logo ?? <DemoLogo className="size-7" />}
      </a>
    );
  }
);
FloatingNavbarLogo.displayName = 'FloatingNavbarLogo';

/** Three lines that morph into an X. */
function MenuGlyph({ open }: { open: boolean }) {
  const reduce = useReducedMotion();
  const transition = reduce ? { duration: 0 } : spring.slow;
  const line = 'absolute left-0 h-[1.5px] w-full rounded-full bg-current';
  return (
    <span className="relative block h-3 w-4" aria-hidden="true">
      <motion.span className={line} style={{ top: 0 }} animate={open ? { y: 5.25, rotate: 45 } : { y: 0, rotate: 0 }} transition={transition} />
      <motion.span className={line} style={{ top: 5.25 }} animate={{ opacity: open ? 0 : 1, scaleX: open ? 0.4 : 1 }} transition={transition} />
      <motion.span className={line} style={{ top: 10.5 }} animate={open ? { y: -5.25, rotate: -45 } : { y: 0, rotate: 0 }} transition={transition} />
    </span>
  );
}

export interface FloatingNavbarLinkGridProps extends React.HTMLAttributes<HTMLDivElement> {
  links: FloatingNavLink[];
}

const FloatingNavbarLinkGrid = React.forwardRef<HTMLDivElement, FloatingNavbarLinkGridProps>(
  ({ links, className, ...props }, ref) => {
    const { navigate, hoverSound } = useFloatingNavbar();
    return (
      <div ref={ref} role="menu" data-slot="floating-navbar-links" className={cn('grid gap-1 @lg:grid-cols-2', className)} {...props}>
        {links.map((link, i) => (
          <a
            key={link.href + link.label}
            href={link.href}
            role="menuitem"
            onClick={navigate(link.href)}
            onMouseEnter={() => hoverSound(i + 2)}
            className="group/link flex items-start gap-3 rounded-2xl p-2.5 transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
          >
            {link.icon ? (
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground transition-colors group-hover/link:bg-primary group-hover/link:text-primary-foreground">
                <Icon icon={link.icon} width={20} height={20} aria-hidden="true" />
              </span>
            ) : null}
            <span className="min-w-0">
              <span className="block text-[13px] font-semibold">{link.label}</span>
              {link.description ? (
                <span className="mt-0.5 block text-xs text-muted-foreground">{link.description}</span>
              ) : null}
            </span>
          </a>
        ))}
      </div>
    );
  }
);
FloatingNavbarLinkGrid.displayName = 'FloatingNavbarLinkGrid';

/* ------------------------------------------------------------------ */
/* Root                                                                */
/* ------------------------------------------------------------------ */

export interface FloatingNavbarProps extends Omit<React.HTMLAttributes<HTMLElement>, 'children'> {
  /** `fixed` floats over the page; `absolute` floats inside a positioned parent. */
  position?: 'fixed' | 'absolute';
  brandName?: string;
  logo?: React.ReactNode;
  homeHref?: string;
  items?: FloatingNavItem[];
  login?: { label: string; href: string } | null;
  cta?: typeof FLOATING_NAV_ACTIONS.cta;
  /** Soft clicks on hover and when the pill opens or closes. */
  sound?: boolean;
  /** Called for every link click; return `false` to cancel navigation. */
  onNavigate?: (href: string) => boolean | void;
}

const FloatingNavbar = React.forwardRef<HTMLElement, FloatingNavbarProps>(
  (
    {
      position = 'fixed',
      brandName = 'Acme',
      logo,
      homeHref = '/',
      items = FLOATING_NAV_ITEMS,
      login = FLOATING_NAV_ACTIONS.login ?? null,
      cta = FLOATING_NAV_ACTIONS.cta,
      sound = true,
      onNavigate,
      className,
      onPointerDown,
      ...props
    },
    ref
  ) => {
    const reduce = useReducedMotion();
    /** Desktop: index of the item whose links are shown. */
    const [openIndex, setOpenIndex] = React.useState<number | null>(null);
    /** Narrow widths: the full menu is shown. */
    const [mobileOpen, setMobileOpen] = React.useState(false);
    const [hoverIndex, setHoverIndex] = React.useState<number | null>(null);
    const closeTimer = React.useRef<number | undefined>(undefined);
    const pillId = React.useId();

    const sfx = useSfx({ storageKey: 'nextjsshop-sound' });
    const soundRef = React.useRef(sound);
    React.useEffect(() => {
      soundRef.current = sound;
    }, [sound]);

    // Hover clicks play once a pointer press has unlocked audio (browser autoplay rules).
    const hoverSound = React.useCallback(
      (index: number) => {
        if (soundRef.current) sfx.key(index);
      },
      [sfx]
    );
    const toggleSound = React.useCallback(
      (on: boolean) => {
        if (!soundRef.current) return;
        sfx.unlock();
        sfx.toggle(on);
      },
      [sfx]
    );

    const navigate = React.useCallback(
      (href: string) => (event: React.MouseEvent) => {
        if (onNavigate?.(href) === false) {
          event.preventDefault();
          return;
        }
        // Same-page anchors: close any open menu so the pill does not cover the target.
        setOpenIndex(null);
        setHoverIndex(null);
        setMobileOpen(false);
      },
      [onNavigate]
    );

    const setOpen = (index: number | null) => {
      if ((openIndex === null) !== (index === null)) toggleSound(index !== null);
      setOpenIndex(index);
    };

    const toggleMobile = () => {
      toggleSound(!mobileOpen);
      setMobileOpen(!mobileOpen);
    };

    React.useEffect(() => () => window.clearTimeout(closeTimer.current), []);

    React.useEffect(() => {
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key !== 'Escape') return;
        setOpenIndex(null);
        setMobileOpen(false);
      };
      document.addEventListener('keydown', onKeyDown);
      return () => document.removeEventListener('keydown', onKeyDown);
    }, []);

    const openLinks = openIndex !== null ? items[openIndex]?.links : undefined;
    const expanded = mobileOpen || Boolean(openLinks);
    const ctx = React.useMemo(() => ({ navigate, hoverSound }), [navigate, hoverSound]);

    const enterItem = (index: number) => {
      window.clearTimeout(closeTimer.current);
      if (index !== hoverIndex) hoverSound(index);
      setHoverIndex(index);
      if (items[index]?.links?.length) setOpen(index);
      else if (openIndex !== null) setOpen(null);
    };

    return (
      <FloatingNavbarContext.Provider value={ctx}>
        <header
          ref={ref}
          data-slot="floating-navbar"
          data-expanded={expanded ? 'true' : 'false'}
          onPointerDown={(event) => {
            if (soundRef.current) sfx.unlock();
            onPointerDown?.(event);
          }}
          className={cn(
            '@container pointer-events-none inset-x-0 top-4 z-50 flex justify-center px-3 font-sans text-foreground antialiased sm:px-4 @2xl:top-6',
            position === 'fixed' ? 'fixed' : 'absolute',
            className
          )}
          {...props}
        >
          <motion.div
            layout
            transition={reduce ? { duration: 0 } : spring.slow}
            style={{ borderRadius: 24 }}
            onMouseLeave={() => {
              closeTimer.current = window.setTimeout(() => {
                setHoverIndex(null);
                setOpen(null);
              }, 160);
            }}
            onMouseEnter={() => window.clearTimeout(closeTimer.current)}
            className="pointer-events-auto w-full overflow-hidden border border-border bg-background/85 shadow-lg shadow-black/5 backdrop-blur-xl @2xl:w-[32rem]"
          >
            {/* Top row */}
            <motion.div layout="position" className="flex h-13 items-center gap-2 pr-2.5 pl-3.5">
              <FloatingNavbarLogo name={brandName} logo={logo} href={homeHref} />

              <nav aria-label="Primary" className="hidden flex-1 items-center @2xl:flex">
                <ul className="flex items-center">
                  {items.map((item, index) => {
                    const hasLinks = Boolean(item.links?.length);
                    const isOpen = openIndex === index;
                    const trigger =
                      'relative z-10 flex h-8 items-center gap-0.5 rounded-full px-2.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none data-[open=true]:text-foreground';
                    return (
                      <li key={item.label} className="relative" onMouseEnter={() => enterItem(index)}>
                        {hoverIndex === index ? (
                          <motion.span
                            layoutId={pillId}
                            transition={reduce ? { duration: 0 } : spring.moderate}
                            className="absolute inset-0 rounded-full bg-muted"
                            aria-hidden="true"
                          />
                        ) : null}
                        {hasLinks ? (
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-haspopup="menu"
                            data-open={isOpen ? 'true' : undefined}
                            data-demo-target={index === 0 ? 'floating-navbar-item' : undefined}
                            onClick={() => setOpen(isOpen ? null : index)}
                            onFocus={() => enterItem(index)}
                            className={cn(trigger, 'cursor-pointer')}
                          >
                            {item.label}
                            <Icon
                              icon="solar:alt-arrow-down-bold-duotone"
                              width={14}
                              height={14}
                              aria-hidden="true"
                              className={cn('transition-transform duration-200', isOpen && 'rotate-180')}
                            />
                          </button>
                        ) : (
                          <a href={item.href} onClick={navigate(item.href ?? '#')} onFocus={() => enterItem(index)} className={trigger}>
                            {item.label}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="ml-auto flex items-center gap-1.5">
                {login ? (
                  <a
                    href={login.href}
                    data-demo-target="floating-navbar-login"
                    onClick={navigate(login.href)}
                    className="flex h-8 items-center rounded-full px-2.5 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    {login.label}
                  </a>
                ) : null}
                <a
                  href={cta.href}
                  data-demo-target="floating-navbar-cta"
                  onClick={navigate(cta.href)}
                  className="flex h-8 items-center rounded-full bg-primary px-3.5 text-[13px] font-semibold text-primary-foreground transition-[background-color,transform] hover:bg-primary/90 active:scale-[0.97]"
                >
                  {cta.label}
                </a>
                <button
                  type="button"
                  aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={mobileOpen}
                  data-demo-target="floating-navbar-menu-toggle"
                  onClick={toggleMobile}
                  className="flex size-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground @2xl:hidden"
                >
                  <MenuGlyph open={mobileOpen} />
                </button>
              </div>
            </motion.div>

            {/* Expanding area */}
            <AnimatePresence initial={false} mode="popLayout">
              {expanded ? (
                <motion.div
                  key={mobileOpen ? 'mobile' : `links-${openIndex}`}
                  layout="position"
                  initial={{ opacity: 0, filter: reduce ? 'none' : 'blur(4px)' }}
                  animate={{ opacity: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, filter: reduce ? 'none' : 'blur(4px)' }}
                  transition={spring.moderate}
                  className="border-t border-border p-2"
                >
                  {mobileOpen ? (
                    <nav aria-label="Mobile" className="@2xl:hidden">
                      {items.map((item) =>
                        item.links?.length ? (
                          <div key={item.label} className="pb-1">
                            <p className="px-2.5 pt-2 pb-1 font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                              {item.label}
                            </p>
                            <FloatingNavbarLinkGrid links={item.links} />
                          </div>
                        ) : (
                          <a
                            key={item.label}
                            href={item.href}
                            onClick={navigate(item.href ?? '#')}
                            className="flex h-11 items-center rounded-2xl px-2.5 text-[15px] font-semibold transition-colors hover:bg-muted"
                          >
                            {item.label}
                          </a>
                        )
                      )}
                    </nav>
                  ) : openLinks ? (
                    <FloatingNavbarLinkGrid links={openLinks} className="hidden @2xl:grid" />
                  ) : null}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.div>
        </header>
      </FloatingNavbarContext.Provider>
    );
  }
);
FloatingNavbar.displayName = 'FloatingNavbar';

export { FloatingNavbar, FloatingNavbarLinkGrid, FloatingNavbarLogo };
export default FloatingNavbar;
