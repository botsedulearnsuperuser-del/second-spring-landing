'use client';

import { cn } from '@/lib/utils';
import { Footer06 } from './footer-06';

export interface Footer06DemoProps {
  className?: string;
}

export default function Footer06Demo({ className }: Footer06DemoProps) {
  return (
    <div className={cn('relative w-full', className)}>
      <Footer06 />
    </div>
  );
}

export * from './footer-06';
