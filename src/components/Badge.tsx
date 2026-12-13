import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { Check, X } from 'lucide-react';
import { cn } from '../lib/cn';
import type { Size, Tone } from '../lib/types';
import { useTokenyTheme } from './ThemeProvider';

export type BadgeVariant = 'soft' | 'solid' | 'outline' | 'glass';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
  variant?: BadgeVariant;
  size?: Size;
  dot?: boolean;
  pulse?: boolean;
  icon?: ReactNode;
  closable?: boolean;
  onClose?: () => void;
}

const SOFT_TONES: Record<Tone, string> = {
  neutral:
    'border-line bg-muted/90 text-fg-secondary',
  brand:
    'border-brand-border bg-brand-soft text-brand-text dark:border-brand/35 dark:bg-brand/15',
  success:
    'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300',
  warning:
    'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300',
  danger:
    'border-red-200 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-300',
  info:
    'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-300',
};

const SOLID_TONES: Record<Tone, string> = {
  neutral: 'border-transparent bg-fg text-surface',
  brand: 'border-transparent bg-brand text-brand-foreground',
  success: 'border-transparent bg-emerald-600 text-white',
  warning: 'border-transparent bg-amber-500 text-slate-950',
  danger: 'border-transparent bg-red-600 text-white',
  info: 'border-transparent bg-sky-600 text-white',
};

const OUTLINE_TONES: Record<Tone, string> = {
  neutral: 'border-line-strong bg-transparent text-fg-secondary',
  brand: 'border-brand/60 bg-transparent text-brand',
  success: 'border-emerald-500/60 bg-transparent text-emerald-600 dark:text-emerald-400',
  warning: 'border-amber-500/60 bg-transparent text-amber-700 dark:text-amber-300',
  danger: 'border-red-500/60 bg-transparent text-red-600 dark:text-red-400',
  info: 'border-sky-500/60 bg-transparent text-sky-600 dark:text-sky-400',
};

const GLASS_TONES: Record<Tone, string> = {
  neutral: 'border-line/70 bg-surface/75 text-fg-secondary backdrop-blur-md',
  brand: 'border-brand/30 bg-brand/10 text-brand backdrop-blur-md',
  success: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 backdrop-blur-md',
  warning: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300 backdrop-blur-md',
  danger: 'border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-300 backdrop-blur-md',
  info: 'border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-300 backdrop-blur-md',
};

const BADGE_SIZES: Record<Size, string> = {
  sm: 'h-5 px-2 text-[11px] gap-1',
  md: 'h-6 px-2.5 text-xs gap-1.5',
  lg: 'h-7 px-3 text-[13px] gap-1.5',
};

export function Badge({
  tone = 'neutral',
  variant = 'soft',
  size,
  dot = false,
  pulse = false,
  icon,
  closable = false,
  onClose,
  className,
  children,
  ...props
}: BadgeProps) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const palette =
    variant === 'solid'
      ? SOLID_TONES[tone]
      : variant === 'outline'
        ? OUTLINE_TONES[tone]
        : variant === 'glass'
          ? GLASS_TONES[tone]
          : SOFT_TONES[tone];

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center whitespace-nowrap rounded-full border font-semibold leading-none tracking-[-0.01em] tabular-nums transition-colors',
        BADGE_SIZES[resolvedSize],
        palette,
        className,
      )}
      {...props}
    >
      {(dot || pulse) && (
        <span className="relative inline-flex h-1.5 w-1.5 shrink-0">
          {pulse && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-65" />
          )}
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
        </span>
      )}
      {icon && <span className="inline-flex shrink-0 items-center">{icon}</span>}
      <span className="inline-flex min-w-0 items-center gap-1">{children}</span>
      {closable && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose?.();
          }}
          aria-label="移除标签"
          className="-mr-1 inline-flex h-4 w-4 items-center justify-center rounded-full opacity-70 transition hover:bg-black/10 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current dark:hover:bg-white/15"
        >
          <X size={10} />
        </button>
      )}
    </span>
  );
}

export function Tag({ className, ...props }: BadgeProps) {
  return <Badge className={cn('rounded-md', className)} {...props} />;
}

export interface CheckableTagProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked: boolean;
  onChange?: (checked: boolean) => void;
  size?: Size;
  showCheckIcon?: boolean;
}

export function CheckableTag({
  checked,
  onChange,
  size,
  showCheckIcon = false,
  className,
  children,
  ...props
}: CheckableTagProps) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  return (
    <button
      type="button"
      aria-pressed={checked}
      onClick={() => onChange?.(!checked)}
      className={cn(
        'inline-flex shrink-0 select-none items-center whitespace-nowrap rounded-lg border font-semibold leading-none transition-all duration-150 active:scale-[0.97]',
        BADGE_SIZES[resolvedSize],
        checked
          ? 'border-brand/50 bg-brand text-brand-foreground'
          : 'border-line bg-surface text-fg-secondary hover:border-line-strong hover:bg-subtle hover:text-fg',
        className,
      )}
      {...props}
    >
      {checked && showCheckIcon && <Check size={11} strokeWidth={2.6} />}
      <span className="inline-flex min-w-0 items-center gap-1">{children}</span>
    </button>
  );
}

export interface CountBadgeProps {
  count?: number;
  maxCount?: number;
  dot?: boolean;
  showZero?: boolean;
  tone?: Tone;
  children?: ReactNode;
  className?: string;
}

export function CountBadge({
  count = 0,
  maxCount = 99,
  dot = false,
  showZero = false,
  tone = 'danger',
  children,
  className,
}: CountBadgeProps) {
  const visible = dot || count > 0 || showZero;
  const display = count > maxCount ? `${maxCount}+` : String(count);

  if (!children) {
    if (!visible) return null;
    return (
      <span
        className={cn(
          'inline-flex items-center justify-center rounded-full font-bold tabular-nums',
          dot ? 'h-2 w-2' : 'h-[18px] min-w-[18px] px-1 text-[10px]',
          SOLID_TONES[tone],
          className,
        )}
      >
        {!dot && display}
      </span>
    );
  }

  return (
    <span className={cn('relative inline-flex shrink-0', className)}>
      {children}
      {visible && (
        <span
          className={cn(
            'pointer-events-none absolute -right-1.5 -top-1.5 inline-flex items-center justify-center rounded-full font-bold tabular-nums ring-2 ring-surface',
            dot ? 'h-2.5 w-2.5' : 'h-[18px] min-w-[18px] px-1 text-[10px] leading-none',
            SOLID_TONES[tone],
          )}
        >
          {!dot && display}
        </span>
      )}
    </span>
  );
}
