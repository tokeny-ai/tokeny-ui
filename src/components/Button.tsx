import { forwardRef, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { LoaderCircle } from 'lucide-react';
import { cn } from '../lib/cn';
import type { Size } from '../lib/types';
import { useTokenyTheme } from './ThemeProvider';

export type ButtonVariant = 'primary' | 'secondary' | 'soft' | 'ghost' | 'danger' | 'outline' | 'link';
export type ButtonShape = 'default' | 'pill' | 'square';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: Size;
  shape?: ButtonShape;
  loading?: boolean;
  loadingText?: string;
  block?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'border border-transparent bg-brand text-brand-foreground hover:bg-brand-hover active:bg-brand-deep active:scale-[0.985]',
  secondary:
    'border border-line-strong bg-surface text-fg hover:border-fg-dim hover:bg-subtle active:bg-muted/70 active:scale-[0.985] dark:bg-subtle dark:hover:bg-muted',
  outline:
    'border border-brand/45 bg-transparent text-brand-text hover:bg-brand-soft/75 dark:border-brand-border dark:hover:bg-brand-soft/60 active:scale-[0.985]',
  soft:
    'border border-brand-border/80 bg-brand-soft text-brand-text hover:bg-brand/15 dark:border-brand-border/85 dark:bg-brand-soft/90 dark:hover:bg-brand-soft active:scale-[0.985]',
  ghost:
    'border border-transparent text-fg-secondary hover:bg-muted/90 hover:text-fg active:scale-[0.985]',
  danger:
    'border border-transparent bg-red-600 text-white hover:bg-red-700 active:bg-red-800 active:scale-[0.985]',
  link:
    'h-auto border-transparent px-0 text-brand-text hover:text-brand-hover hover:underline underline-offset-4',
};

const BUTTON_SIZES: Record<Size, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-9 px-3.5 text-[13px] gap-2',
  lg: 'h-[42px] px-5 text-sm gap-2',
};

const BUTTON_SHAPES: Record<ButtonShape, Record<Size, string>> = {
  default: { sm: 'rounded-lg', md: 'rounded-[9px]', lg: 'rounded-[11px]' },
  pill: { sm: 'rounded-full', md: 'rounded-full', lg: 'rounded-full' },
  square: { sm: 'rounded-[4px]', md: 'rounded-[5px]', lg: 'rounded-[6px]' },
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'secondary',
    size,
    shape = 'default',
    loading = false,
    loadingText,
    block = false,
    leadingIcon,
    trailingIcon,
    disabled,
    type = 'button',
    className,
    children,
    ...props
  },
  ref,
) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        'inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap font-semibold tracking-[-0.01em] transition-all duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 focus-visible:ring-offset-1 focus-visible:ring-offset-canvas',
        'disabled:pointer-events-none disabled:opacity-45',
        BUTTON_SIZES[resolvedSize],
        BUTTON_SHAPES[shape][resolvedSize],
        BUTTON_VARIANTS[variant],
        block && 'w-full',
        className,
      )}
      {...props}
    >
      {loading ? (
        <LoaderCircle aria-hidden="true" className="animate-spin shrink-0" size={resolvedSize === 'sm' ? 13 : 15} />
      ) : (
        leadingIcon && <span className="inline-flex shrink-0 items-center justify-center">{leadingIcon}</span>
      )}
      {loading && loadingText ? loadingText : children}
      {!loading && trailingIcon && (
        <span className="inline-flex shrink-0 items-center justify-center">{trailingIcon}</span>
      )}
    </button>
  );
});

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: 'ghost' | 'secondary' | 'primary' | 'danger' | 'soft' | 'outline';
  size?: Size;
  shape?: ButtonShape;
  loading?: boolean;
}

const ICON_BTN_SIZES: Record<Size, string> = {
  sm: 'h-8 w-8',
  md: 'h-9 w-9',
  lg: 'h-[42px] w-[42px]',
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    label,
    variant = 'ghost',
    size,
    shape = 'default',
    loading = false,
    disabled,
    type = 'button',
    className,
    children,
    ...props
  },
  ref,
) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex shrink-0 select-none items-center justify-center p-0 transition-all duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
        'disabled:pointer-events-none disabled:opacity-45',
        ICON_BTN_SIZES[resolvedSize],
        BUTTON_SHAPES[shape][resolvedSize],
        BUTTON_VARIANTS[variant],
        className,
      )}
      {...props}
    >
      {loading ? (
        <LoaderCircle aria-hidden="true" className="animate-spin" size={resolvedSize === 'sm' ? 13 : 15} />
      ) : (
        children
      )}
    </button>
  );
});

export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  attached?: boolean;
  size?: Size;
}

const GROUP_FIRST_RADIUS: Record<Size, string> = {
  sm: '[&>*:first-child]:rounded-l-lg [&>*:first-child_button]:rounded-l-lg',
  md: '[&>*:first-child]:rounded-l-[9px] [&>*:first-child_button]:rounded-l-[9px]',
  lg: '[&>*:first-child]:rounded-l-[11px] [&>*:first-child_button]:rounded-l-[11px]',
};

const GROUP_LAST_RADIUS: Record<Size, string> = {
  sm: '[&>*:last-child]:rounded-r-lg [&>*:last-child_button]:rounded-r-lg',
  md: '[&>*:last-child]:rounded-r-[9px] [&>*:last-child_button]:rounded-r-[9px]',
  lg: '[&>*:last-child]:rounded-r-[11px] [&>*:last-child_button]:rounded-r-[11px]',
};

export function ButtonGroup({
  attached = true,
  size,
  className,
  children,
  ...props
}: ButtonGroupProps) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  return (
    <div
      role="group"
      className={cn(
        'inline-flex items-center',
        attached
          ? cn(
              '[&>*]:rounded-none [&>*_button]:rounded-none',
              '[&>*:not(:first-child)]:-ml-px',
              '[&>*:hover]:relative [&>*:hover]:z-10 [&>*:focus-within]:relative [&>*:focus-within]:z-10',
              GROUP_FIRST_RADIUS[resolvedSize],
              GROUP_LAST_RADIUS[resolvedSize],
            )
          : 'gap-2',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
