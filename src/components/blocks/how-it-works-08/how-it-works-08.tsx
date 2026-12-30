'use client';

import * as React from 'react';
import { forwardRef } from 'react';
import { Icon } from '@iconify/react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { exit, spring } from '@/components/ui-kit/motion';
import { ScaleToFit } from '@/components/ui-kit/illustrations/scale';
import { UploadMock, type UploadMockData } from '@/components/ui-kit/illustrations/app-mocks';

/* ------------------------------------------------------------------ types */

export type HowItWorks08Step = {
  title: string;
  description: string;
  /** Data for the code-drawn card while this step is active; falls back to the `visual` prop. */
  visual?: UploadMockData;
};

export type HowItWorks08Content = {
  title: string;
  subtitle?: string;
  closing: string;
  closingEmphasis: string;
  closingLink?: string;
  closingHref?: string;
};

export type HowItWorks08Props = React.HTMLAttributes<HTMLDivElement> & {
  content?: HowItWorks08Content;
  steps?: HowItWorks08Step[];
  /** Fallback data for the code-drawn card when a step has no `visual`. */
  visual?: UploadMockData;
  /** Milliseconds each step stays on screen before advancing. */
  autoplayMs?: number;
  onStepChange?: (index: number) => void;
};

/* --------------------------------------------------------------- defaults */

const PROGRESS_KEYFRAMES = '@keyframes hiw-progress{from{transform:scaleX(0)}to{transform:scaleX(1)}}';

export const HOW_IT_WORKS_08_CONTENT: HowItWorks08Content = {
  title: 'How it works',
  subtitle:
    'Every page works from the first minute, in the Notion app on your phone too. Tap one to open it in the example.',
  closing: 'One payment of $12 before launch.',
  closingEmphasis: 'Yours to keep, with no subscription.',
  closingLink: 'Not sure yet? Try the example first.',
  closingHref: '#peek-inside',
};

export const HOW_IT_WORKS_08_STEPS: HowItWorks08Step[] = [
  {
    title: 'Today',
    description: 'Rough, normal or good day: see 1, 3 or 5 things, each with its smallest first step.',
    visual: {
      title: 'Pick how your day feels.',
      hint: 'Rough, normal or good day',
      productName: 'Today',
      price: 12,
      stockLabel: 'See 1, 3 or 5 things',
      stockValue: 'Smallest first step',
      productIcon: 'solar:sun-bold-duotone',
    },
  },
  {
    title: 'The I’m back button',
    description: 'Missed a week? One press tucks older things out of sight. Nothing turns red.',
    visual: {
      title: 'Missed a week? Start clean.',
      hint: 'Rose colour set',
      productName: 'The I’m back button',
      price: 12,
      stockLabel: 'Older things out of sight',
      stockValue: 'Nothing turns red',
      productIcon: 'solar:undo-left-bold-duotone',
    },
  },
  {
    title: 'Folder tiles',
    description: 'A tile for every page, in your colours, so the planner feels like yours.',
    visual: {
      title: 'Make it yours, then keep it.',
      hint: 'In your colours',
      productName: 'Folder tiles',
      price: 12,
      stockLabel: 'A tile for every page',
      stockValue: 'Feels like yours',
      productIcon: 'solar:folder-bold-duotone',
    },
  },
  {
    title: 'Goals',
    description: 'Up to three at a time, each with one small next step.',
    visual: {
      title: 'Drop a goal into this season',
      hint: 'Up to three at a time',
      productName: 'Goals',
      price: 12,
      stockLabel: 'One small next step',
      stockValue: 'Three at a time',
      productIcon: 'solar:target-bold-duotone',
    },
  },
  {
    title: '48-hour wait list',
    description: 'Want to buy something? Add it, and decide two days later.',
    visual: {
      title: 'Drop a want into the wait list',
      hint: 'Want to buy something?',
      productName: '48-hour wait list',
      price: 12,
      stockLabel: 'Add it to the list',
      stockValue: 'Decide two days later',
      productIcon: 'solar:hourglass-bold-duotone',
    },
  },
  {
    title: 'My brain manual',
    description: 'What helps, what makes things harder, and notes for appointments.',
    visual: {
      title: 'Keep notes on what helps',
      hint: 'Notes for appointments',
      productName: 'My brain manual',
      price: 12,
      stockLabel: 'What helps',
      stockValue: 'What makes things harder',
      productIcon: 'solar:notebook-bold-duotone',
    },
  },
  {
    title: 'Sunday reset',
    description: 'Ten minutes over the weekend. Do the ones that help and skip the rest.',
    visual: {
      title: 'Reset your week on Sunday',
      hint: 'Ten minutes over the weekend',
      productName: 'Sunday reset',
      price: 12,
      stockLabel: 'Do the ones that help',
      stockValue: 'Skip the rest',
      productIcon: 'solar:calendar-check-bold-duotone',
    },
  },
  {
    title: 'Two-minute setup',
    description: 'Your first name, one of five colour sets and the pages you want. Skip it if you like.',
    visual: {
      title: 'Set it up in two minutes',
      hint: 'Skip it if you like',
      productName: 'Two-minute setup',
      price: 12,
      stockLabel: 'Your first name',
      stockValue: 'Five colour sets',
      productIcon: 'solar:clock-circle-bold-duotone',
    },
  },
];

const DEFAULT_VISUAL: UploadMockData = {
  title: 'Drop a task into Today',
  hint: 'Works on your phone too',
  productName: 'Second Spring planner',
  price: 12,
  stockLabel: 'Yours to keep',
  stockValue: 'No subscription',
  productIcon: 'solar:notebook-bold-duotone',
};

/* -------------------------------------------------------------- component */

const HowItWorks08 = forwardRef<HTMLDivElement, HowItWorks08Props>(function HowItWorks08(
  {
    className,
    content = HOW_IT_WORKS_08_CONTENT,
    steps = HOW_IT_WORKS_08_STEPS,
    visual = DEFAULT_VISUAL,
    autoplayMs = 5000,
    onStepChange,
    ...props
  },
  ref,
) {
  const stepCount = steps.length;
  const [active, setActive] = React.useState(0);
  const current = steps[active] ?? steps[0];

  const go = React.useCallback(
    (next: number) => {
      const index = ((next % stepCount) + stepCount) % stepCount;
      setActive(index);
      onStepChange?.(index);
    },
    [onStepChange, stepCount],
  );

  // Advance on a timer that matches the progress bar; any manual change restarts it.
  React.useEffect(() => {
    if (stepCount < 2) return;
    const id = window.setTimeout(() => go(active + 1), autoplayMs);
    return () => window.clearTimeout(id);
  }, [active, autoplayMs, go, stepCount]);

  return (
    <div className={cn('w-full bg-[#fffaf7] pt-16 pb-4 sm:pt-24 sm:pb-6', className)} data-slot="how-it-works-08" ref={ref} {...props}>
      <style>{PROGRESS_KEYFRAMES}</style>
      <div className="mx-auto w-full max-w-6xl px-3 sm:px-6">
        <div className="flex flex-col items-start gap-8 lg:items-center lg:gap-14">
          <div className="w-full">
            <h2 className="w-full text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-[#261c28] sm:text-5xl lg:text-center">
              {content.title}
            </h2>
            {content.subtitle ? (
              <p className="mt-3 w-full text-base leading-relaxed text-[#6b5f6a] lg:mx-auto lg:max-w-2xl lg:text-center">
                {content.subtitle}
              </p>
            ) : null}
          </div>
          <div className="flex w-full flex-col gap-8 lg:gap-10">
            <div className="flex w-full items-center gap-2 lg:gap-4">
              {steps.map((step, index) => (
                <React.Fragment key={step.title}>
                  {index > 0 && <div className="h-3 w-0.5 shrink-0 bg-[#f0e3e6]" />}
                  <button
                    type="button"
                    aria-label={`Go to step ${index + 1}`}
                    aria-current={index === active ? 'step' : undefined}
                    onClick={() => go(index)}
                    className="group relative flex h-4 flex-1 cursor-pointer items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f43f9e]"
                  >
                    <span className="relative h-0.5 w-full overflow-hidden rounded-full bg-[#f0e3e6] transition-[height] duration-200 group-hover:h-1 motion-reduce:transition-none">
                      {index < active && <span className="absolute inset-0 bg-[#f43f9e]" />}
                      {index === active && (
                        <span
                          key={active}
                          className="absolute inset-y-0 left-0 w-full origin-left bg-[#f43f9e]"
                          style={{ animation: `hiw-progress ${autoplayMs}ms linear forwards` }}
                        />
                      )}
                    </span>
                  </button>
                </React.Fragment>
              ))}
            </div>
            <div className="relative flex w-full flex-col gap-5 lg:flex-row lg:items-center lg:gap-6">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#ffe3ee]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={active}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0, transition: spring.moderate }}
                    exit={{ opacity: 0, y: -8, transition: exit.fast }}
                    className="text-center text-2xl font-semibold tracking-tight text-[#f43f9e] tabular-nums"
                  >
                    {String(active + 1).padStart(2, '0')}
                  </motion.span>
                </AnimatePresence>
              </div>
              <div className="min-w-0 flex-1">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0, transition: spring.moderate }}
                    exit={{ opacity: 0, transition: exit.fast }}
                    className="flex flex-col gap-1.5"
                  >
                    <h3 className="text-xl font-semibold tracking-tight text-[#261c28]">{current?.title}</h3>
                    <p className="max-w-xl text-[15px] leading-relaxed text-[#6b5f6a]">{current?.description}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="absolute right-0 top-2.5 flex shrink-0 items-center overflow-hidden rounded-[10px] border border-[#f0e3e6] bg-white lg:static">
                <button
                  type="button"
                  aria-label="Previous step"
                  onClick={() => go(active - 1)}
                  className="flex cursor-pointer items-center justify-center border-r border-[#f0e3e6] px-3 py-2 transition-colors hover:bg-[#f8f1f3] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#f43f9e] motion-reduce:transition-none"
                >
                  <Icon icon="solar:alt-arrow-left-linear" className="size-5 text-[#6b5f6a]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  data-demo-target="how-it-works-08"
                  aria-label="Next step"
                  onClick={() => go(active + 1)}
                  className="flex cursor-pointer items-center justify-center px-3 py-2 transition-colors hover:bg-[#f8f1f3] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#f43f9e] motion-reduce:transition-none"
                >
                  <Icon icon="solar:alt-arrow-right-linear" className="size-5 text-[#6b5f6a]" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="h-[274px] w-full overflow-hidden rounded-[24px] bg-[#f8f1f3] lg:h-[480px] lg:rounded-[32px]">
              <div className="flex h-full justify-center pt-8 lg:pt-12" aria-hidden="true">
                <div className="h-full w-full max-w-[440px]">
                  <ScaleToFit width={440} height={520} fit="cover" capAtNative={false}>
                    <UploadMock data={steps[active]?.visual ?? visual} className="h-[520px] w-[440px]" />
                  </ScaleToFit>
                </div>
              </div>
            </div>
            <p className="w-full text-[15px] leading-relaxed text-[#6b5f6a] lg:text-center">
              {content.closing} <br />
              <span className="text-[13px] text-[#8d7f8b]">{content.closingEmphasis}</span>
              {content.closingLink ? (
                <>
                  <br />
                  <a
                    href={content.closingHref ?? '#'}
                    className="mt-2 inline-block text-[13px] font-medium text-[#f43f9e] hover:underline"
                  >
                    {content.closingLink}
                  </a>
                </>
              ) : null}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});

HowItWorks08.displayName = 'HowItWorks08';

export { HowItWorks08 };
export default HowItWorks08;
