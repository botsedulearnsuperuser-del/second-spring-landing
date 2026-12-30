'use client';

import * as React from 'react';
import { forwardRef, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Icon } from '@iconify/react';
import { cn } from '@/lib/utils';
import { spring } from '@/components/ui-kit/motion';

const THEME_COLORS = ['#FCFCFA', '#E6E4DF', '#CBC8C1', '#9C9890', '#615D56', '#2F2C28', '#2E6BE6', '#3FB8D9', '#8A5CF0', '#E9A23B', '#E2558F'];

/** True when a dark check mark reads better than a white one on this color. */
function isLight(hex: string) {
  const n = parseInt(hex.replace('#', ''), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return r * 0.299 + g * 0.587 + b * 0.114 > 186;
}

type ColorPicker02Props = Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> & {
  /** Palette swatches, as hex values. */
  colors?: string[];
  defaultValue?: string;
  /** Whether the panel starts open. */
  defaultOpen?: boolean;
  title?: string;
  paletteLabel?: string;
  triggerLabel?: string;
  onChange?: (hex: string) => void;
  onColorsChange?: (colors: string[]) => void;
  onOpenChange?: (open: boolean) => void;
};

const ColorPicker02 = forwardRef<HTMLDivElement, ColorPicker02Props>(function ColorPicker02(
  {
    className,
    colors: initialColors = THEME_COLORS,
    defaultValue = '#615D56',
    defaultOpen = true,
    title = 'Pick a color',
    paletteLabel = 'Brand palette',
    triggerLabel = 'Choose color',
    onChange,
    onColorsChange,
    onOpenChange,
    ...props
  },
  ref,
) {
  const [open, setOpen] = useState(defaultOpen);
  React.useEffect(() => {
    onOpenChange?.(open);
  }, [open, onOpenChange]);
  const [value, setValue] = useState(defaultValue);
  const [colors, setColorsState] = useState(initialColors);
  const [editing, setEditing] = useState(false);
  const customRef = useRef<HTMLInputElement>(null);

  const select = (color: string) => {
    setValue(color);
    onChange?.(color);
  };
  const setColors = (next: string[]) => {
    setColorsState(next);
    onColorsChange?.(next);
  };

  if (!open) {
    return (
      <div ref={ref} data-slot="color-picker-02" className={cn('flex justify-center', className)} {...props}>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-white px-3 text-sm text-[#595959] shadow-sm ring-1 ring-inset ring-[#e5e5e5] outline-none transition hover:bg-[#f7f7f7] hover:text-[#261c28] focus-visible:shadow-focus-important"
        >
          <span className="size-4 rounded-full ring-1 ring-inset ring-[#e5e5e5]" style={{ backgroundColor: value }} />
          {triggerLabel}
        </button>
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-label={title}
      data-slot="color-picker-02"
      initial={{ opacity: 0, scale: 0.96, y: 4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={spring.moderate}
      className={cn('w-full max-w-[282px] overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-inset ring-[#e5e5e5]', className)}
      {...(props as React.ComponentProps<typeof motion.div>)}
    >
      <div className="flex items-center justify-between border-b border-edge-soft py-3 pl-5 pr-3">
        <span className="text-sm text-[#261c28]">{title}</span>
        <button
          type="button"
          aria-label="Close"
          onClick={() => setOpen(false)}
          className="flex size-6 cursor-pointer items-center justify-center rounded-md text-[#595959] outline-none transition hover:bg-[#f7f7f7] hover:text-[#261c28] focus-visible:bg-[#f7f7f7]"
        >
          <Icon icon="solar:close-circle-linear" className="size-[18px]" />
        </button>
      </div>
      <div className="flex flex-col gap-4 p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-[#595959]">{paletteLabel}</span>
          <button
            type="button"
            aria-pressed={editing}
            onClick={() => setEditing((e) => !e)}
            className="cursor-pointer text-sm text-[#f43f9e] outline-none hover:underline focus-visible:underline"
          >
            {editing ? 'Done' : 'Edit'}
          </button>
        </div>
        <div role="radiogroup" aria-label={paletteLabel} className="grid grid-cols-6 gap-2.5">
          <AnimatePresence initial={false}>
            {colors.map((color, i) => {
              const selected = color === value;
              return (
                <motion.div
                  key={color}
                  layout
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="relative"
 transition={spring.moderate}>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-label={color}
                    data-demo-target={i === 7 ? 'color-picker-02' : undefined}
                    onClick={() => select(color)}
                    className={cn(
                      'flex size-8 cursor-pointer items-center justify-center rounded-full outline-none ring-1 ring-inset ring-[#e5e5e5] transition hover:scale-105 focus-visible:ring-2 focus-visible:ring-brand-solid',
                      selected && 'shadow-[0_0_0_2px_#ffffff,0_0_0_4px_#e5e5e5]',
                    )}
                    style={{ backgroundColor: color }}
                  >
                    {selected && <Icon icon="solar:check-circle-linear" className={cn('size-4', isLight(color) ? 'text-[#261c28]' : 'text-white')} />}
                  </button>
                  {editing && (
                    <button
                      type="button"
                      aria-label={`Remove ${color}`}
                      onClick={() => setColors(colors.filter((c) => c !== color))}
                      className="absolute -right-1 -top-1 flex size-4 cursor-pointer items-center justify-center rounded-full bg-[#261c28] text-white shadow-sm"
                    >
                      <Icon icon="solar:close-circle-linear" className="size-3" />
                    </button>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
          <motion.button
            layout
            type="button"
            aria-label="Add a custom color"
            onClick={() => customRef.current?.click()}
            className="flex size-8 cursor-pointer items-center justify-center rounded-full text-[#8a7680] ring-1 ring-inset ring-[#e5e5e5] transition hover:bg-[#f7f7f7] hover:text-[#261c28]"
 transition={spring.moderate}>
            <Icon icon="solar:add-circle-linear" className="size-4" />
          </motion.button>
          <input
            ref={customRef}
            type="color"
            tabIndex={-1}
            aria-hidden="true"
            className="sr-only"
            onChange={(e) => {
              const hex = e.target.value.toUpperCase();
              if (!colors.includes(hex)) setColors([...colors, hex]);
              select(hex);
            }}
          />
        </div>
        <span className="text-xs text-[#8a7680]">{value}</span>
      </div>
    </motion.div>
  );
});

ColorPicker02.displayName = 'ColorPicker02';

export { ColorPicker02 };
export type { ColorPicker02Props };
export default ColorPicker02;
