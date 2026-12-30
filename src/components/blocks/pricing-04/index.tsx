'use client';

import { cn } from '@/lib/utils';
import { Pricing04 } from './pricing-04';

export interface Pricing04DemoProps {
  className?: string;
}

export default function Pricing04Demo({ className }: Pricing04DemoProps) {
  return (
    <div className={cn('relative w-full', className)}>
      <Pricing04 />
    </div>
  );
}

export * from './pricing-04';
