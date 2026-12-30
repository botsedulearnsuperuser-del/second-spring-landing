'use client';

import * as React from 'react';
import NumberFlow, { type Format } from '@number-flow/react';
import { cn } from '@/lib/utils';

export interface NumberProps {
  value: number;
  format?: Format;
  locales?: Intl.LocalesArgument;
  prefix?: string;
  suffix?: string;
  animateOnMount?: boolean;
  tabular?: boolean;
  className?: string;
}

function NumberValue({
  value,
  format,
  locales,
  prefix,
  suffix,
  animateOnMount = false,
  tabular = true,
  className,
}: NumberProps) {
  const [mounted, setMounted] = React.useState(!animateOnMount);
  React.useEffect(() => {
    if (mounted) return;
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, [mounted]);
  const shown = mounted ? value : 0;

  return (
    <NumberFlow
      data-slot="number"
      value={shown}
      format={format}
      locales={locales}
      prefix={prefix}
      suffix={suffix}
      respectMotionPreference
      className={cn(tabular && 'tabular-nums', className)}
    />
  );
}

export { NumberValue };
export default NumberValue;
