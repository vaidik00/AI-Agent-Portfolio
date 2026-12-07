import { cn } from '@/utils/cn';

export type BadgeVariant = 'success' | 'warning' | 'error' | 'accent' | 'neutral';

interface StatusBadgeProps {
  label: string;
  variant?: BadgeVariant;
  dot?: boolean;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  success: 'border-[#22C55E]/30 bg-[#22C55E]/10 text-[#4ADE80]',
  warning: 'border-[#F59E0B]/30 bg-[#F59E0B]/10 text-[#FBBF24]',
  error: 'border-[#EF4444]/30 bg-[#EF4444]/10 text-[#F87171]',
  accent: 'border-[#8B5CF6]/35 bg-[#8B5CF6]/12 text-[#C4B5FD]',
  neutral: 'border-[#27272A] bg-[#202024] text-[#A1A1AA]',
};

const dotColors: Record<BadgeVariant, string> = {
  success: 'bg-[#22C55E]',
  warning: 'bg-[#F59E0B]',
  error: 'bg-[#EF4444]',
  accent: 'bg-[#8B5CF6]',
  neutral: 'bg-[#A1A1AA]',
};

export function StatusBadge({
  label,
  variant = 'neutral',
  dot = false,
  className,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-tight',
        variantClasses[variant],
        className
      )}
    >
      {dot && <span className={cn('h-1.5 w-1.5 rounded-full', dotColors[variant])} />}
      {label}
    </span>
  );
}
