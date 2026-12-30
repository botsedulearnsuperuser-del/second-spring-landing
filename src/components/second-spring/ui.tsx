import { FlowerAnimation } from '@/components/ui/flower-animation';
import { cn } from '@/lib/utils';

export const SPRING_GRADIENT =
  'linear-gradient(90deg, #ff6a3d 0%, #f43f9e 36%, #8b5cf6 68%, #3b82f6 100%)';
export const SPRING_INK = '#261c28';

/** The site's flower mark, now the animated Uiverse flower. */
export function Flower({ className }: { className?: string }) {
  return <FlowerAnimation className={className} />;
}

const CTA_BASE =
  'group/cta inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl px-6 text-[15px] font-semibold transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:active:scale-100 sm:w-auto';

export const ctaStyles = {
  dark: cn(
    CTA_BASE,
    'bg-[#261c28] text-white hover:bg-[#3a2c3c] focus-visible:outline-[#f43f9e]'
  ),
  light: cn(
    CTA_BASE,
    'bg-white text-[#261c28] hover:bg-[#fff1ea] focus-visible:outline-white'
  ),
  outline: cn(
    CTA_BASE,
    'border border-[#e8dadd] bg-white text-[#261c28] hover:border-[#f0b8ab] hover:bg-[#fff7f4] focus-visible:outline-[#f43f9e]'
  ),
  outlineLight: cn(
    CTA_BASE,
    'border border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10 focus-visible:outline-white'
  ),
};
