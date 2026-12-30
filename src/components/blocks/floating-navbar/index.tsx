'use client';

import { cn } from '@/lib/utils';
import { FloatingNavbar } from './floating-navbar';

export interface FloatingNavbarDemoProps {
  className?: string;
  brandName?: string;
  sound?: boolean;
}

export default function FloatingNavbarDemo({ className, brandName = 'Acme', sound = true }: FloatingNavbarDemoProps) {
  return (
    <div className={cn('relative mx-auto w-full overflow-hidden rounded-xl border border-border select-none', className)}>
      {/* Empty stage: the pill floats at the top and expands into this space. */}
      <div className="relative h-[24rem] bg-muted/40">
        <FloatingNavbar position="absolute" brandName={brandName} sound={sound} onNavigate={() => false} />
      </div>
    </div>
  );
}

export * from './floating-navbar';
export * from './menu-data';
export * from './demo-logo';
