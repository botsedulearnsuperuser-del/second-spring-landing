'use client';

import * as React from 'react';
import { Checkbox as CheckboxPrimitive } from 'radix-ui';
import { Icon } from '@iconify/react';
import { cn } from '@/lib/utils';

export interface CheckboxProps extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> {}

export const Checkbox = React.forwardRef<React.ComponentRef<typeof CheckboxPrimitive.Root>, CheckboxProps>(
  ({ className, ...props }, ref) => {
    return (
      <CheckboxPrimitive.Root
        ref={ref}
        className={cn(
          'grid size-4 shrink-0 place-items-center rounded border border-[#e5e5e5] bg-white outline-none focus-visible:ring-2 focus-visible:ring-[#f43f9e]/40',
          className
        )}
        {...props}
      >
        <CheckboxPrimitive.Indicator>
          <Icon icon="solar:check-read-linear" className="size-3 text-[#261c28]" />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
    );
  }
);
Checkbox.displayName = 'Checkbox';
export default Checkbox;
