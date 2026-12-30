'use client';

import * as React from 'react';
import { forwardRef } from 'react';
import { Icon } from '@iconify/react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { instant, spring, useReducedMotion } from '@/components/ui-kit/motion';
import { Flower } from '@/components/second-spring/ui';

export type FooterLink = { label: string; href: string };
export type FooterContact = { icon: string; label: string; href?: string };

export type Footer06Props = React.HTMLAttributes<HTMLDivElement> & {
  headline?: string;
  cta?: { label: string; href: string };
  studioName?: string;
  contacts?: FooterContact[];
  links?: FooterLink[];
  copyright?: string;
};

const DEFAULT_CONTACTS: FooterContact[] = [
  { icon: 'solar:letter-linear', label: 'sales@secondspring.com' },
  {
    icon: 'solar:heart-linear',
    label: 'A Notion template for women diagnosed with ADHD later in life. Not medical advice.',
  },
];

const DEFAULT_LINKS: FooterLink[] = [
  { label: "What's inside", href: '#peek-inside' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Questions', href: '#questions' },
  { label: 'Join waitlist', href: '#waitlist' },
];

const FOCUS =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white';

const Footer06 = forwardRef<HTMLDivElement, Footer06Props>(function Footer06(
  {
    className,
    headline = 'Meet your Second Spring.',
    cta = { label: 'Pre-order for $12', href: '#preorder' },
    studioName = 'Second Spring',
    contacts = DEFAULT_CONTACTS,
    links = DEFAULT_LINKS,
    copyright = 'our copyright',
    ...props
  },
  ref
) {
  const reduce = useReducedMotion();

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden bg-[#201725] py-16 text-white sm:py-24',
        className
      )}
      data-slot="footer-06"
      ref={ref}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-[#8b5cf6]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 size-72 rounded-full bg-[#ff6a3d]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-[#3b82f6]/20 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-6xl px-3 sm:px-6">
        <div className="flex flex-col gap-8 lg:gap-12">
          <div className="flex flex-col items-start gap-4 lg:items-center">
            <motion.svg
              viewBox="0 0 1210 170"
              className="h-auto w-full"
              role="img"
              aria-label={headline}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={reduce ? instant : spring.slow}
            >
              <defs>
                <linearGradient id="footer-06-headline" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#fff8f2" />
                  <stop offset="55%" stopColor="#ffe0cf" />
                  <stop offset="80%" stopColor="#ffc4dd" />
                  <stop offset="100%" stopColor="#cdbcff" />
                </linearGradient>
              </defs>
              <text
                x="0"
                y="140"
                textLength="1210"
                lengthAdjust="spacingAndGlyphs"
                fill="url(#footer-06-headline)"
                className="font-semibold"
                style={{ fontSize: 180, letterSpacing: '-0.04em' }}
              >
                {headline}
              </text>
            </motion.svg>
            <a
              href={cta.href}
              className={cn(
                'group inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-sm text-lg font-semibold text-white transition-colors hover:text-[#ffd9c9] motion-reduce:transition-none sm:text-xl',
                FOCUS
              )}
            >
              {cta.label}
              <Icon
                icon="solar:arrow-right-linear"
                className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 sm:size-6"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="flex w-full flex-col items-start gap-8">
            <div role="separator" className="h-px w-full bg-white/10" />
            <div className="flex w-full flex-col items-start gap-8 lg:flex-row lg:justify-end">
              <div className="flex w-full flex-col items-start gap-3 lg:flex-1">
                <div className="flex items-center gap-2 text-sm font-semibold text-white/90">
                  <Flower className="size-4" />
                  {studioName}
                </div>
                {contacts.map((contact) => {
                  const body = (
                    <>
                      <Icon
                        icon={contact.icon}
                        className="mt-0.5 size-5 shrink-0 text-white/45"
                        aria-hidden="true"
                      />
                      <span className="text-sm leading-relaxed text-white/70 transition-colors motion-reduce:transition-none">
                        {contact.label}
                      </span>
                    </>
                  );
                  return contact.href ? (
                    <a
                      key={contact.label}
                      href={contact.href}
                      className={cn(
                        'flex cursor-pointer items-start gap-2.5 rounded-sm hover:[&>span]:text-white',
                        FOCUS
                      )}
                    >
                      {body}
                    </a>
                  ) : (
                    <div key={contact.label} className="flex items-start gap-2.5">
                      {body}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-row flex-wrap items-start gap-x-6 gap-y-2 lg:flex-col lg:gap-3">
                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className={cn(
                      'cursor-pointer rounded-sm text-sm text-white/70 transition-colors hover:text-white motion-reduce:transition-none',
                      FOCUS
                    )}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
            <div role="separator" className="h-px w-full bg-white/10" />
            <p className="w-full text-xs leading-relaxed text-white/50 lg:text-center">
              {copyright}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});

Footer06.displayName = 'Footer06';

export { Footer06 };
export default Footer06;
