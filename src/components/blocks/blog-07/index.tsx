'use client';

import { cn } from '@/lib/utils';
import { Blog07 } from './blog-07';

export interface Blog07DemoProps {
  className?: string;
}

export default function Blog07Demo({ className }: Blog07DemoProps) {
  return (
    <div className={cn('relative w-full', className)}>
      <Blog07 />
    </div>
  );
}

export * from './blog-07';
