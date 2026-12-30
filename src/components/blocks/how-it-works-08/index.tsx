'use client';

import { cn } from '@/lib/utils';
import { HowItWorks08 } from './how-it-works-08';

export interface HowItWorks08DemoProps {
  className?: string;
}

export default function HowItWorks08Demo({ className }: HowItWorks08DemoProps) {
  return (
    <div className={cn('relative w-full', className)}>
      <HowItWorks08 />
    </div>
  );
}

export * from './how-it-works-08';
