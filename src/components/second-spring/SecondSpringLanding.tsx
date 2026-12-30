import type { ComponentType } from 'react';
import { useState } from 'react';
import { Icon } from '@iconify/react';
import { Blog07 } from '@/components/blocks/blog-07';
import { Faq08 } from '@/components/blocks/faq-08';
import { FloatingNavbar } from '@/components/blocks/floating-navbar';
import { Footer06 } from '@/components/blocks/footer-06';
import { GlowHero, type HeroContent } from '@/components/blocks/glow-hero';
import { HowItWorks08 } from '@/components/blocks/how-it-works-08';
import { Pricing04 } from '@/components/blocks/pricing-04';
import { ColorPicker02 } from '@/components/blocks/color-picker-02/color-picker-02';
import { Contact01 } from '@/components/blocks/contact-01/contact-01';
import { CloudShader } from '@/components/ui/cloud-shader';
import { cn } from '@/lib/utils';
import {
  BackPreview,
  BrainManualPreview,
  FoldersPreview,
  GoalsPreview,
  SundayResetPreview,
  TodayPreview,
  WaitListPreview,
} from './previews';
import { Flower, SPRING_GRADIENT } from './ui';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const TRUST_POINTS: { label: string; icon: string; tint: string; color: string }[] = [
  { label: 'Forgives missed weeks', icon: 'solar:calendar-mark-linear', tint: '#ffe9df', color: '#181818' },
  { label: 'Two minute setup', icon: 'solar:clock-circle-linear', tint: '#fff2d6', color: '#181818' },
  { label: 'Nothing ever turns red', icon: 'solar:heart-linear', tint: '#ffe3ee', color: '#181818' },
  { label: 'Works on your phone', icon: 'solar:smartphone-linear', tint: '#e8e3ff', color: '#181818' },
  { label: 'Yours to keep, no subscription', icon: 'solar:infinite-linear', tint: '#dceeff', color: '#181818' },
];

interface Feature {
  title: string;
  description: string;
  icon: string;
  tint: string;
  iconColor: string;
  span: string;
  Preview: ComponentType;
}

const FEATURES: Feature[] = [
  {
    title: 'Today',
    description: 'Pick rough, normal, or good day to see 1, 3, or 5 tasks.',
    icon: 'solar:sun-linear',
    tint: '#ffe9df',
    iconColor: '#181818',
    span: 'md:col-span-2 lg:col-span-7',
    Preview: TodayPreview,
  },
  {
    title: 'The I am back button',
    description: 'Missed a week? One tap hides old tasks so nothing is overdue.',
    icon: 'solar:undo-left-linear',
    tint: '#ece4ff',
    iconColor: '#181818',
    span: 'md:col-span-1 lg:col-span-5',
    Preview: BackPreview,
  },
  {
    title: 'Folder tiles',
    description: 'Custom colors so the planner feels like yours.',
    icon: 'solar:folder-linear',
    tint: '#e0eeff',
    iconColor: '#181818',
    span: 'md:col-span-1 lg:col-span-4',
    Preview: FoldersPreview,
  },
  {
    title: 'Goals',
    description: 'Up to three at a time, with one small next step.',
    icon: 'solar:target-linear',
    tint: '#fff0cf',
    iconColor: '#181818',
    span: 'md:col-span-1 lg:col-span-4',
    Preview: GoalsPreview,
  },
  {
    title: '48 hour wait list',
    description: 'Pause before buying something you might regret.',
    icon: 'solar:hourglass-linear',
    tint: '#ffe6cc',
    iconColor: '#181818',
    span: 'md:col-span-1 lg:col-span-4',
    Preview: WaitListPreview,
  },
  {
    title: 'My brain manual',
    description: 'Track what helps, what is hard, and doctor notes.',
    icon: 'solar:notebook-linear',
    tint: '#dff2e7',
    iconColor: '#181818',
    span: 'md:col-span-1 lg:col-span-7',
    Preview: BrainManualPreview,
  },
  {
    title: 'Sunday reset',
    description: 'A ten minute weekend check in. Skip what you do not need.',
    icon: 'solar:calendar-check-linear',
    tint: '#ece4ff',
    iconColor: '#181818',
    span: 'md:col-span-1 lg:col-span-5',
    Preview: SundayResetPreview,
  },
];

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

function SectionFlower() {
  return <Flower className="size-8 sm:size-9" />;
}

function FeatureCard({ feature }: { feature: Feature }) {
  const Preview = feature.Preview;
  const isFolders = feature.title === 'Folder tiles';
  const [pickerOpen, setPickerOpen] = useState(false);
  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[#efe2e5] bg-white p-5 shadow-[0_26px_60px_-46px_rgba(64,38,55,0.45)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_32px_70px_-42px_rgba(64,38,55,0.42)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7',
        feature.span
      )}
    >
      <div className="flex items-start gap-3.5">
        <span
          className="grid size-10 shrink-0 place-items-center rounded-2xl"
          style={{ backgroundColor: feature.tint, color: feature.iconColor }}
        >
          <Icon icon={feature.icon} className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-semibold tracking-tight text-[#261c28] sm:text-xl">
            {feature.title}
          </h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <p className="text-sm leading-relaxed text-[#665a66] sm:text-[15px]">
              {feature.description}
            </p>
            {isFolders ? (
              <button
                type="button"
                onClick={() => setPickerOpen((v) => !v)}
                className="inline-flex items-center gap-1 text-sm font-medium text-[#f43f9e] hover:underline"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 2048 2048" className="size-4" aria-hidden="true">
                  <path d="M0 0h2048v2048H0z" fill="none" />
                  <path fill="currentColor" d="M1024 0q141 0 272 36t245 103t207 160t160 208t103 245t37 272q0 141-36 272t-103 245t-160 207t-208 160t-245 103t-272 37q-53 0-99-20t-81-55t-55-81t-21-100q0-49 9-85t24-67t31-56t31-52t23-56t10-68q0-52-20-99t-55-81t-82-55t-99-21q-38 0-67 9t-56 24t-53 31t-56 31t-67 23t-85 10q-53 0-99-20t-81-55t-55-81t-21-100q0-141 36-272t103-245t160-207t208-160T751 37t273-37m0 1920q123 0 237-32t214-90t182-141t140-181t91-214t32-238q0-123-32-237t-90-214t-141-182t-181-140t-214-91t-238-32q-123 0-237 32t-214 90t-182 141t-140 181t-91 214t-32 238q0 27 10 50t27 40t41 28t50 10q38 0 67-9t56-24t52-31t55-31t67-23t87-10q80 0 150 30t122 82t82 122t30 150q0 49-9 86t-24 67t-31 55t-31 52t-23 56t-10 68q0 27 10 50t27 40t41 28t50 10M512 640q27 0 50 10t40 27t28 41t10 50q0 27-10 50t-27 40t-41 28t-50 10q-27 0-50-10t-40-27t-28-41t-10-50q0-27 10-50t27-40t41-28t50-10m384-256q27 0 50 10t40 27t28 41t10 50q0 27-10 50t-27 40t-41 28t-50 10q-27 0-50-10t-40-27t-28-41t-10-50q0-27 10-50t27-40t41-28t50-10m512 384q-27 0-50-10t-40-27t-28-41t-10-50q0-27 10-50t27-40t41-28t50-10q27 0 50 10t40 27t28 41t10 50q0 27-10 50t-27 40t-41 28t-50 10m128 256q27 0 50 10t40 27t28 41t10 50q0 27-10 50t-27 40t-41 28t-50 10q-27 0-50-10t-40-27t-28-41t-10-50q0-27 10-50t27-40t41-28t50-10m-256 384q27 0 50 10t40 27t28 41t10 50q0 27-10 50t-27 40t-41 28t-50 10q-27 0-50-10t-40-27t-28-41t-10-50q0-27 10-50t27-40t41-28t50-10" />
                </svg>
                Pick color
                <Icon icon="solar:arrow-right-linear" className="size-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
          {isFolders && pickerOpen ? (
            <div className="mt-3">
              <ColorPicker02
                colors={[
                  '#ffd9cc', '#fbd4e6', '#e2d8ff', '#d9e9ff', '#ffe9b8', '#cfeee0',
                ]}
                defaultValue="#ffd9cc"
                defaultOpen
                title="Your colors"
                paletteLabel="Your colors"
                triggerLabel="Pick color"
                onOpenChange={(o) => { if (!o) setPickerOpen(false); }}
                className="w-full max-w-[282px]"
              />
            </div>
          ) : null}
        </div>
      </div>
      {isFolders && pickerOpen ? null : (
        <div aria-hidden="true" className="pointer-events-none mt-auto pt-6">
          <Preview />
        </div>
      )}
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

function TrustStrip() {
  return (
    <section
      aria-label="Why Second Spring feels different"
      className="pointer-events-none relative z-10 -mt-[6.5rem] pt-10 sm:-mt-24 sm:pt-14"
    >
      {/* Cream starts where the hero ends, so the strip can overlap the hero's lower clouds without cutting them off. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[6.5rem] bottom-0 -z-10 bg-[#fffaf7] sm:top-24"
      />
      <div className="pointer-events-auto mx-auto max-w-6xl px-3 sm:px-6">
        <div className="relative isolate overflow-hidden rounded-[1.75rem] border border-white/70 shadow-[0_18px_50px_-42px_rgba(64,38,55,0.4)]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <CloudShader
              className="absolute inset-0 h-full min-h-0"
              speed={0.5}
              count={4}
              cloudColor="#ffffff"
              skyTopColor="#bcd8f2"
              skyBottomColor="#f3dbe6"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,250,247,0.62)_0%,rgba(255,250,247,0.42)_55%,rgba(255,250,247,0.58)_100%)]" />
          </div>
          <div className="relative z-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3.5 px-3 py-5 sm:px-8 xl:gap-x-4">
            {TRUST_POINTS.map((point) => (
              <div key={point.label} className="flex items-center gap-2.5">
                <span
                  className="grid size-8 shrink-0 place-items-center rounded-full shadow-[0_6px_14px_-8px_rgba(64,38,55,0.35)]"
                  style={{ backgroundColor: point.tint, color: point.color }}
                >
                  <Icon icon={point.icon} width={18} height={18} aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-[#3a2c3c]">{point.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PeekInside() {
  return (
    <section id="peek-inside" className="scroll-mt-24 bg-[#fffaf7] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-3 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionFlower />
            <h2 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-[#261c28] sm:text-5xl">
              Peek inside
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-[#6b5f6a]">
            Every page works from the first minute, in the Notion app on your phone too. Tap one to
            open it in the example.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MadeFor() {
  return (
    <section
      id="made-for"
      aria-labelledby="made-for-title"
      className="scroll-mt-24 bg-white pt-16 sm:pt-24"
    >
      <div className="mx-auto max-w-6xl px-3 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#f0e4e7] bg-[linear-gradient(135deg,#fff2ec_0%,#fff8ea_38%,#f4edff_100%)] p-7 sm:rounded-[2.5rem] sm:p-12 lg:p-16">
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 size-72 rounded-full bg-[#ffd9cc] opacity-70 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-28 left-1/3 size-72 rounded-full bg-[#dcd2ff] opacity-60 blur-3xl"
          />
          <Flower className="absolute top-7 right-7 hidden size-12 opacity-85 sm:block" />

          <div className="relative grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-14">
            <h2
              id="made-for-title"
              className="text-4xl leading-[1.04] font-semibold tracking-tight text-balance text-[#261c28] sm:text-5xl lg:text-6xl"
            >
              <span className="block">Made for the way</span>
              <span
                className="block bg-clip-text pb-1 text-transparent"
                style={{ backgroundImage: SPRING_GRADIENT }}
              >
                your brain works
              </span>
            </h2>

            <div>
              <span
                aria-hidden="true"
                className="block h-9 font-serif text-7xl leading-none text-[#f43f9e]/25"
              >
                &ldquo;
              </span>
              <p className="-mt-2 text-lg leading-relaxed text-[#5f5560] sm:text-xl">
                Other planners make you freeze with long lists and make you feel bad when you stop.{' '}
                <span className="font-medium text-[#261c28]">
                  This one expects life to get messy and lets you start again easily.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhySecondSpring() {
  return (
    <section
      id="why-second-spring"
      aria-labelledby="why-second-spring-title"
      className="scroll-mt-24 bg-white pt-16 pb-16 sm:pt-20 sm:pb-24"
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-3 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-14">
        <div>
          <SectionFlower />
          <h2
            id="why-second-spring-title"
            className="mt-4 text-4xl leading-[1.06] font-semibold tracking-tight text-balance text-[#261c28] sm:text-5xl"
          >
            Why I made{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: SPRING_GRADIENT }}
            >
              Second Spring
            </span>
          </h2>
        </div>

        <figure className="relative rounded-[2rem] border border-[#f0e1df] bg-[#fffaf5] p-7 shadow-[0_30px_70px_-50px_rgba(64,38,55,0.45)] sm:p-10">
          <span
            aria-hidden="true"
            className="absolute top-4 right-7 font-serif text-7xl leading-none text-[#f43f9e]/20"
          >
            &rdquo;
          </span>
          <blockquote className="relative font-serif text-2xl leading-relaxed text-[#3a2c3c] italic sm:text-3xl">
            I built Second Spring because I needed a planner that forgives me. Missed weeks should not feel like failure.
          </blockquote>
          <figcaption className="mt-7 flex items-center gap-3">
            <span className="h-px w-8 bg-[#e6d5d8]" />
            <span className="font-serif text-xl text-[#6b5f6a] italic">Thathobo Gabothuse</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Pricing({ onPlanSelect }: { onPlanSelect?: (plan: any) => void }) {
  return <Pricing04 id="pricing" className="scroll-mt-24" onPlanSelect={onPlanSelect} />;
}

function AfterYouPay() {
  return (
    <div id="after-you-pay" className="scroll-mt-24 bg-white">
      <Blog07 className="scroll-mt-8 pb-0 sm:pb-0" />
      <div className="mx-auto max-w-6xl px-3 pb-16 sm:px-6 sm:pb-24">
        <div className="flex items-start gap-3 rounded-2xl border border-dashed border-[#e3d3d7] bg-white px-5 py-4 text-sm leading-relaxed text-[#6b5f6a] sm:items-center">
          <Icon
            icon="solar:heart-linear"
            className="mt-0.5 size-4 shrink-0 text-[#f43f9e] sm:mt-0"
            aria-hidden="true"
          />
          <p>Not the right fit? Email me within 30 days of purchase for a full refund — no questions asked.</p>
        </div>
      </div>
    </div>
  );
}

function Questions() {
  return <Faq08 id="questions" className="scroll-mt-24" ctaHref="#waitlist" />;
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export interface SecondSpringLandingProps {
  content: HeroContent;
  colors?: readonly string[];
}

export function SecondSpringLanding({ content, colors }: SecondSpringLandingProps) {
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = () => setContactOpen(true);
  const onNavigate = (href: string) => {
    if (href === '/contact') {
      openContact();
      return false;
    }
    return undefined;
  };
  return (
    <div id="top" className="min-h-svh bg-background font-sans text-foreground">
      <FloatingNavbar
        brandName="Second Spring"
        homeHref="#top"
        logo={<Flower className="size-7" />}
        onNavigate={onNavigate}
      />
      <main>
        <GlowHero content={content} colors={colors} onNavigate={onNavigate} />
        <TrustStrip />
        <PeekInside />
        <MadeFor />
        <WhySecondSpring />
        <HowItWorks08 />
        <Pricing onPlanSelect={(plan) => { if (plan.id === 'preorder') openContact(); }} />
        <AfterYouPay />
        <Questions />
      </main>
      <footer>
        <Footer06 />
      </footer>
      {contactOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setContactOpen(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-5xl overflow-auto rounded-2xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setContactOpen(false)}
              className="absolute right-4 top-4 z-10 grid size-8 place-items-center rounded-full bg-white/80 text-[#261c28] shadow-sm hover:bg-[#f7f7f7]"
              aria-label="Close"
            >
              <Icon icon="solar:close-circle-linear" className="size-5" />
            </button>
            <div className="pr-4">
              <Contact01 />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default SecondSpringLanding;
