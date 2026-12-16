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
    'border border-transparent bg-brand text-brand-foreground hover:bg-brand-hover active:bg-brand-deep',
  secondary:
    'border border-transparent bg-muted text-fg hover:bg-line/90 active:bg-line dark:bg-muted dark:text-fg dark:hover:bg-line-strong/70',
  outline:
    'border border-brand/60 bg-transparent text-brand-text hover:bg-brand-soft/60 dark:border-brand/70 dark:hover:bg-brand/15',
  soft:
    'border border-transparent bg-brand-soft text-brand-text hover:bg-brand/15 dark:bg-brand/15 dark:hover:bg-brand/25',
  ghost:
    'border border-transparent bg-transparent text-fg-secondary hover:bg-muted hover:text-fg',
  danger:
    'border border-transparent bg-[#F53F3F] text-white hover:bg-[#F76560] active:bg-[#CB272D] dark:bg-[#CB2634] dark:hover:bg-[#E03131] dark:active:bg-[#A1151E]',
  link:
    'h-auto border-transparent px-0 text-brand-text hover:text-brand-hover hover:underline underline-offset-4',
};

const BUTTON_SIZES: Record<Size, string> = {
  sm: 'h-tk-sm px-3 text-xs gap-1.5',
  md: 'h-tk-md px-3.5 text-[13px] gap-2',
  lg: 'h-tk-lg px-5 text-sm gap-2',
};

const BUTTON_SHAPES: Record<ButtonShape, Record<Size, string>> = {
  default: { sm: 'rounded-lg', md: 'rounded-lg', lg: 'rounded-lg' },
  pill: { sm: 'rounded-full', md: 'rounded-full', lg: 'rounded-full' },
  square: { sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-sm' },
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
        'inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap font-medium transition-colors duration-150',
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
  sm: 'h-tk-sm w-tk-sm',
  md: 'h-tk-md w-tk-md',
  lg: 'h-tk-lg w-tk-lg',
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
  md: '[&>*:first-child]:rounded-l-lg [&>*:first-child_button]:rounded-l-lg',
  lg: '[&>*:first-child]:rounded-l-lg [&>*:first-child_button]:rounded-l-lg',
};

const GROUP_LAST_RADIUS: Record<Size, string> = {
  sm: '[&>*:last-child]:rounded-r-lg [&>*:last-child_button]:rounded-r-lg',
  md: '[&>*:last-child]:rounded-r-lg [&>*:last-child_button]:rounded-r-lg',
  lg: '[&>*:last-child]:rounded-r-lg [&>*:last-child_button]:rounded-r-lg',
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
