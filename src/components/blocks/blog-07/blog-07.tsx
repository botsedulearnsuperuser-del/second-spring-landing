'use client';

import * as React from 'react';
import { forwardRef } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { instant, spring, useReducedMotion } from '@/components/ui-kit/motion';
import { Icon } from '@iconify/react';

export interface Blog07Post {
  image: string;
  /** Alt text for the image. Defaults to the title. */
  imageAlt?: string;
  title: string;
  date: string;
  /** Wide, taller card on extra-large screens. */
  featured?: boolean;
  href?: string;
}

export interface Blog07Props extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  /** Second line of the heading on large screens. */
  titleBreak?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  posts?: Blog07Post[];
}

const DEFAULT_POSTS: Blog07Post[] = [
  {
    image: '/images/blog-07-step-01.jpg',
    imageAlt: 'A hand holds a bank card beside a laptop on a warm, plant-filled desk.',
    title: '01 · Today',
    date: 'Pay $12 on Gumroad.',
    href: '#preorder',
  },
  {
    image: '/images/blog-07-step-02.jpg',
    imageAlt: 'A phone on a sunny desk shows a soft pastel email card beside a cup of coffee.',
    title: '02 · Launch day',
    date: 'Get the link in your email.',
    featured: true,
    href: '#questions',
  },
  {
    image: '/images/blog-07-step-03.jpg',
    imageAlt: 'An open laptop shows a calm, pastel planner page on a tidy desk.',
    title: '03 · Two minutes later',
    date: 'Copy it into Notion and start.',
    href: '#peek-inside',
  },
];

/** Split blog header above a row of image cards with a larger featured card in the middle. */
const Blog07 = forwardRef<HTMLDivElement, Blog07Props>(function Blog07(
  {
    className,
    title = 'What happens',
    titleBreak = 'after you pay',
    description = 'A gentle Notion planner for women diagnosed with ADHD later in life. It forgives the weeks you miss.',
    ctaLabel = 'Pre-order for $12',
    ctaHref = '#preorder',
    posts = DEFAULT_POSTS,
    ...props
  },
  ref
) {
  const reduce = useReducedMotion();

  return (
    <div
      className={cn('w-full bg-white py-16 sm:py-24', className)}
      data-slot="blog-07"
      ref={ref}
      {...props}
    >
      <div className="relative mx-auto w-full max-w-6xl px-3 sm:px-6">
        <div className="flex flex-col items-start gap-8 lg:gap-12">
          <div className="flex w-full flex-col gap-5 lg:max-w-[808px] lg:flex-row lg:flex-wrap lg:items-end lg:gap-6">
            <div className="flex w-full flex-col items-start gap-3 lg:w-[496px]">
              <h2 className="text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-[#261c28] sm:text-5xl">
                {title} <br className="hidden lg:block" />
                <span className="font-newsreader text-[#a08d9a]">{titleBreak}</span>
              </h2>
            </div>

            <div className="flex w-full flex-col gap-3 lg:w-[288px] lg:gap-5">
              <p className="text-base leading-relaxed text-[#6b5f6a] sm:text-lg">
                {description}
              </p>
              <a
                href={ctaHref}
                className="group inline-flex min-h-11 w-fit cursor-pointer items-center gap-1.5 rounded-sm text-[15px] font-semibold text-[#261c28] underline decoration-transparent underline-offset-4 transition-colors duration-300 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f43f9e] motion-reduce:transition-none"
              >
                {ctaLabel}
                <Icon
                  icon="solar:arrow-right-linear"
                  className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="-mx-3 w-[calc(100%+24px)] sm:-mx-6 sm:w-[calc(100%+48px)] xl:mx-0 xl:w-full">
            <div className="flex snap-x snap-mandatory items-start gap-5 overflow-x-auto scroll-px-3 px-3 pb-1 [scrollbar-width:none] sm:scroll-px-6 sm:px-6 lg:justify-center-safe xl:scroll-px-0 xl:gap-6 xl:overflow-visible xl:px-0 xl:pb-0 [&::-webkit-scrollbar]:hidden">
              {posts.map((post, index) => (
                <motion.a
                  key={post.title}
                  href={post.href ?? '#'}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={reduce ? instant : { ...spring.slow, delay: index * 0.08 }}
                  className={cn(
                    'group flex w-[288px] shrink-0 cursor-pointer snap-start flex-col gap-4 rounded-[28px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#f43f9e] xl:w-[272px]',
                    post.featured && 'xl:w-[512px]'
                  )}
                >
                  <span
                    className={cn(
                      'relative h-[288px] w-full shrink-0 overflow-hidden rounded-[28px] bg-[#f3e8ea]',
                      post.featured ? 'xl:h-[384px]' : 'xl:h-[272px]'
                    )}
                  >
                    <img
                      src={post.image}
                      alt={post.imageAlt ?? post.title}
                      loading="lazy"
                      className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </span>
                  <span
                    className={cn(
                      'flex w-full flex-col gap-1',
                      post.featured && 'xl:w-[400px]'
                    )}
                  >
                    <span className="text-[17px] leading-snug font-semibold text-[#261c28] underline decoration-transparent underline-offset-4 transition-colors duration-300 group-hover:decoration-current motion-reduce:transition-none sm:text-lg">
                      {post.title}
                    </span>
                    <span className="mb-2 text-sm leading-relaxed text-[#6b5f6a] sm:text-[15px]">
                      {post.date}
                    </span>
                  </span>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

Blog07.displayName = 'Blog07';

export { Blog07 };
export default Blog07;
