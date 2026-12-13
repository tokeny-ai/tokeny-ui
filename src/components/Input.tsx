import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from 'react';
import { Eye, EyeOff, Minus, Plus, X } from 'lucide-react';
import { cn } from '../lib/cn';
import type { Size } from '../lib/types';
import { supportsFieldSizing } from '../lib/webPlatform';
import { FormField } from './FormField';
import { useTokenyTheme } from './ThemeProvider';

export type InputStatus = 'default' | 'warning' | 'success' | 'error';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  label?: ReactNode;
  required?: boolean;
  size?: Size;
  hint?: ReactNode;
  error?: ReactNode;
  status?: InputStatus;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  addonBefore?: ReactNode;
  addonAfter?: ReactNode;
  clearable?: boolean;
  passwordToggle?: boolean;
  showCount?: boolean;
  onClear?: () => void;
  wrapperClassName?: string;
}

const INPUT_BOX_SIZES: Record<Size, string> = {
  sm: 'h-8 px-2.5 text-xs gap-1.5 rounded-lg',
  md: 'h-9 px-3 text-[13px] gap-2 rounded-[9px]',
  lg: 'h-[42px] px-3.5 text-sm gap-2 rounded-[11px]',
};

const STATUS_RING: Record<InputStatus, string> = {
  default: 'border-line-strong focus-within:border-brand focus-within:ring-[3px] focus-within:ring-brand/15',
  error: 'border-red-400 focus-within:border-red-500 focus-within:ring-[3px] focus-within:ring-red-500/18 dark:border-red-500/70',
  warning: 'border-amber-400 focus-within:border-amber-500 focus-within:ring-[3px] focus-within:ring-amber-500/18 dark:border-amber-500/70',
  success: 'border-emerald-400 focus-within:border-emerald-500 focus-within:ring-[3px] focus-within:ring-emerald-500/18 dark:border-emerald-500/70',
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    id,
    label,
    required,
    size,
    hint,
    error,
    status,
    leadingIcon,
    trailingIcon,
    addonBefore,
    addonAfter,
    clearable = false,
    passwordToggle = false,
    showCount = false,
    onClear,
    disabled,
    type = 'text',
    value,
    defaultValue,
    maxLength,
    onChange,
    className,
    wrapperClassName,
    ...props
  },
  ref,
) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-msg`;
  const [innerValue, setInnerValue] = useState(String(defaultValue ?? ''));
  const [revealPassword, setRevealPassword] = useState(false);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? String(value ?? '') : innerValue;
  const effectiveStatus: InputStatus = error ? 'error' : (status ?? 'default');
  const showClear = clearable && !disabled && currentValue.length > 0;
  const isPassword = type === 'password' || passwordToggle;
  const resolvedType = isPassword ? (revealPassword ? 'text' : 'password') : type;

  const coreBox = (
    <div
      className={cn(
        'flex w-full min-w-0 items-center border bg-surface shadow-tk-inset transition-all duration-150 dark:bg-canvas/70',
        INPUT_BOX_SIZES[resolvedSize],
        STATUS_RING[effectiveStatus],
        addonBefore && 'rounded-l-none border-l-0',
        addonAfter && 'rounded-r-none border-r-0',
        disabled && 'cursor-not-allowed bg-muted/65 opacity-60',
        className,
      )}
    >
      {leadingIcon && (
        <span className="inline-flex shrink-0 items-center justify-center text-fg-muted">
          {leadingIcon}
        </span>
      )}
      <input
        ref={ref}
        id={inputId}
        type={resolvedType}
        disabled={disabled}
        maxLength={maxLength}
        value={isControlled ? value : innerValue}
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? messageId : undefined}
        onChange={(e) => {
          if (!isControlled) setInnerValue(e.target.value);
          onChange?.(e);
        }}
        className="h-full min-w-0 flex-1 border-0 bg-transparent text-fg outline-none placeholder:text-fg-dim disabled:cursor-not-allowed"
        {...props}
      />
      {showCount && (
        <span
          className={cn(
            'shrink-0 font-mono text-[11px] tabular-nums',
            maxLength && currentValue.length >= maxLength
              ? 'text-red-500'
              : 'text-fg-dim',
          )}
        >
          {currentValue.length}
          {maxLength ? `/${maxLength}` : ''}
        </span>
      )}
      {showClear && (
        <button
          type="button"
          aria-label="清空输入"
          onClick={() => {
            if (!isControlled) setInnerValue('');
            onClear?.();
          }}
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
        >
          <X size={12} />
        </button>
      )}
      {isPassword && (
        <button
          type="button"
          disabled={disabled}
          aria-label={revealPassword ? '隐藏密码' : '显示密码'}
          aria-pressed={revealPassword}
          onClick={() => setRevealPassword((r) => !r)}
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
        >
          {revealPassword ? <EyeOff size={13} /> : <Eye size={13} />}
        </button>
      )}
      {trailingIcon && (
        <span className="inline-flex shrink-0 items-center justify-center text-fg-muted">
          {trailingIcon}
        </span>
      )}
    </div>
  );

  const hasAddons = Boolean(addonBefore || addonAfter);
  const addonHeight =
    resolvedSize === 'sm'
      ? 'h-8 text-xs px-2.5'
      : resolvedSize === 'lg'
        ? 'h-[42px] text-sm px-3.5'
        : 'h-9 text-[13px] px-3';
  const addonRadiusL =
    resolvedSize === 'sm' ? 'rounded-l-lg' : resolvedSize === 'lg' ? 'rounded-l-[11px]' : 'rounded-l-[9px]';
  const addonRadiusR =
    resolvedSize === 'sm' ? 'rounded-r-lg' : resolvedSize === 'lg' ? 'rounded-r-[11px]' : 'rounded-r-[9px]';

  return (
    <FormField
      label={label}
      htmlFor={inputId}
      required={required}
      hint={hint}
      error={error}
      messageId={messageId}
      className={wrapperClassName}
    >
      {hasAddons ? (
        <div className="flex w-full min-w-0 items-stretch">
          {addonBefore && (
            <span
              className={cn(
                'inline-flex shrink-0 items-center border border-line-strong bg-subtle font-medium text-fg-muted',
                addonRadiusL,
                addonHeight,
              )}
            >
              {addonBefore}
            </span>
          )}
          {coreBox}
          {addonAfter && (
            <span
              className={cn(
                'inline-flex shrink-0 items-center border border-line-strong bg-subtle font-medium text-fg-muted',
                addonRadiusR,
                addonHeight,
              )}
            >
              {addonAfter}
            </span>
          )}
        </div>
      ) : (
        coreBox
      )}
    </FormField>
  );
});

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: ReactNode;
  required?: boolean;
  size?: Size;
  hint?: ReactNode;
  error?: ReactNode;
  autoSize?: boolean | { minRows?: number; maxRows?: number };
  showCount?: boolean;
  clearable?: boolean;
  onClear?: () => void;
  wrapperClassName?: string;
}

const TEXTAREA_SIZES: Record<Size, string> = {
  sm: 'px-2.5 py-2 text-xs rounded-lg',
  md: 'px-3 py-2.5 text-[13px] rounded-[9px]',
  lg: 'px-3.5 py-3 text-sm rounded-[11px]',
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    id,
    label,
    required,
    size,
    hint,
    error,
    disabled,
    autoSize = false,
    showCount = false,
    clearable = false,
    onClear,
    value,
    defaultValue,
    maxLength,
    onChange,
    rows = 3,
    style,
    className,
    wrapperClassName,
    ...props
  },
  ref,
) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const generatedId = useId();
  const areaId = id ?? generatedId;
  const messageId = `${areaId}-msg`;
  const innerRef = useRef<HTMLTextAreaElement | null>(null);
  const [innerVal, setInnerVal] = useState(String(defaultValue ?? ''));
  const isControlled = value !== undefined;
  const currentValue = isControlled ? String(value ?? '') : innerVal;
  const nativeFieldSizing = Boolean(autoSize) && supportsFieldSizing();
  const minRows = typeof autoSize === 'object' ? autoSize.minRows : undefined;
  const maxRows = typeof autoSize === 'object' ? autoSize.maxRows : undefined;

  useEffect(() => {
    if (!autoSize || !innerRef.current || nativeFieldSizing) return;
    const el = innerRef.current;
    el.style.height = 'auto';
    const lineHeight = 20;
    const maxH = maxRows ? maxRows * lineHeight + 22 : Infinity;
    el.style.height = `${Math.min(el.scrollHeight, maxH)}px`;
  }, [autoSize, maxRows, nativeFieldSizing, currentValue]);

  const setRefs = (el: HTMLTextAreaElement | null) => {
    innerRef.current = el;
    if (typeof ref === 'function') ref(el);
    else if (ref) ref.current = el;
  };

  const autoSizeStyle = nativeFieldSizing
    ? {
        minBlockSize: minRows ? `calc(${minRows}lh + 18px)` : undefined,
        maxBlockSize: maxRows ? `calc(${maxRows}lh + 18px)` : undefined,
      }
    : undefined;

  return (
    <FormField
      label={label}
      htmlFor={areaId}
      required={required}
      hint={hint}
      error={error}
      messageId={messageId}
      className={wrapperClassName}
    >
      <div className="relative w-full">
        <textarea
          ref={setRefs}
          id={areaId}
          rows={minRows ?? rows}
          disabled={disabled}
          maxLength={maxLength}
          value={isControlled ? value : innerVal}
          aria-invalid={Boolean(error)}
          aria-describedby={error || hint ? messageId : undefined}
          onChange={(e) => {
            if (!isControlled) setInnerVal(e.target.value);
            onChange?.(e);
          }}
          style={{ ...autoSizeStyle, ...style }}
          className={cn(
            'tk-scrollbar w-full resize-y border bg-surface text-fg shadow-tk-inset outline-none transition-all duration-150 placeholder:text-fg-dim dark:bg-canvas/70',
            !(autoSize && minRows) && 'min-h-[82px]',
            autoSize && 'tk-field-autosize',
            TEXTAREA_SIZES[resolvedSize],
            error
              ? 'border-red-400 focus:border-red-500 focus:ring-[3px] focus:ring-red-500/18'
              : 'border-line-strong focus:border-brand focus:ring-[3px] focus:ring-brand/15',
            showCount && 'pb-7',
            disabled && 'cursor-not-allowed bg-muted/65 opacity-60',
            className,
          )}
          {...props}
        />
        {clearable && !disabled && currentValue.length > 0 && (
          <button
            type="button"
            aria-label="清空内容"
            onClick={() => {
              if (!isControlled) setInnerVal('');
              onClear?.();
            }}
            className="absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center rounded-md bg-subtle text-fg-muted hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
          >
            <X size={12} />
          </button>
        )}
        {showCount && (
          <span
            className={cn(
              'pointer-events-none absolute bottom-2 right-2.5 font-mono text-[11px] tabular-nums',
              maxLength && currentValue.length >= maxLength ? 'text-red-500' : 'text-fg-dim',
            )}
          >
            {currentValue.length}
            {maxLength ? `/${maxLength}` : ''}
          </span>
        )}
      </div>
    </FormField>
  );
});

export interface NumberInputProps {
  label?: ReactNode;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  precision?: number;
  size?: Size;
  disabled?: boolean;
  hint?: ReactNode;
  error?: ReactNode;
  prefix?: ReactNode;
  suffix?: ReactNode;
  onChange?: (value: number) => void;
  className?: string;
}

const NUMBER_SIZES: Record<Size, { box: string; btn: string; input: string }> = {
  sm: { box: 'h-8 rounded-lg text-xs', btn: 'w-7', input: 'text-xs' },
  md: { box: 'h-9 rounded-[9px] text-[13px]', btn: 'w-8', input: 'text-[13px]' },
  lg: { box: 'h-[42px] rounded-[11px] text-sm', btn: 'w-9', input: 'text-sm' },
};

export function NumberInput({
  label,
  value,
  defaultValue = 0,
  min = -Infinity,
  max = Infinity,
  step = 1,
  precision,
  size,
  disabled = false,
  hint,
  error,
  prefix,
  suffix,
  onChange,
  className,
}: NumberInputProps) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const id = useId();
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;

  const commit = (next: number) => {
    const clamped = Math.min(max, Math.max(min, next));
    const formatted = precision !== undefined ? Number(clamped.toFixed(precision)) : clamped;
    if (value === undefined) setInner(formatted);
    onChange?.(formatted);
  };

  const sz = NUMBER_SIZES[resolvedSize];

  return (
    <FormField label={label} htmlFor={id} hint={hint} error={error} className={className}>
      <div
        className={cn(
          'inline-flex w-full items-center overflow-hidden border bg-surface shadow-tk-inset transition-all duration-150 dark:bg-canvas/70',
          sz.box,
          error
            ? 'border-red-400 focus-within:border-red-500 focus-within:ring-[3px] focus-within:ring-red-500/18'
            : 'border-line-strong focus-within:border-brand focus-within:ring-[3px] focus-within:ring-brand/15',
          disabled && 'opacity-60',
        )}
      >
        <button
          type="button"
          disabled={disabled || current <= min}
          onClick={() => commit(current - step)}
          aria-label="减少"
          className={cn(
            'inline-flex h-full shrink-0 items-center justify-center border-r border-line text-fg-muted transition hover:bg-subtle hover:text-fg disabled:opacity-40',
            sz.btn,
          )}
        >
          <Minus size={13} />
        </button>
        <div className="flex min-w-0 flex-1 items-center justify-center gap-1 px-2">
          {prefix && <span className="shrink-0 text-xs font-medium text-fg-muted">{prefix}</span>}
          <input
            id={id}
            type="number"
            disabled={disabled}
            value={precision !== undefined ? current.toFixed(precision) : current}
            min={Number.isFinite(min) ? min : undefined}
            max={Number.isFinite(max) ? max : undefined}
            step={step}
            onKeyDown={(e) => {
              if (e.key === 'ArrowUp') {
                e.preventDefault();
                commit(current + step);
              } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                commit(current - step);
              }
            }}
            onChange={(e) => {
              const parsed = Number(e.target.value);
              if (!Number.isNaN(parsed)) commit(parsed);
            }}
            className={cn(
              'w-full min-w-0 border-0 bg-transparent text-center font-mono font-semibold tabular-nums text-fg outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none',
              sz.input,
            )}
          />
          {suffix && <span className="shrink-0 text-xs text-fg-muted">{suffix}</span>}
        </div>
        <button
          type="button"
          disabled={disabled || current >= max}
          onClick={() => commit(current + step)}
          aria-label="增加"
          className={cn(
            'inline-flex h-full shrink-0 items-center justify-center border-l border-line text-fg-muted transition hover:bg-subtle hover:text-fg disabled:opacity-40',
            sz.btn,
          )}
        >
          <Plus size={13} />
        </button>
      </div>
    </FormField>
  );
}
