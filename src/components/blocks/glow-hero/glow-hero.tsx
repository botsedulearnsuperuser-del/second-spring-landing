'use client';

import * as React from 'react';
import { Icon } from '@iconify/react';
import { motion } from 'motion/react';
import { useSfx } from '@/hooks/useSfx';
import { CloudShader } from '@/components/ui/cloud-shader';
import { cn } from '@/lib/utils';
import { spring, useReducedMotion } from '@/components/ui-kit/motion';
import { HERO_CONTENT, HERO_GLOW, type HeroContent, type HeroLink } from './hero-data';

interface GlowHeroContextValue {
  navigate: (href: string) => (event: React.MouseEvent) => void;
  pressSound: (down: boolean) => void;
}

const GlowHeroContext = React.createContext<GlowHeroContextValue | null>(null);

function useGlowHero(): GlowHeroContextValue {
  const ctx = React.useContext(GlowHeroContext);
  if (!ctx) throw new Error('GlowHero parts must render inside <GlowHero>.');
  return ctx;
}

function Reveal({ index, className, children }: { index: number; className?: string; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 14, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ ...spring.slow, delay: 0.06 * index }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface GlowHeroGlowProps extends React.HTMLAttributes<HTMLDivElement> {
  colors?: readonly string[];
}

const GlowHeroGlow = React.forwardRef<HTMLDivElement, GlowHeroGlowProps>(
  ({ colors = HERO_GLOW, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const gradient = `linear-gradient(90deg, ${colors.join(', ')})`;
    return (
      <div
        ref={ref}
        aria-hidden="true"
        data-slot="glow-hero-glow"
        className={cn('pointer-events-none absolute inset-x-0 top-0 flex justify-center', className)}
        {...props}
      >
        <motion.div
          className="h-48 w-[min(56rem,100%)] -translate-y-1/2 rounded-full opacity-25 blur-3xl dark:opacity-30"
          style={{ backgroundImage: gradient }}
          animate={reduce ? undefined : { x: ['-6%', '6%', '-6%'], scaleX: [1, 1.08, 1] }}
          transition={reduce ? undefined : { duration: 14, ease: 'easeInOut', repeat: Infinity }}
        />
      </div>
    );
  }
);
GlowHeroGlow.displayName = 'GlowHeroGlow';

export interface GlowHeroBadgeProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  badge: NonNullable<HeroContent['badge']>;
}

const GlowHeroBadge = React.forwardRef<HTMLAnchorElement, GlowHeroBadgeProps>(
  ({ badge, className, ...props }, ref) => {
    const { navigate } = useGlowHero();
    return (
      <a
        ref={ref}
        href={badge.href}
        data-slot="glow-hero-badge"
        onClick={navigate(badge.href)}
        className={cn(
          'group/badge inline-flex items-center gap-2 rounded-full border border-border bg-background/70 py-1 pr-3 pl-1 text-xs font-medium text-muted-foreground backdrop-blur transition-colors hover:text-foreground',
          className
        )}
        {...props}
      >
        {badge.tag ? (
          <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold text-primary-foreground">
            {badge.tag}
          </span>
        ) : null}
        {badge.label}
        <Icon
          icon="solar:arrow-right-linear"
          width={14}
          height={14}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover/badge:translate-x-0.5"
        />
      </a>
    );
  }
);
GlowHeroBadge.displayName = 'GlowHeroBadge';

export interface GlowHeroHeadlineProps extends React.HTMLAttributes<HTMLHeadingElement> {
  headline: string;
  highlight: string;
  colors?: readonly string[];
  as?: 'h1' | 'h2';
}

const GlowHeroHeadline = React.forwardRef<HTMLHeadingElement, GlowHeroHeadlineProps>(
  ({ headline, highlight, colors = HERO_GLOW, as: Tag = 'h1', className, ...props }, ref) => (
    <Tag
      ref={ref}
      data-slot="glow-hero-headline"
      className={cn(
        'text-center text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-foreground @xl:text-5xl @3xl:text-6xl',
        className
      )}
      {...props}
    >
      <span className="block">{headline}</span>
      <span
        className="block bg-clip-text pb-1 text-transparent"
        style={{ backgroundImage: `linear-gradient(90deg, ${colors.join(', ')})` }}
      >
        {highlight}
      </span>
    </Tag>
  )
);
GlowHeroHeadline.displayName = 'GlowHeroHeadline';

export interface GlowHeroButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  link: HeroLink;
  variant?: 'primary' | 'secondary';
}

const GlowHeroButton = React.forwardRef<HTMLAnchorElement, GlowHeroButtonProps>(
  ({ link, variant = 'primary', className, ...props }, ref) => {
    const { navigate, pressSound } = useGlowHero();
    return (
      <a
        ref={ref}
        href={link.href}
        data-slot={`glow-hero-${variant}`}
        data-demo-target={`glow-hero-${variant}`}
        onClick={navigate(link.href)}
        onPointerDown={() => pressSound(true)}
        onPointerUp={() => pressSound(false)}
        className={cn(
          'group/button inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg px-5 text-[15px] font-semibold transition-[background-color,transform] duration-150 active:scale-[0.97] motion-reduce:active:scale-100 @md:w-auto',
          variant === 'primary'
            ? 'bg-primary text-primary-foreground hover:bg-primary/90'
            : 'border border-border bg-background text-foreground hover:bg-muted',
          className
        )}
        {...props}
      >
        {link.label}
        {variant === 'primary' ? (
          <Icon
            icon="solar:arrow-right-linear"
            width={16}
            height={16}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover/button:translate-x-0.5"
          />
        ) : null}
      </a>
    );
  }
);
GlowHeroButton.displayName = 'GlowHeroButton';

export interface GlowHeroProps extends Omit<React.HTMLAttributes<HTMLElement>, 'children' | 'content'> {
  content?: HeroContent;
  colors?: readonly string[];
  headingAs?: 'h1' | 'h2';
  sound?: boolean;
  onNavigate?: (href: string) => boolean | void;
}

const GlowHero = React.forwardRef<HTMLElement, GlowHeroProps>(
  ({ content = HERO_CONTENT, colors = HERO_GLOW, headingAs = 'h1', sound = true, onNavigate, className, ...props }, ref) => {
    const sfx = useSfx({ storageKey: 'nextjsshop-sound' });
    const soundRef = React.useRef(sound);
    React.useEffect(() => {
      soundRef.current = sound;
    }, [sound]);

    const pressSound = React.useCallback(
      (down: boolean) => {
        if (!soundRef.current) return;
        if (down) sfx.grab();
        else sfx.release();
      },
      [sfx]
    );

    const navigate = React.useCallback(
      (href: string) => (event: React.MouseEvent) => {
        if (onNavigate?.(href) === false) event.preventDefault();
      },
      [onNavigate]
    );

    const ctx = React.useMemo(() => ({ navigate, pressSound }), [navigate, pressSound]);

    return (
      <GlowHeroContext.Provider value={ctx}>
        <section
          ref={ref}
          data-slot="glow-hero"
          className={cn('@container relative isolate w-full overflow-hidden bg-background font-sans text-foreground', className)}
          {...props}
        >
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-border" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <CloudShader className="absolute inset-0 h-full min-h-0" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_78%_at_50%_48%,rgba(255,250,247,0.95)_0%,rgba(255,250,247,0.86)_38%,rgba(255,250,247,0.5)_68%,rgba(255,250,247,0.12)_100%)]" />
          </div>
          <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center gap-6 px-3 py-20 sm:px-6 @3xl:py-32">
            {content.badge ? (
              <Reveal index={0}>
                <GlowHeroBadge badge={content.badge} />
              </Reveal>
            ) : null}
            <Reveal index={1}>
              <GlowHeroHeadline headline={content.headline} highlight={content.highlight} colors={colors} as={headingAs} />
            </Reveal>
            {content.description ? (
              <Reveal index={2}>
                <p className="max-w-xl text-center text-base text-pretty text-muted-foreground @xl:text-lg">
                  {content.description}
                </p>
              </Reveal>
            ) : null}
            <Reveal index={3} className="flex w-full flex-col items-center justify-center gap-3 @md:flex-row">
              {content.secondary ? <GlowHeroButton link={content.secondary} variant="secondary" /> : null}
              <GlowHeroButton link={content.primary} variant="primary" />
            </Reveal>
          </div>
        </section>
      </GlowHeroContext.Provider>
    );
  }
);
GlowHero.displayName = 'GlowHero';

export { GlowHero, GlowHeroBadge, GlowHeroButton, GlowHeroGlow, GlowHeroHeadline };
export default GlowHero;
