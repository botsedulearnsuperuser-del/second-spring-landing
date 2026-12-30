'use client';

import { cn } from '@/lib/utils';
import { Faq08 } from './faq-08';

export interface Faq08DemoProps {
  className?: string;
}

export default function Faq08Demo({ className }: Faq08DemoProps) {
  return (
    <div className={cn('relative w-full', className)}>
      <Faq08 />
    </div>
  );
}

export * from './faq-08';
