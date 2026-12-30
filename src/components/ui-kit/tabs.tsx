'use client';

import * as React from 'react';
import { Tabs as TabsPrimitive } from 'radix-ui';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { exit, instant, spring, useReducedMotion } from './motion';

interface TabsContextValue {
  id: string;
  value: string | undefined;
  hovered: string | null;
  session: number;
  setHovered: (value: string | null) => void;
}

const TabsContext = React.createContext<TabsContextValue | null>(null);

function useTabs() {
  const ctx = React.useContext(TabsContext);
  if (!ctx) throw new Error('Tabs parts must be used inside <Tabs>.');
  return ctx;
}

export type TabsProps = React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root>;

const Tabs = React.forwardRef<React.ComponentRef<typeof TabsPrimitive.Root>, TabsProps>(
  ({ value: valueProp, defaultValue, onValueChange, activationMode = 'manual', ...props }, ref) => {
    const id = React.useId();
    const [internal, setInternal] = React.useState(defaultValue);
    const value = valueProp ?? internal;
    const [hovered, setHoveredState] = React.useState<string | null>(null);
    const [session, setSession] = React.useState(0);

    const hoveredRef = React.useRef<string | null>(null);
    const setHovered = React.useCallback(
      (next: string | null) => {
        const previous = hoveredRef.current;
        if (previous === next) return;
        if (previous === null || next === null || next === value || previous === value) {
          setSession((s) => s + 1);
        }
        hoveredRef.current = next;
        setHoveredState(next);
      },
      [value]
    );

    return (
      <TabsContext.Provider value={{ id, value, hovered, session, setHovered }}>
        <TabsPrimitive.Root
          ref={ref}
          data-slot="tabs"
          value={value}
          activationMode={activationMode}
          onValueChange={(next) => {
            if (valueProp === undefined) setInternal(next);
            onValueChange?.(next);
          }}
          {...props}
        />
      </TabsContext.Provider>
    );
  }
);
Tabs.displayName = 'Tabs';

export type TabsListProps = React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>;

const TabsList = React.forwardRef<React.ComponentRef<typeof TabsPrimitive.List>, TabsListProps>(
  ({ className, onPointerLeave, ...props }, ref) => {
    const { setHovered } = useTabs();
    return (
      <TabsPrimitive.List
        ref={ref}
        data-slot="tabs-list"
        className={cn(
          'relative isolate grid auto-cols-fr grid-flow-col gap-1 rounded-full border border-[#f0e3e6] bg-white p-1 shadow-[0_20px_50px_-40px_rgba(64,38,55,0.45)]',
          className
        )}
        onPointerLeave={(event) => {
          setHovered(null);
          onPointerLeave?.(event);
        }}
        {...props}
      />
    );
  }
);
TabsList.displayName = 'TabsList';

export type TabsTriggerProps = React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>;

const TabsTrigger = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Trigger>,
  TabsTriggerProps
>(({ className, value, children, onPointerEnter, ...props }, ref) => {
  const { id, value: selectedValue, hovered, session, setHovered } = useTabs();
  const reduce = useReducedMotion();
  const selected = selectedValue === value;
  const showHover = hovered === value && !selected;

  return (
    <TabsPrimitive.Trigger
      ref={ref}
      value={value}
      data-slot="tabs-trigger"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setHovered(value);
        onPointerEnter?.(event);
      }}
      className={cn(
        'relative z-10 flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-sm font-semibold whitespace-nowrap text-[#6b5f6a] outline-none sm:px-5',
        'transition-colors duration-100 ease-out hover:text-[#261c28] data-[state=active]:text-white',
        'focus-visible:ring-2 focus-visible:ring-[#f43f9e]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    >
      <AnimatePresence initial={false}>
        {showHover ? (
          <motion.span
            key={`hover-${session}`}
            layoutId={`${id}-hover-${session}`}
            aria-hidden
            className="absolute inset-0 -z-10 rounded-full bg-[#fff1ea]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            exit={{ opacity: 0, transition: exit.fast }}
            transition={reduce ? instant : spring.fast}
          />
        ) : null}
      </AnimatePresence>
      {selected ? (
        <motion.span
          layoutId={`${id}-active`}
          aria-hidden
          className="absolute inset-0 -z-10 rounded-full bg-[#241a26] shadow-[0_10px_20px_-12px_rgba(36,26,38,0.7)]"
          transition={reduce ? instant : spring.moderate}
        />
      ) : null}
      {children}
    </TabsPrimitive.Trigger>
  );
});
TabsTrigger.displayName = 'TabsTrigger';

export { Tabs, TabsList, TabsTrigger };
export default Tabs;
