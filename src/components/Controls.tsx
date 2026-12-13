import { useId, useRef, useState, type ReactNode } from 'react';
import { Check, LoaderCircle, Minus } from 'lucide-react';
import { cn } from '../lib/cn';
import type { Size } from '../lib/types';
import { handleRovingKeyDown } from '../lib/webPlatform';
import { useTokenyTheme } from './ThemeProvider';

export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: ReactNode;
  description?: ReactNode;
  checkedChildren?: ReactNode;
  uncheckedChildren?: ReactNode;
  loading?: boolean;
  size?: Size;
  disabled?: boolean;
  ariaLabel?: string;
  testId?: string;
  className?: string;
}

const SWITCH_SIZES: Record<Size, { track: string; thumb: string; translate: string }> = {
  sm: { track: 'h-5 min-w-[36px]', thumb: 'h-3.5 w-3.5', translate: 'translate-x-4' },
  md: { track: 'h-6 min-w-[44px]', thumb: 'h-[18px] w-[18px]', translate: 'translate-x-5' },
  lg: { track: 'h-7 min-w-[52px]', thumb: 'h-[22px] w-[22px]', translate: 'translate-x-6' },
};

export function Switch({
  checked,
  defaultChecked = false,
  onChange,
  label,
  description,
  checkedChildren,
  uncheckedChildren,
  loading = false,
  size,
  disabled = false,
  ariaLabel,
  testId,
  className,
}: SwitchProps) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const id = useId();
  const [inner, setInner] = useState(defaultChecked);
  const active = checked ?? inner;
  const sz = SWITCH_SIZES[resolvedSize];
  const isDisabled = disabled || loading;

  const toggle = () => {
    if (isDisabled) return;
    const next = !active;
    if (checked === undefined) setInner(next);
    onChange?.(next);
  };

  const hasInnerText = Boolean(checkedChildren || uncheckedChildren);

  return (
    <div className={cn('inline-flex items-start gap-2.5', isDisabled && 'opacity-55', className)}>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={active}
        aria-label={ariaLabel}
        data-testid={testId}
        disabled={isDisabled}
        onClick={toggle}
        className={cn(
          'relative inline-flex shrink-0 items-center rounded-full p-[3px] transition-all duration-200 ease-out',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
          isDisabled ? 'cursor-not-allowed' : 'cursor-pointer',
          active
            ? 'bg-brand'
            : 'bg-line-strong dark:bg-muted',
          sz.track,
          hasInnerText && (resolvedSize === 'sm' ? 'min-w-[48px]' : resolvedSize === 'lg' ? 'min-w-[66px]' : 'min-w-[56px]'),
        )}
      >
        {hasInnerText && (
          <span
            className={cn(
              'pointer-events-none select-none px-1.5 text-[10px] font-bold tracking-tight transition-all',
              active ? 'mr-auto pl-1.5 pr-5 text-white' : 'ml-auto pl-5 pr-1.5 text-fg-secondary',
            )}
          >
            {active ? checkedChildren : uncheckedChildren}
          </span>
        )}
        <span
          className={cn(
            'pointer-events-none inline-flex items-center justify-center rounded-full bg-white shadow-sm transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
            hasInnerText && 'absolute left-[3px]',
            sz.thumb,
            active
              ? hasInnerText
                ? resolvedSize === 'sm'
                  ? 'translate-x-[28px]'
                  : resolvedSize === 'lg'
                    ? 'translate-x-[38px]'
                    : 'translate-x-[32px]'
                : sz.translate
              : 'translate-x-0',
          )}
        >
          {loading && (
            <LoaderCircle
              size={resolvedSize === 'sm' ? 9 : resolvedSize === 'lg' ? 13 : 11}
              className="animate-spin text-brand"
            />
          )}
        </span>
      </button>
      {(label || description) && (
        <label
          htmlFor={id}
          className={cn('select-none', isDisabled ? 'cursor-not-allowed' : 'cursor-pointer')}
        >
          {label && <span className="block text-[13px] font-medium leading-tight text-fg">{label}</span>}
          {description && <span className="mt-0.5 block text-xs text-fg-muted">{description}</span>}
        </label>
      )}
    </div>
  );
}

export interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  label?: ReactNode;
  description?: ReactNode;
  size?: Size;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
  testId?: string;
}

const CHECK_SIZES: Record<Size, { box: string; icon: number }> = {
  sm: { box: 'h-4 w-4 rounded-[4px]', icon: 11 },
  md: { box: 'h-[18px] w-[18px] rounded-[5px]', icon: 12 },
  lg: { box: 'h-5 w-5 rounded-[6px]', icon: 14 },
};

export function Checkbox({
  checked,
  defaultChecked = false,
  indeterminate = false,
  onChange,
  label,
  description,
  size,
  disabled = false,
  className,
  ariaLabel,
  testId,
}: CheckboxProps) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const id = useId();
  const [inner, setInner] = useState(defaultChecked);
  const isChecked = checked ?? inner;
  const filled = isChecked || indeterminate;
  const sz = CHECK_SIZES[resolvedSize];

  const handleToggle = () => {
    if (disabled) return;
    const next = !isChecked;
    if (checked === undefined) setInner(next);
    onChange?.(next);
  };

  return (
    <label
      htmlFor={id}
      className={cn(
        'inline-flex select-none items-start gap-2',
        disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
        className,
      )}
    >
      <span className="relative mt-[1px] inline-flex shrink-0 items-center justify-center">
        <input
          id={id}
          type="checkbox"
          aria-label={ariaLabel}
          data-testid={testId}
          checked={isChecked}

          disabled={disabled}
          onChange={handleToggle}
          ref={(el) => {
            if (el) el.indeterminate = indeterminate;
          }}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className={cn(
            'inline-flex shrink-0 items-center justify-center border transition-all duration-150',
            'peer-focus-visible:ring-2 peer-focus-visible:ring-brand/35',
            filled
              ? 'border-brand bg-brand text-brand-foreground'
              : 'border-line-strong bg-surface hover:border-brand/70',
            sz.box,
          )}
        >
          {indeterminate ? (
            <Minus size={sz.icon} strokeWidth={3} className="animate-tk-check-pop" />
          ) : isChecked ? (
            <Check size={sz.icon} strokeWidth={3} className="animate-tk-check-pop" />
          ) : null}
        </span>
      </span>
      {(label || description) && (
        <span>
          {label && <span className="block text-[13px] font-medium leading-tight text-fg">{label}</span>}
          {description && <span className="mt-0.5 block text-xs text-fg-muted">{description}</span>}
        </span>
      )}
    </label>
  );
}

export interface CheckboxGroupOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

export interface CheckboxGroupProps {
  options: CheckboxGroupOption[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (values: string[]) => void;
  orientation?: 'vertical' | 'horizontal';
  showSelectAll?: boolean;
  selectAllLabel?: ReactNode;
  size?: Size;
  className?: string;
}

export function CheckboxGroup({
  options,
  value,
  defaultValue = [],
  onChange,
  orientation = 'vertical',
  showSelectAll = false,
  selectAllLabel = '全选',
  size,
  className,
}: CheckboxGroupProps) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const [inner, setInner] = useState<string[]>(defaultValue);
  const selected = value ?? inner;
  const enabledValues = options.filter((o) => !o.disabled).map((o) => o.value);
  const allChecked = enabledValues.length > 0 && enabledValues.every((v) => selected.includes(v));
  const someChecked = enabledValues.some((v) => selected.includes(v)) && !allChecked;

  const commit = (next: string[]) => {
    if (value === undefined) setInner(next);
    onChange?.(next);
  };

  return (
    <div className={cn('space-y-2.5', className)}>
      {showSelectAll && (
        <div className="border-b border-line pb-2">
          <Checkbox
            size={resolvedSize}
            checked={allChecked}
            indeterminate={someChecked}
            label={<span className="font-semibold">{selectAllLabel}</span>}
            onChange={(checked) => commit(checked ? enabledValues : [])}
          />
        </div>
      )}
      <div
        role="group"
        className={cn(
          'flex gap-3',
          orientation === 'horizontal' ? 'flex-row flex-wrap items-center' : 'flex-col',
        )}
      >
        {options.map((opt) => (
          <Checkbox
            key={opt.value}
            size={size}
            checked={selected.includes(opt.value)}
            disabled={opt.disabled}
            label={opt.label}
            description={opt.description}
            onChange={(checked) => {
              const next = checked
                ? [...selected, opt.value]
                : selected.filter((v) => v !== opt.value);
              commit(next);
            }}
          />
        ))}
      </div>
    </div>
  );
}

export interface RadioOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps {
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  orientation?: 'vertical' | 'horizontal';
  variant?: 'default' | 'cards';
  size?: Size;
  className?: string;
}

export function RadioGroup({
  options,
  value,
  defaultValue,
  onChange,
  orientation = 'vertical',
  variant = 'default',
  size,
  className,
}: RadioGroupProps) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const groupRef = useRef<HTMLDivElement | null>(null);
  const [inner, setInner] = useState(defaultValue ?? options[0]?.value ?? '');
  const current = value ?? inner;
  const firstEnabledValue = options.find((o) => !o.disabled)?.value;
  const hasActiveEnabled = options.some((o) => o.value === current && !o.disabled);

  const pick = (v: string) => {
    if (value === undefined) setInner(v);
    onChange?.(v);
  };

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      onKeyDown={(e) => {
        if (!groupRef.current) return;
        handleRovingKeyDown(e, groupRef.current, 'button[role="radio"]:not(:disabled)', {
          orientation: 'both',
          onSelectFocused: (el) => {
            const nextVal = el.dataset.radioValue;
            if (nextVal !== undefined) pick(nextVal);
          },
        });
      }}
      className={cn(
        'flex gap-2.5',
        orientation === 'horizontal' ? 'flex-row flex-wrap' : 'flex-col',
        className,
      )}
    >
      {options.map((opt) => {
        const active = current === opt.value;
        const tabStop = !opt.disabled && (active || (!hasActiveEnabled && opt.value === firstEnabledValue));
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={tabStop ? 0 : -1}
            data-radio-value={opt.value}
            disabled={opt.disabled}
            onClick={() => pick(opt.value)}
            className={cn(
              'flex items-start gap-2.5 rounded-lg text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
              opt.disabled && 'cursor-not-allowed opacity-50',
              variant === 'cards' &&
                cn(
                  'rounded-xl border',
                  resolvedSize === 'sm' ? 'px-3 py-2' : resolvedSize === 'lg' ? 'px-4 py-3' : 'px-3.5 py-2.5',
                  active
                    ? 'border-brand bg-brand-soft/65 shadow-[0_0_0_1px_rgb(var(--tkui-brand)/0.25)] dark:bg-brand/15'
                    : 'border-line bg-surface hover:border-line-strong hover:bg-subtle',
                ),
            )}
          >
            <span
              className={cn(
                'mt-0.5 inline-flex shrink-0 items-center justify-center rounded-full border transition-all',
                resolvedSize === 'sm' ? 'h-4 w-4' : resolvedSize === 'lg' ? 'h-5 w-5' : 'h-[18px] w-[18px]',
                active ? 'border-brand bg-brand/10' : 'border-line-strong bg-surface',
              )}
            >
              <span
                className={cn(
                  'rounded-full bg-brand transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
                  resolvedSize === 'sm' ? 'h-1.5 w-1.5' : resolvedSize === 'lg' ? 'h-2.5 w-2.5' : 'h-2 w-2',
                  active ? 'scale-100' : 'scale-0',
                )}
              />
            </span>
            <span className="min-w-0">
              <span
                className={cn(
                  'block font-medium leading-tight text-fg',
                  resolvedSize === 'sm' ? 'text-xs' : resolvedSize === 'lg' ? 'text-sm' : 'text-[13px]',
                )}
              >
                {opt.label}
              </span>
              {opt.description && (
                <span className="mt-0.5 block text-xs text-fg-muted">{opt.description}</span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export interface SliderMark {
  value: number;
  label: ReactNode;
}

export interface SliderProps {
  label?: ReactNode;
  value?: number;
  defaultValue?: number;
  /** 区间模式 */
  range?: boolean;
  rangeValue?: [number, number];
  defaultRangeValue?: [number, number];
  onRangeChange?: (range: [number, number]) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  marks?: SliderMark[];
  disabled?: boolean;
  onChange?: (value: number) => void;
  className?: string;
}

export function Slider({
  label,
  value,
  defaultValue = 50,
  range = false,
  rangeValue,
  defaultRangeValue = [20, 75],
  onRangeChange,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  marks,
  disabled = false,
  onChange,
  className,
}: SliderProps) {
  const sliderId = useId();
  const [inner, setInner] = useState(defaultValue);
  const [innerRange, setInnerRange] = useState<[number, number]>(defaultRangeValue);
  const [focusedThumb, setFocusedThumb] = useState<'start' | 'end' | null>(null);

  const current = value ?? inner;
  const [startVal, endVal] = rangeValue ?? innerRange;

  const toPct = (v: number) => Math.min(100, Math.max(0, ((v - min) / (max - min || 1)) * 100));

  const pct = toPct(current);
  const startPct = toPct(startVal);
  const endPct = toPct(endVal);

  const updateRange = (next: [number, number]) => {
    const ordered: [number, number] = next[0] <= next[1] ? next : [next[1], next[0]];
    if (rangeValue === undefined) setInnerRange(ordered);
    onRangeChange?.(ordered);
  };

  const isFocusVisible = (el: HTMLInputElement) => {
    try {
      return el.matches(':focus-visible');
    } catch {
      return true;
    }
  };

  return (
    <div className={cn('w-full', disabled && 'opacity-55', className)}>
      {label !== undefined && (
        <div className="mb-2 flex items-center justify-between gap-2 text-xs">
          {range ? (
            <span id={sliderId} className="font-semibold text-fg-secondary">
              {label}
            </span>
          ) : (
            <label htmlFor={sliderId} className="font-semibold text-fg-secondary">
              {label}
            </label>
          )}
          <span className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-fg">
            {range ? `${startVal}${unit} – ${endVal}${unit}` : `${current}${unit}`}
          </span>
        </div>
      )}
      <div className="relative flex h-6 items-center">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-brand"
            style={
              range
                ? { marginLeft: `${startPct}%`, width: `${Math.max(0, endPct - startPct)}%` }
                : { width: `${pct}%` }
            }
          />
        </div>

        {range ? (
          <>
            <input
              type="range"
              min={min}
              max={max}
              step={step}
              disabled={disabled}
              value={startVal}
              aria-label="区间起点"
              aria-labelledby={label !== undefined ? sliderId : undefined}
              aria-valuetext={unit ? `${startVal}${unit}` : undefined}
              onFocus={(e) => setFocusedThumb(isFocusVisible(e.currentTarget) ? 'start' : null)}
              onBlur={() => setFocusedThumb((cur) => (cur === 'start' ? null : cur))}
              onChange={(e) => updateRange([Math.min(Number(e.target.value), endVal), endVal])}
              className="tk-range-dual pointer-events-none absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
            />
            <input
              type="range"
              min={min}
              max={max}
              step={step}
              disabled={disabled}
              value={endVal}
              aria-label="区间终点"
              aria-labelledby={label !== undefined ? sliderId : undefined}
              aria-valuetext={unit ? `${endVal}${unit}` : undefined}
              onFocus={(e) => setFocusedThumb(isFocusVisible(e.currentTarget) ? 'end' : null)}
              onBlur={() => setFocusedThumb((cur) => (cur === 'end' ? null : cur))}
              onChange={(e) => updateRange([startVal, Math.max(Number(e.target.value), startVal)])}
              className="tk-range-dual pointer-events-none absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
            />
            {[
              { p: startPct, key: 'start' as const },
              { p: endPct, key: 'end' as const },
            ].map(({ p, key }) => (
              <span
                key={key}
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute h-4 w-4 -translate-x-1/2 rounded-full border-2 border-brand bg-surface shadow-tk-sm transition-shadow',
                  focusedThumb === key && 'ring-4 ring-brand/25',
                )}
                style={{ left: `${p}%` }}
              />
            ))}
          </>
        ) : (
          <>
            <input
              id={sliderId}
              type="range"
              min={min}
              max={max}
              step={step}
              disabled={disabled}
              value={current}
              aria-valuetext={unit ? `${current}${unit}` : undefined}
              onChange={(e) => {
                const next = Number(e.target.value);
                if (value === undefined) setInner(next);
                onChange?.(next);
              }}
              className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 rounded-full border-2 border-brand bg-surface shadow-tk-sm transition-[transform,box-shadow] peer-focus-visible:scale-110 peer-focus-visible:ring-4 peer-focus-visible:ring-brand/25"
              style={{ left: `${pct}%` }}
            />
          </>
        )}
      </div>

      {marks && marks.length > 0 && (
        <div className="relative mt-1 h-4">
          {marks.map((m) => (
            <button
              key={m.value}
              type="button"
              disabled={disabled}
              onClick={() => {
                if (range) return;
                if (value === undefined) setInner(m.value);
                onChange?.(m.value);
              }}
              style={{ left: `${toPct(m.value)}%` }}
              className="absolute -translate-x-1/2 rounded px-1 text-[10.5px] font-medium tabular-nums text-fg-muted hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
            >
              {m.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
