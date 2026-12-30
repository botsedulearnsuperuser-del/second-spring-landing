'use client';

import { cn } from '@/lib/utils';
import { GlowHero } from './glow-hero';
import { HERO_CONTENT } from './hero-data';

export interface GlowHeroDemoProps {
  className?: string;
  headline?: string;
  highlight?: string;
  showBadge?: boolean;
  sound?: boolean;
}

export default function GlowHeroDemo({
  className,
  headline = HERO_CONTENT.headline,
  highlight = HERO_CONTENT.highlight,
  showBadge = true,
  sound = true,
}: GlowHeroDemoProps) {
  return (
    <div className={cn('relative mx-auto w-full overflow-hidden rounded-xl border border-border select-none', className)}>
      <GlowHero
        headingAs="h2"
        sound={sound}
        content={{ ...HERO_CONTENT, headline, highlight, badge: showBadge ? HERO_CONTENT.badge : undefined }}
        onNavigate={() => false}
      />
    </div>
  );
}

export * from './glow-hero';
export * from './hero-data';
