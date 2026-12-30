/** Placeholder copy for the Glow Hero block. Replace with your own. */

export interface HeroLink {
  label: string;
  href: string;
}

export interface HeroContent {
  badge?: HeroLink & { tag?: string };
  headline: string;
  highlight: string;
  description?: string;
  primary: HeroLink;
  secondary?: HeroLink;
}

export const HERO_CONTENT: HeroContent = {
  badge: { tag: 'Notion', label: '$12 pre-order is open', href: '#peek-inside' },
  headline: 'Meet your',
  highlight: 'Second Spring.',
  description: 'A gentle Notion planner for women diagnosed with ADHD later in life. It forgives the weeks you miss.',
  primary: { label: 'Pre-order for $12', href: '/contact' },
  secondary: { label: 'Join free waitlist', href: '#waitlist' },
};

export const HERO_GLOW = ['#ff6a3d', '#f43f9e', '#8b5cf6', '#3b82f6'] as const;
