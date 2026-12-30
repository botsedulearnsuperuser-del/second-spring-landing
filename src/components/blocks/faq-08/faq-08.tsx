'use client';

import * as React from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/lib/utils';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  type AccordionVariant,
} from '@/components/ui-kit/accordion';
import { ctaStyles } from '@/components/second-spring/ui';
import { Flower } from '@/components/second-spring/ui';

export interface Faq08Question {
  id: string;
  question: string;
  answer: string;
}

export interface Faq08Group {
  id: string;
  label: string;
  items: Faq08Question[];
}

export interface Faq08Designer {
  name: string;
  shortName: string;
  role: string;
  image: string;
}

export const FAQ_08_GROUPS: Faq08Group[] = [
  {
    id: 'getting-started',
    label: 'Getting started',
    items: [
      {
        id: 'notion',
        question: 'Do I need to know Notion?',
        answer:
          'Setup takes two minutes. Every page comes ready to use, so you can open it and start gently.',
      },
      {
        id: 'when',
        question: 'When do I get it?',
        answer: 'On launch day. You will get the link in your email.',
      },
      {
        id: 'phone',
        question: 'Can I use it on my phone?',
        answer: 'Yes. Second Spring works on your phone.',
      },
    ],
  },
  {
    id: 'using-it',
    label: 'Using Second Spring',
    items: [
      {
        id: 'stop',
        question: 'What if I stop using it for a while?',
        answer:
          'Nothing turns red or becomes overdue. Use the I am back button to hide old tasks and start again easily.',
      },
      {
        id: 'try',
        question: 'Can I try it first?',
        answer: 'Join the free waitlist. You may get a chance to test it early.',
      },
      {
        id: 'medical',
        question: 'Is this medical advice?',
        answer: 'No. Second Spring is a Notion template, not medical advice.',
      },
    ],
  },
];

export const FAQ_08_COPY = {
  title: 'Questions',
  subtitle: 'A few things you might be wondering.',
  designer: {
    name: 'Thathobo Gabothuse',
    shortName: 'Thathobo Gabothuse',
    role: '[Your role here]',
    image: '/images/second-spring-founder.jpg',
  } as Faq08Designer,
  prompt: 'Still have a question?',
  promptEmphasis: 'Join the waitlist and hear when it opens.',
  note: 'Free to join. No payment details.',
  ctaLabel: 'Join waitlist',
};

export interface Faq08Props extends React.HTMLAttributes<HTMLDivElement> {
  groups?: Faq08Group[];
  title?: string;
  subtitle?: string;
  designer?: Faq08Designer;
  prompt?: string;
  promptEmphasis?: string;
  note?: string;
  ctaLabel?: string;
  /** When set, the button renders as an anchor to this target. */
  ctaHref?: string;
  onCtaClick?: () => void;
  /** Accordion look: `card` (default), `fluid` or `bouncy`. */
  variant?: AccordionVariant;
  onValueChange?: (groupId: string, value: string) => void;
}

const mask = (from: string, to: string) => ({
  maskImage: `linear-gradient(to bottom, transparent ${from}, black ${to})`,
  WebkitMaskImage: `linear-gradient(to bottom, transparent ${from}, black ${to})`,
});

const Faq08 = React.forwardRef<HTMLDivElement, Faq08Props>(function Faq08(
  {
    className,
    groups = FAQ_08_GROUPS,
    title = FAQ_08_COPY.title,
    subtitle = FAQ_08_COPY.subtitle,
    designer = FAQ_08_COPY.designer,
    prompt = FAQ_08_COPY.prompt,
    promptEmphasis = FAQ_08_COPY.promptEmphasis,
    note = FAQ_08_COPY.note,
    ctaLabel = FAQ_08_COPY.ctaLabel,
    ctaHref,
    onCtaClick,
    variant = 'card',
    onValueChange,
    ...props
  },
  ref
) {
  const isCard = variant === 'card';
  const ctaClassName = cn(ctaStyles.outline, 'h-11 w-fit px-4 text-sm sm:w-fit sm:px-5');
  const ctaContent = (
    <>
      {ctaLabel}
      <Icon
        icon="solar:arrow-right-linear"
        className="size-4 transition-transform duration-200 group-hover/cta:translate-x-0.5 motion-reduce:transition-none"
        aria-hidden="true"
      />
    </>
  );

  return (
    <div
      ref={ref}
      data-slot="faq-08"
      className={cn('w-full bg-[#fffaf7] py-16 sm:py-24', className)}
      {...props}
    >
      <div className="mx-auto w-full max-w-6xl px-3 sm:px-6">
        <div className="flex w-full flex-col gap-10 lg:gap-12">
          <div className="flex w-full flex-wrap items-center justify-between gap-x-2 gap-y-3 sm:gap-x-4">
            <div className="flex min-w-0 flex-1 flex-col items-start gap-3">
              <h2 className="text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-[#261c28] sm:text-5xl">
                {title}
              </h2>
              <p className="max-w-md text-base leading-relaxed text-[#6b5f6a] sm:text-lg">
                {subtitle}
              </p>
            </div>
            <Flower className="ml-auto size-20 shrink-0 sm:size-28" />
          </div>

          <div className="flex flex-col gap-10 lg:flex-row lg:gap-12">
            <div className="flex w-full shrink-0 items-start gap-5 sm:gap-6 lg:w-[300px] lg:flex-col">
              <div className="relative h-[172px] w-[140px] shrink-0 overflow-hidden rounded-[20px] bg-[#f3e8ea] shadow-[0_30px_60px_-38px_rgba(64,38,55,0.45)] lg:h-[372px] lg:w-full lg:rounded-[28px]">
                <img
                  src={designer.image}
                  alt={designer.name}
                  className="absolute inset-0 size-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[93px] overflow-hidden rounded-b-[20px] lg:h-[200px] lg:rounded-b-[28px]">
                  <div className="absolute inset-0 backdrop-blur-[2px]" style={mask('10%', '45%')} />
                  <div className="absolute inset-0 backdrop-blur-[4px]" style={mask('40%', '75%')} />
                  <div className="absolute inset-0 backdrop-blur-[7px]" style={mask('70%', '100%')} />
                  <div
                    className="absolute inset-0 opacity-[0.48]"
                    style={{
                      background:
                        'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.16) 25%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.65) 75%, rgba(0,0,0,1) 100%)',
                    }}
                  />
                </div>
                <div className="absolute right-5 bottom-5 left-5 flex flex-col gap-0.5 lg:right-7 lg:bottom-7 lg:left-7">
                  <p className="text-sm font-semibold text-white lg:text-base">
                    <span className="lg:hidden">{designer.shortName}</span>
                    <span className="hidden lg:inline">{designer.name}</span>
                  </p>
                  <p className="text-[11px] text-white/80 lg:text-[13px]">{designer.role}</p>
                </div>
                <div className="absolute top-4 left-4 flex items-center rounded-full bg-white/20 p-1.5 backdrop-blur-sm lg:top-6 lg:left-6">
                  <div className="size-2 rounded-full bg-white" />
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_0px_6px_0px_rgba(255,255,255,0.24)]" />
              </div>

              <div className="flex min-w-0 flex-1 flex-col gap-5 lg:w-full lg:flex-none lg:gap-6">
                <p className="text-[15px] leading-snug sm:text-lg">
                  <span className="text-[#6b5f6a]">{prompt}</span>
                  <br />
                  <span className="font-semibold text-[#261c28]">{promptEmphasis}</span>
                </p>
                <div className="flex flex-col gap-3">
                  <p className="text-xs leading-relaxed text-[#8a7680] lg:hidden">{note}</p>
                  {ctaHref ? (
                    <a href={ctaHref} onClick={onCtaClick} className={ctaClassName}>
                      {ctaContent}
                    </a>
                  ) : (
                    <button type="button" onClick={onCtaClick} className={ctaClassName}>
                      {ctaContent}
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="flex w-full flex-col gap-7 lg:flex-1">
              {groups.map((group) => (
                <section key={group.id} aria-label={group.label} className="flex w-full flex-col gap-3">
                  <p className="text-base font-semibold text-[#a58a86]">
                    {group.label}
                  </p>
                  <Accordion
                    type="single"
                    collapsible
                    variant={variant}
                    onValueChange={(value) => onValueChange?.(group.id, value)}
                  >
                    {group.items.map((item) => (
                      <AccordionItem
                        key={item.id}
                        value={item.id}
                        className={cn(isCard && 'rounded-2xl p-4 sm:p-5')}
                      >
                        <AccordionTrigger>
                          {item.question}
                        </AccordionTrigger>
                        <AccordionContent innerClassName={isCard ? 'pl-9 lg:pl-11' : undefined}>
                          <p>{item.answer}</p>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

Faq08.displayName = 'Faq08';

export { Faq08 };
export default Faq08;
