import {
  useEffect,
  useId,
  useRef,
  useState,
  type ClipboardEvent,
  type ReactNode,
} from 'react';
import { Check, Pipette, Star, X } from 'lucide-react';
import { cn } from '../lib/cn';
import type { Size } from '../lib/types';
import { isImeComposing, isLightHexColor } from '../lib/webPlatform';
import { FloatingSurface } from './FloatingSurface';
import { FormField } from './FormField';
import { useTokenyTheme } from './ThemeProvider';

/* ---------- ColorPicker (绘界/墨格核心颜色选择器) ---------- */
const DEFAULT_SWATCHES = [
  '#4F46E5', '#7C3AED', '#2563EB', '#0EA5E9', '#0D9488', '#10B981',
  '#84CC16', '#EAB308', '#F59E0B', '#F97316', '#EF4444', '#E11D48',
  '#EC4899', '#0F172A', '#475569', '#94A3B8', '#CBD5E1', '#FFFFFF',
];

export interface ColorPickerProps {
  label?: ReactNode;
  value?: string;
  defaultValue?: string;
  onChange?: (hex: string) => void;
  swatches?: string[];
  showInput?: boolean;
  size?: Size;
  disabled?: boolean;
  hint?: ReactNode;
  error?: ReactNode;
  className?: string;
}

const COLOR_TRIGGER_SIZES: Record<Size, string> = {
  sm: 'h-8 px-2.5 text-xs rounded-lg',
  md: 'h-9 px-3 text-[13px] rounded-[9px]',
  lg: 'h-[42px] px-3.5 text-sm rounded-[11px]',
};

export function ColorPicker({
  label,
  value,
  defaultValue = '#4F46E5',
  onChange,
  swatches = DEFAULT_SWATCHES,
  showInput = true,
  size,
  disabled = false,
  hint,
  error,
  className,
}: ColorPickerProps) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const id = useId();
  const [inner, setInner] = useState(defaultValue);
  const current = (value ?? inner).toUpperCase();
  const [draft, setDraft] = useState(current);
  const [open, setOpen] = useState(false);

  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setDraft(current);
  }, [current]);

  const commit = (hex: string) => {
    const normalized = hex.startsWith('#') ? hex.toUpperCase() : `#${hex.toUpperCase()}`;
    if (!/^#[0-9A-F]{6}$/.test(normalized)) {
      setDraft(current);
      return;
    }
    if (value === undefined) setInner(normalized);
    setDraft(normalized);
    onChange?.(normalized);
  };

  return (
    <FormField label={label} htmlFor={id} hint={hint} error={error} className={className}>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'inline-flex w-full min-w-[144px] items-center justify-between gap-2.5 border bg-surface shadow-tk-inset transition-all',
          COLOR_TRIGGER_SIZES[resolvedSize],
          open
            ? 'border-brand ring-[3px] ring-brand/15'
            : error
              ? 'border-red-400'
              : 'border-line-strong hover:border-fg-dim',
          disabled && 'cursor-not-allowed opacity-55',
        )}
      >
        <span className="flex items-center gap-2">
          <span
            className="tk-color-swatch h-4 w-4 shrink-0 rounded-[5px] border border-black/15 shadow-inner dark:border-white/20"
            style={{ backgroundColor: current }}
          />
          <span className="font-mono font-semibold tabular-nums text-fg">{current}</span>
        </span>
        <Pipette size={13} className="text-fg-muted" />
      </button>

      <FloatingSurface
        open={open}
        onClose={() => setOpen(false)}
        triggerRef={triggerRef}
        popoverMode="auto"
        minWidth={248}
        estimatedHeight={240}
      >
        {({ placement }) => (
          <div
            className={cn(
              'w-[264px] rounded-2xl border border-line bg-elevated p-3.5 text-fg shadow-tk-md dark:shadow-tk-dark-md',
              placement === 'top' ? 'origin-bottom animate-tk-menu-in-up' : 'origin-top animate-tk-menu-in',
            )}
          >
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-fg-dim">
                精选色板
              </span>
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-line bg-subtle px-2 py-0.5 text-[11px] font-semibold text-fg-secondary hover:border-brand/50 hover:text-brand">
                <span>自定义取色</span>
                <input
                  type="color"
                  value={current}
                  onChange={(e) => commit(e.target.value)}
                  className="h-3.5 w-3.5 cursor-pointer border-0 bg-transparent p-0"
                />
              </label>
            </div>

            <div className="grid grid-cols-6 gap-2">
              {swatches.map((hex) => {
                const up = hex.toUpperCase();
                const selected = up === current;
                return (
                  <button
                    key={up}
                    type="button"
                    aria-label={`选择颜色 ${up}`}
                    aria-pressed={selected}
                    onClick={() => commit(up)}
                    style={{ backgroundColor: up }}
                    className={cn(
                      'tk-color-swatch relative inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/15 transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:border-white/15',
                      selected && 'ring-2 ring-brand ring-offset-2 ring-offset-elevated',
                    )}
                  >
                    {selected && (
                      <Check
                        size={13}
                        strokeWidth={3}
                        className={isLightHexColor(up) ? 'text-slate-900' : 'text-white'}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {showInput && (
              <div className="mt-3 flex items-center gap-2 border-t border-line pt-3">
                <span
                  className="tk-color-swatch h-7 w-7 shrink-0 rounded-lg border border-black/15 dark:border-white/15"
                  style={{ backgroundColor: current }}
                />
                <input
                  aria-label="十六进制色值"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onBlur={() => commit(draft)}
                  onKeyDown={(e) => {
                    if (!isImeComposing(e) && e.key === 'Enter') commit(draft);
                  }}
                  placeholder="#4F46E5"
                  className="h-7 min-w-0 flex-1 rounded-lg border border-line-strong bg-surface px-2 font-mono text-xs font-semibold uppercase text-fg outline-none focus:border-brand"
                />
              </div>
            )}
          </div>
        )}
      </FloatingSurface>
    </FormField>
  );
}

/* ---------- TagInput (标签胶囊录入框) ---------- */
export interface TagInputProps {
  label?: ReactNode;
  value?: string[];
  defaultValue?: string[];
  onChange?: (tags: string[]) => void;
  placeholder?: string;
  maxTags?: number;
  allowDuplicates?: boolean;
  disabled?: boolean;
  size?: Size;
  hint?: ReactNode;
  error?: ReactNode;
  className?: string;
}

export function TagInput({
  label,
  value,
  defaultValue = [],
  onChange,
  placeholder = '输入标签后按回车添加...',
  maxTags,
  allowDuplicates = false,
  disabled = false,
  size,
  hint,
  error,
  className,
}: TagInputProps) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const id = useId();
  const [inner, setInner] = useState<string[]>(defaultValue);
  const [draft, setDraft] = useState('');
  const tags = value ?? inner;

  const commit = (next: string[]) => {
    if (value === undefined) setInner(next);
    onChange?.(next);
  };

  const addTag = (raw: string) => {
    const clean = raw.trim();
    if (!clean) return;
    if (!allowDuplicates && tags.includes(clean)) {
      setDraft('');
      return;
    }
    if (maxTags && tags.length >= maxTags) return;
    commit([...tags, clean]);
    setDraft('');
  };

  const removeTag = (index: number) => {
    commit(tags.filter((_, i) => i !== index));
  };

  return (
    <FormField label={label} htmlFor={id} hint={hint} error={error} className={className}>
      <div
        className={cn(
          'flex w-full flex-wrap items-center gap-1.5 border bg-surface shadow-tk-inset transition-all',
          resolvedSize === 'sm'
            ? 'min-h-8 rounded-lg px-2 py-1'
            : resolvedSize === 'lg'
              ? 'min-h-[42px] rounded-[11px] px-3 py-2'
              : 'min-h-9 rounded-[9px] px-2.5 py-1.5',
          error
            ? 'border-red-400 focus-within:border-red-500 focus-within:ring-[3px] focus-within:ring-red-500/18'
            : 'border-line-strong focus-within:border-brand focus-within:ring-[3px] focus-within:ring-brand/15',
          disabled && 'cursor-not-allowed bg-muted/65 opacity-60',
        )}
      >
        {tags.map((tag, idx) => (
          <span
            key={`${tag}-${idx}`}
            className="inline-flex items-center gap-1 rounded-md border border-brand-border/80 bg-brand-soft/80 px-2 py-0.5 text-xs font-semibold text-brand-text dark:border-brand/35 dark:bg-brand/20"
          >
            <span>{tag}</span>
            {!disabled && (
              <button
                type="button"
                aria-label={`移除 ${tag}`}
                onClick={() => removeTag(idx)}
                className="inline-flex h-4 w-4 items-center justify-center rounded hover:bg-brand/20 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand"
              >
                <X size={10} />
              </button>
            )}
          </span>
        ))}
        <input
          id={id}
          disabled={disabled || (maxTags !== undefined && tags.length >= maxTags)}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (isImeComposing(e)) return;
            if (e.key === 'Enter' || e.key === ',') {
              e.preventDefault();
              addTag(draft);
            } else if (e.key === 'Backspace' && !draft && tags.length > 0) {
              removeTag(tags.length - 1);
            }
          }}
          onBlur={() => draft.trim() && addTag(draft)}
          placeholder={tags.length === 0 ? placeholder : ''}
          className={cn(
            'min-w-[110px] flex-1 border-0 bg-transparent text-fg outline-none placeholder:text-fg-dim',
            resolvedSize === 'sm' ? 'text-xs' : resolvedSize === 'lg' ? 'text-sm' : 'text-[13px]',
          )}
        />
      </div>
    </FormField>
  );
}

/* ---------- Rate (星级评分，支持半星与悬停文案) ---------- */
export interface RateProps {
  value?: number;
  defaultValue?: number;
  count?: number;
  allowHalf?: boolean;
  readonly?: boolean;
  size?: Size;
  tooltips?: string[];
  onChange?: (value: number) => void;
  className?: string;
}

export function Rate({
  value,
  defaultValue = 0,
  count = 5,
  allowHalf = false,
  readonly = false,
  size,
  tooltips,
  onChange,
  className,
}: RateProps) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const [inner, setInner] = useState(defaultValue);
  const [hovered, setHovered] = useState<number | null>(null);
  const current = value ?? inner;
  const display = hovered ?? current;
  const iconSize = resolvedSize === 'sm' ? 16 : resolvedSize === 'lg' ? 24 : 20;

  const commit = (v: number) => {
    if (readonly) return;
    if (value === undefined) setInner(v);
    onChange?.(v);
  };

  const tooltipText =
    tooltips && display > 0 ? tooltips[Math.min(tooltips.length - 1, Math.ceil(display) - 1)] : undefined;

  return (
    <div className={cn('inline-flex items-center gap-2', className)}>
      <div
        role="radiogroup"
        aria-label="评分"
        onMouseLeave={() => setHovered(null)}
        className="inline-flex items-center gap-1"
      >
        {Array.from({ length: count }, (_, idx) => {
          const fullVal = idx + 1;
          const halfVal = idx + 0.5;
          const isFull = display >= fullVal;
          const isHalf = !isFull && allowHalf && display >= halfVal;

          return (
            <span key={idx} className="relative inline-flex">
              {allowHalf && !readonly && (
                <button
                  type="button"
                  aria-label={`${halfVal} 星`}
                  onMouseEnter={() => setHovered(halfVal)}
                  onClick={() => commit(halfVal)}
                  className="absolute inset-y-0 left-0 z-10 w-1/2 cursor-pointer"
                />
              )}
              <button
                type="button"
                disabled={readonly}
                aria-label={`${fullVal} 星`}
                onMouseEnter={() => !readonly && setHovered(fullVal)}
                onClick={() => commit(fullVal)}
                className={cn(
                  'relative inline-flex items-center justify-center transition-transform',
                  !readonly && 'cursor-pointer hover:scale-110',
                )}
              >
                <Star
                  size={iconSize}
                  className={cn(
                    'transition-colors',
                    isFull
                      ? 'fill-amber-400 text-amber-400'
                      : 'fill-transparent text-line-strong dark:text-slate-600',
                  )}
                />
                {isHalf && (
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-1/2 overflow-hidden">
                    <Star size={iconSize} className="fill-amber-400 text-amber-400" />
                  </span>
                )}
              </button>
            </span>
          );
        })}
      </div>
      {tooltipText && (
        <span className="text-xs font-semibold text-fg-muted">{tooltipText}</span>
      )}
    </div>
  );
}

/* ---------- OtpInput (验证码 / 密钥分段输入框) ---------- */
export interface OtpInputProps {
  length?: number;
  value?: string;
  defaultValue?: string;
  onChange?: (code: string) => void;
  onComplete?: (code: string) => void;
  masked?: boolean;
  error?: boolean;
  disabled?: boolean;
  size?: Size;
  className?: string;
}

export function OtpInput({
  length = 6,
  value,
  defaultValue = '',
  onChange,
  onComplete,
  masked = false,
  error = false,
  disabled = false,
  size,
  className,
}: OtpInputProps) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const [inner, setInner] = useState(defaultValue.slice(0, length));
  const [focused, setFocused] = useState(false);
  const [caretIndex, setCaretIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const current = (value ?? inner).slice(0, length);
  const onChangeRef = useRef(onChange);
  const onCompleteRef = useRef(onComplete);
  onChangeRef.current = onChange;
  onCompleteRef.current = onComplete;

  const commit = (next: string) => {
    const clean = next.replace(/[^a-zA-Z0-9]/g, '').slice(0, length);
    if (value === undefined) setInner(clean);
    onChangeRef.current?.(clean);
    if (clean.length === length) onCompleteRef.current?.(clean);
  };

  // Optional progressive WebOTP support when available in Chromium/mobile WebViews
  useEffect(() => {
    if (
      disabled ||
      typeof window === 'undefined' ||
      !('OTPCredential' in window) ||
      !navigator.credentials?.get
    ) {
      return;
    }
    const ac = new AbortController();
    const requestOptions = {
      otp: { transport: ['sms'] },
      signal: ac.signal,
    } as CredentialRequestOptions;
    navigator.credentials
      .get(requestOptions)
      .then((cred) => {
        const otp = cred as (Credential & { code?: string }) | null;
        if (otp?.code) commit(otp.code);
      })
      .catch(() => {
        /* ignore AbortError or unsupported platform rejection */
      });
    return () => ac.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [disabled, length]);

  const syncCaret = () => {
    const pos = inputRef.current?.selectionStart ?? current.length;
    setCaretIndex(Math.min(Math.max(0, pos), length - 1));
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/[^a-zA-Z0-9]/g, '').slice(0, length);
    if (!pasted) return;
    commit(pasted);
    setCaretIndex(Math.min(length - 1, pasted.length));
  };

  const activeIdx = focused ? Math.min(caretIndex, Math.min(current.length, length - 1)) : -1;

  return (
    <div
      className={cn(
        'relative inline-flex items-center gap-2',
        error && 'animate-tk-shake',
        className,
      )}
    >
      {/* Single native input for reliable SMS OTP autofill, paste, and screen-reader semantics */}
      <input
        ref={inputRef}
        type={masked ? 'password' : 'text'}
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="[0-9a-zA-Z]*"
        maxLength={length}
        disabled={disabled}
        value={current}
        aria-label={`请输入 ${length} 位验证码`}
        aria-invalid={error || undefined}
        onFocus={() => {
          setFocused(true);
          syncCaret();
        }}
        onBlur={() => setFocused(false)}
        onSelect={syncCaret}
        onKeyUp={syncCaret}
        onChange={(e) => {
          commit(e.target.value);
          setCaretIndex(Math.min(length - 1, e.target.value.replace(/[^a-zA-Z0-9]/g, '').length));
        }}
        onPaste={handlePaste}
        className="absolute inset-0 z-10 h-full w-full cursor-text opacity-0 disabled:cursor-not-allowed"
      />
      {Array.from({ length }, (_, idx) => {
        const char = current[idx] ?? '';
        const isActive = idx === activeIdx;
        return (
          <span
            key={idx}
            aria-hidden="true"
            className={cn(
              'inline-flex items-center justify-center border bg-surface font-mono font-bold tabular-nums text-fg shadow-tk-inset transition-all',
              resolvedSize === 'sm'
                ? 'h-9 w-8 rounded-lg text-sm'
                : resolvedSize === 'lg'
                  ? 'h-12 w-11 rounded-xl text-lg'
                  : 'h-11 w-10 rounded-[10px] text-base',
              error
                ? isActive
                  ? 'border-red-500 ring-[3px] ring-red-500/20'
                  : 'border-red-400'
                : isActive
                  ? 'border-brand ring-[3px] ring-brand/15'
                  : 'border-line-strong',
              disabled && 'opacity-55',
            )}
          >
            {char ? (
              masked ? '•' : char
            ) : isActive ? (
              <span className="h-4 w-[1.5px] animate-pulse bg-brand" />
            ) : null}
          </span>
        );
      })}
    </div>
  );
}
