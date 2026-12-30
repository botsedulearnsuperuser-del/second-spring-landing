'use client';

import * as React from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  leadingIcon?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, leadingIcon, ...props }, ref) => {
    return (
      <div className="relative">
        {leadingIcon ? (
          <Icon icon={leadingIcon} className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#8a7680]" />
        ) : null}
        <input
          ref={ref}
          className={cn(
            'h-10 w-full rounded-xl border border-[#e5e5e5] bg-white px-3 text-sm text-[#261c28] outline-none',
            'placeholder:text-[#8a7680] focus:border-[#f43f9e]',
            leadingIcon && 'pl-9',
            className
          )}
          {...props}
        />
      </div>
    );
  }
);
Input.displayName = 'Input';
export default Input;
