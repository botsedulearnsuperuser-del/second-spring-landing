'use client';

import { forwardRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/lib/utils';
import { NumberValue } from '@/components/ui-kit/number';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui-kit/tabs';
import { ctaStyles, SPRING_GRADIENT } from '@/components/second-spring/ui';

export type Pricing04Billing = 'monthly' | 'yearly';

export interface Pricing04Plan {
  name: string;
  description: string;
  /** Price when the "monthly" option is selected. */
  monthlyPrice: number;
  /** Price when the "yearly" option (the one with the savings callout) is selected. */
  yearlyPrice: number;
  badge?: string;
  features: string[];
  ctaLabel: string;
  /** Label overrides so the button can match the selected price. */
  monthlyCtaLabel?: string;
  yearlyCtaLabel?: string;
  /** Small text beside the price. Defaults to `/month` and `/year`. */
  monthlySuffix?: string;
  yearlySuffix?: string;
  /** Note under the suffix. Defaults to `charged monthly` and `charged yearly`. */
  monthlyNote?: string;
  yearlyNote?: string;
  /** `primary` renders a filled button on a dark card, `outline` a bordered one on a light card. */
  ctaVariant?: 'primary' | 'outline';
  /** Optional anchor target for the plan button. */
  href?: string;
  /** Optional anchor id for the plan card. */
  id?: string;
}

export interface Pricing04BillingOption {
  value: Pricing04Billing;
  label: string;
}

export interface Pricing04Props extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: ReactNode;
  description?: ReactNode;
  plans?: Pricing04Plan[];
  savingsLabel?: string;
  defaultBilling?: Pricing04Billing;
  billingOptions?: Pricing04BillingOption[];
  billingLabel?: string;
  avatars?: string[];
  socialProof?: string;
  onBillingChange?: (billing: Pricing04Billing) => void;
  onPlanSelect?: (plan: Pricing04Plan, billing: Pricing04Billing) => void;
}

export const DEFAULT_PLANS: Pricing04Plan[] = [
  {
    id: 'preorder',
    name: 'Pre-order',
    description: 'All pages, 2 minute setup, yours to keep.',
    monthlyPrice: 19,
    yearlyPrice: 12,
    badge: 'Early bird',
    features: [
      'Every page in Second Spring',
      'Ready in two minutes',
      'Works on your phone',
      'The I am back button',
      'Yours to keep, no subscription',
    ],
    ctaLabel: 'Pre-order for $12',
    monthlyCtaLabel: 'Pre-order for $19',
    yearlyCtaLabel: 'Pre-order for $12',
    monthlySuffix: 'after launch',
    yearlySuffix: 'today',
    monthlyNote: 'one-time at launch',
    yearlyNote: 'one-time before launch',
    ctaVariant: 'primary',
    href: '/contact',
  },
  {
    id: 'waitlist',
    name: 'Free waitlist',
    description: 'Get an email when it opens and maybe test it early.',
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      'Email when it opens',
      'A chance to test it early',
      'Free to join',
      'No payment details',
    ],
    ctaLabel: 'Join free waitlist',
    monthlySuffix: 'to join',
    yearlySuffix: 'to join',
    monthlyNote: 'no card needed',
    yearlyNote: 'no card needed',
    ctaVariant: 'outline',
    href: '#waitlist',
  },
];

export const DEFAULT_BILLING_OPTIONS: Pricing04BillingOption[] = [
  { value: 'monthly', label: 'After launch' },
  { value: 'yearly', label: 'Pre-order' },
];

const Pricing04 = forwardRef<HTMLDivElement, Pricing04Props>(function Pricing04(
  {
    className,
    title = (
      <>
        Two ways to{' '}
        <span
          className="bg-clip-text text-transparent"
          style={{ backgroundImage: SPRING_GRADIENT }}
        >
          begin
        </span>
      </>
    ),
    description = 'Pre-order today, or join the free waitlist and get an email when it opens.',
    plans = DEFAULT_PLANS,
    savingsLabel = 'Save $7',
    defaultBilling = 'yearly',
    billingOptions = DEFAULT_BILLING_OPTIONS,
    billingLabel = 'Price period',
    avatars = [],
    socialProof,
    onBillingChange,
    onPlanSelect,
    ...props
  },
  ref
) {
  const [billing, setBilling] = useState<Pricing04Billing>(defaultBilling);
  const yearly = billing === 'yearly';

  const changeBilling = (next: Pricing04Billing) => {
    setBilling(next);
    onBillingChange?.(next);
  };

  return (
    <div
      className={cn('relative w-full overflow-hidden bg-[#fffaf7] pt-4 pb-16 sm:pt-6 sm:pb-24', className)}
      data-slot="pricing-04"
      ref={ref}
      {...props}
    >
      <div className="relative mx-auto flex max-w-6xl flex-col px-3 sm:px-6">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          {title ? (
            <h2 className="text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-[#261c28] sm:text-5xl">
              {title}
            </h2>
          ) : null}
          {description ? (
            <p className="mt-4 text-base leading-relaxed text-[#6b5f6a] sm:text-lg">
              {description}
            </p>
          ) : null}
        </div>

        <div className="@container/p4 mt-8 flex w-full flex-col items-center sm:mt-10">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
            <Tabs
              value={billing}
              onValueChange={(value) => changeBilling(value as Pricing04Billing)}
            >
              <TabsList aria-label={billingLabel}>
                {billingOptions.map((option) => (
                  <TabsTrigger key={option.value} value={option.value} className="min-w-28 sm:min-w-32">
                    {option.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            {savingsLabel ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff0e8] px-3 py-1.5 text-xs font-semibold text-[#c2522c]">
                <Icon icon="solar:graph-up-linear" className="size-4" aria-hidden="true" />
                {savingsLabel}
              </span>
            ) : null}
          </div>

          <div className="mt-8 flex w-full flex-col gap-5 lg:mt-10 lg:flex-row lg:gap-6">
            {plans.map((plan) => {
              const featured = plan.ctaVariant !== 'outline';
              const price = yearly ? plan.yearlyPrice : plan.monthlyPrice;
              const suffix = yearly
                ? (plan.yearlySuffix ?? '/year')
                : (plan.monthlySuffix ?? '/month');
              const note = yearly
                ? (plan.yearlyNote ?? 'charged yearly')
                : (plan.monthlyNote ?? 'charged monthly');
              const ctaLabel = yearly
                ? (plan.yearlyCtaLabel ?? plan.ctaLabel)
                : (plan.monthlyCtaLabel ?? plan.ctaLabel);
              const ctaClassName = cn(
                plan.ctaVariant === 'outline' ? ctaStyles.outline : ctaStyles.light,
                'mt-8 w-full sm:w-full'
              );
              const onSelect = () => onPlanSelect?.(plan, billing);

              return (
                <article
                  key={plan.name}
                  id={plan.id}
                  className={cn(
                    'relative flex min-w-0 flex-1 scroll-mt-24 flex-col overflow-hidden rounded-[2rem] p-1.5 @5xl/p4:flex-row',
                    featured
                      ? 'bg-[#241a26] text-white shadow-[0_36px_80px_-48px_rgba(36,26,38,0.75)]'
                      : 'border border-[#efe2e5] bg-white shadow-[0_30px_70px_-50px_rgba(64,38,55,0.45)]'
                  )}
                >
                  {featured ? (
                    <>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-24 -right-16 size-64 rounded-full bg-[#ff6a3d]/30 blur-3xl"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-28 -left-10 size-64 rounded-full bg-[#8b5cf6]/25 blur-3xl"
                      />
                    </>
                  ) : null}

                  <div className="relative flex w-full min-w-0 flex-col justify-between p-6 sm:p-7 @5xl/p4:p-6 @6xl/p4:p-8">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                          {plan.name}
                        </h3>
                        {plan.badge ? (
                          <span
                            className={cn(
                              'inline-flex h-6 items-center rounded-md border border-dashed px-2 text-[11px] font-semibold',
                              featured
                                ? 'border-[#ffb39f]/70 text-[#ffc4b3]'
                                : 'border-[#f43f9e]/60 text-[#d02f80]'
                            )}
                          >
                            {plan.badge}
                          </span>
                        ) : null}
                      </div>
                      <p
                        className={cn(
                          'mt-2 max-w-md text-sm leading-relaxed sm:text-[15px]',
                          featured ? 'text-white/75' : 'text-[#6b5f6a]'
                        )}
                      >
                        {plan.description}
                      </p>
                    </div>

                    <div className="flex flex-col gap-6">
                      <div className="mt-7 flex flex-wrap items-end gap-x-3 gap-y-1.5">
                        <p className="text-5xl leading-none font-semibold tracking-tight sm:text-6xl">
                          <NumberValue
                            value={price}
                            format={{
                              style: 'currency',
                              currency: 'USD',
                              maximumFractionDigits: 0,
                            }}
                          />
                        </p>
                        <div className="flex flex-col gap-0.5 pb-1">
                          {suffix ? (
                            <span
                              className={cn(
                                'text-sm font-medium',
                                featured ? 'text-white/80' : 'text-[#4c404c]'
                              )}
                            >
                              {suffix}
                            </span>
                          ) : null}
                          <span
                            className={cn(
                              'text-xs',
                              featured ? 'text-white/55' : 'text-[#8d7f8b]'
                            )}
                          >
                            {note}
                          </span>
                        </div>
                      </div>

                      {plan.href ? (
                        <a href={plan.href} onClick={(e) => { onSelect(); if (plan.href === '/contact') e.preventDefault(); }} className={ctaClassName}>
                          {ctaLabel}
                          <Icon
                            icon="solar:arrow-right-linear"
                            className="size-4 transition-transform duration-200 group-hover/cta:translate-x-0.5 motion-reduce:transition-none"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <button type="button" onClick={onSelect} className={ctaClassName}>
                          {ctaLabel}
                          <Icon
                            icon="solar:arrow-right-linear"
                            className="size-4 transition-transform duration-200 group-hover/cta:translate-x-0.5 motion-reduce:transition-none"
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </div>
                  </div>

                  <div
                    className={cn(
                      'relative flex w-full shrink-0 flex-col rounded-[1.55rem] p-6 @5xl/p4:w-56 @6xl/p4:w-60 @6xl/p4:p-7',
                      featured
                        ? 'bg-white/[0.06] ring-1 ring-white/10'
                        : 'bg-[#fffaf7] ring-1 ring-[#f3e8ea]'
                    )}
                  >
                    <ul className="flex flex-col gap-4">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className={cn(
                            'flex items-start gap-2.5 text-sm leading-snug',
                            featured ? 'text-white/80' : 'text-[#5f5560]'
                          )}
                        >
                          <span
                            className={cn(
                              'mt-0.5 grid size-5 shrink-0 place-items-center rounded-full',
                              featured ? 'bg-white/10 text-[#ffb39f]' : 'bg-[#fff0e8] text-[#c2522c]'
                            )}
                          >
                            <Icon icon="solar:check-bold" className="size-3" aria-hidden="true" />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {socialProof ? (
          <div className="mt-8 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
            {avatars.length > 0 ? (
              <div className="flex -space-x-1.5">
                {avatars.map((src, index) => (
                  <img
                    key={`${src}-${index}`}
                    alt=""
                    src={src}
                    className="size-6 rounded-full object-cover ring-2 ring-[#fffaf7]"
                  />
                ))}
              </div>
            ) : null}
            <p className="text-sm font-medium text-[#6b5f6a]">{socialProof}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
});

Pricing04.displayName = 'Pricing04';

export { Pricing04 };
export default Pricing04;
