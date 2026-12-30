import type { HeroContent } from '@/components/blocks/glow-hero';
import { SecondSpringLanding } from '@/components/second-spring/SecondSpringLanding';

const SECOND_SPRING_CONTENT: HeroContent = {
  badge: { tag: 'Notion', label: '$12 pre-order is open', href: '#peek-inside' },
  headline: 'Meet your',
  highlight: 'Second Spring.',
  description:
    'A gentle Notion planner for women diagnosed with ADHD later in life. It forgives the weeks you miss.',
  primary: { label: 'Pre-order for $12', href: '/contact' },
  secondary: { label: 'Join free waitlist', href: '#waitlist' },
};

const SECOND_SPRING_GLOW = ['#ff6a3d', '#f43f9e', '#8b5cf6', '#3b82f6'] as const;

export default function SecondSpringPage() {
  return <SecondSpringLanding content={SECOND_SPRING_CONTENT} colors={SECOND_SPRING_GLOW} />;
}
