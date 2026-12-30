'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  showCount?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, showCount, maxLength, value, onChange, ...props }, ref) => {
    const [count, setCount] = React.useState(typeof value === 'string' ? value.length : 0);
    React.useEffect(() => {
      if (typeof value === 'string') setCount(value.length);
    }, [value]);
    return (
      <div className="flex flex-col gap-1">
        <textarea
          ref={ref}
          maxLength={maxLength}
          value={value}
          onChange={(e) => {
            setCount(e.target.value.length);
            onChange?.(e);
          }}
          className={cn(
            'min-h-[100px] w-full rounded-xl border border-[#e5e5e5] bg-white px-3 py-2 text-sm text-[#261c28] outline-none',
            'placeholder:text-[#8a7680] focus:border-[#f43f9e]',
            className
          )}
          {...props}
        />
        {showCount ? (
          <span className="self-end text-xs text-[#8a7680]">
            {count}
            {maxLength ? ` / ${maxLength}` : ''}
          </span>
        ) : null}
      </div>
    );
  }
);
Textarea.displayName = 'Textarea';
export default Textarea;
