import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Clock,
  X,
} from 'lucide-react';
import { cn } from '../lib/cn';
import type { Size, Tone } from '../lib/types';
import { readPortalTheme, useFloating } from '../lib/useFloating';
import { FormField } from './FormField';
import { useTokenyTheme } from './ThemeProvider';

export interface CalendarDateMeta {
  badge?: string;
  tone?: Tone;
  tooltip?: string;
}

export interface CalendarPreset {
  label: string;
  value: [string, string];
}

const pad2 = (n: number) => String(n).padStart(2, '0');

export function formatIsoDate(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function formatDisplayDate(iso: string | null | undefined): string {
  if (!iso) return '';
  return iso.replace(/-/g, '/');
}

export function parseFlexibleDate(raw: string): string | null {
  const cleaned = raw.trim().replace(/[./]/g, '-');
  const match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(cleaned);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1900 || year > 2200 || month < 1 || month > 12 || day < 1 || day > 31) return null;
  const d = new Date(year, month - 1, day);
  if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) return null;
  return `${year}-${pad2(month)}-${pad2(day)}`;
}

function isoToDate(iso?: string | null): Date {
  if (iso) {
    const parsed = parseFlexibleDate(iso);
    if (parsed) {
      const [y, m, d] = parsed.split('-').map(Number);
      return new Date(y, m - 1, d);
    }
  }
  return new Date();
}

const MONTH_NAMES = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];

const BADGE_TONE_CLASS: Record<Tone, string> = {
  neutral: 'text-fg-muted',
  brand: 'text-brand',
  success: 'text-emerald-600 dark:text-emerald-400',
  warning: 'text-amber-600 dark:text-amber-400',
  danger: 'text-red-500 dark:text-red-400',
  info: 'text-sky-600 dark:text-sky-400',
};

export interface CalendarProps {
  value?: string | null;
  rangeStart?: string | null;
  rangeEnd?: string | null;
  hoverDate?: string | null;
  onHoverDate?: (iso: string | null) => void;
  onSelect: (iso: string) => void;
  monthCursor?: Date;
  onMonthCursorChange?: (next: Date) => void;
  minDate?: string;
  maxDate?: string;
  disabledDate?: (iso: string) => boolean;
  dateMeta?: (iso: string) => CalendarDateMeta | undefined;
  weekStartsOn?: 0 | 1;
  className?: string;
}

/**
 * 精致日历核心：
 * - 点击头部年份切换到 12 年面板（带翻十年按钮）
 * - 点击头部月份切换到 12 月面板
 * - 独立支持范围首尾高亮 + 悬停预览 + 节假日/补班角标 dateMeta
 */
export function Calendar({
  value,
  rangeStart,
  rangeEnd,
  hoverDate,
  onHoverDate,
  onSelect,
  monthCursor,
  onMonthCursorChange,
  minDate,
  maxDate,
  disabledDate,
  dateMeta,
  weekStartsOn = 1,
  className,
}: CalendarProps) {
  const [innerCursor, setInnerCursor] = useState<Date>(() => isoToDate(value ?? rangeStart));
  const [view, setView] = useState<'days' | 'months' | 'years'>('days');
  const [internalHover, setInternalHover] = useState<string | null>(null);

  const cursor = monthCursor ?? innerCursor;
  const setCursor = (next: Date) => {
    if (!monthCursor) setInnerCursor(next);
    onMonthCursorChange?.(next);
  };

  useEffect(() => {
    const anchor = value ?? rangeStart;
    if (anchor && !monthCursor) {
      setInnerCursor(isoToDate(anchor));
    }
  }, [monthCursor, rangeStart, value]);

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const decadeStart = Math.floor(year / 10) * 10 - 1;
  const todayIso = useMemo(() => formatIsoDate(new Date()), []);
  const activeHover = hoverDate !== undefined ? hoverDate : internalHover;

  const [previewStart, previewEnd] = useMemo(() => {
    if (rangeStart && rangeEnd) {
      return rangeStart <= rangeEnd ? [rangeStart, rangeEnd] : [rangeEnd, rangeStart];
    }
    if (rangeStart && activeHover) {
      return rangeStart <= activeHover ? [rangeStart, activeHover] : [activeHover, rangeStart];
    }
    return [rangeStart ?? null, rangeEnd ?? null];
  }, [activeHover, rangeEnd, rangeStart]);

  const weekdays =
    weekStartsOn === 1
      ? ['一', '二', '三', '四', '五', '六', '日']
      : ['日', '一', '二', '三', '四', '五', '六'];

  const cells = useMemo(() => {
    const firstWeekday = new Date(year, month, 1).getDay();
    const offset = weekStartsOn === 1 ? (firstWeekday + 6) % 7 : firstWeekday;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();
    const total = Math.ceil((offset + daysInMonth) / 7) * 7;

    return Array.from({ length: total }, (_, idx) => {
      const dayNum = idx - offset + 1;
      if (dayNum <= 0) {
        const d = new Date(year, month - 1, prevMonthDays + dayNum);
        return { iso: formatIsoDate(d), day: d.getDate(), outside: true };
      }
      if (dayNum > daysInMonth) {
        const d = new Date(year, month + 1, dayNum - daysInMonth);
        return { iso: formatIsoDate(d), day: d.getDate(), outside: true };
      }
      const d = new Date(year, month, dayNum);
      return { iso: formatIsoDate(d), day: dayNum, outside: false };
    });
  }, [month, weekStartsOn, year]);

  const isDisabled = (iso: string) =>
    Boolean((minDate && iso < minDate) || (maxDate && iso > maxDate) || disabledDate?.(iso));

  return (
    <div className={cn('w-[280px] select-none', className)}>
      {/* Header */}
      <div className="mb-2.5 flex items-center justify-between gap-1">
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            aria-label={view === 'years' ? '前十年' : '上一年'}
            onClick={() => setCursor(new Date(year - (view === 'years' ? 10 : 1), month, 1))}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg"
          >
            <ChevronsLeft size={14} />
          </button>
          {view === 'days' && (
            <button
              type="button"
              aria-label="上个月"
              onClick={() => setCursor(new Date(year, month - 1, 1))}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg"
            >
              <ChevronLeft size={14} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setView((v) => (v === 'years' ? 'days' : 'years'))}
            className={cn(
              'rounded-md px-2 py-1 text-[13px] font-semibold transition hover:bg-muted',
              view === 'years' ? 'bg-brand-soft text-brand' : 'text-fg',
            )}
          >
            {view === 'years' ? `${decadeStart + 1} – ${decadeStart + 10}` : `${year}年`}
          </button>
          {view !== 'years' && (
            <button
              type="button"
              onClick={() => setView((v) => (v === 'months' ? 'days' : 'months'))}
              className={cn(
                'rounded-md px-2 py-1 text-[13px] font-semibold transition hover:bg-muted',
                view === 'months' ? 'bg-brand-soft text-brand' : 'text-fg',
              )}
            >
              {month + 1}月
            </button>
          )}
        </div>

        <div className="flex items-center gap-0.5">
          {view === 'days' && (
            <button
              type="button"
              aria-label="下个月"
              onClick={() => setCursor(new Date(year, month + 1, 1))}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg"
            >
              <ChevronRight size={14} />
            </button>
          )}
          <button
            type="button"
            aria-label={view === 'years' ? '后十年' : '下一年'}
            onClick={() => setCursor(new Date(year + (view === 'years' ? 10 : 1), month, 1))}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg"
          >
            <ChevronsRight size={14} />
          </button>
        </div>
      </div>

      {/* Years Panel */}
      {view === 'years' && (
        <div key={`years-${decadeStart}`} className="grid grid-cols-3 gap-1.5 py-1 animate-tk-panel-zoom">
          {Array.from({ length: 12 }, (_, idx) => {
            const y = decadeStart + idx;
            const outside = idx === 0 || idx === 11;
            const active = y === year;
            return (
              <button
                key={y}
                type="button"
                onClick={() => {
                  setCursor(new Date(y, month, 1));
                  setView('months');
                }}
                className={cn(
                  'h-9 rounded-lg text-xs font-semibold tabular-nums transition',
                  active
                    ? 'bg-brand text-brand-foreground shadow-tk-xs'
                    : outside
                      ? 'text-fg-dim hover:bg-muted hover:text-fg'
                      : 'text-fg-secondary hover:bg-muted hover:text-fg',
                )}
              >
                {y}年
              </button>
            );
          })}
        </div>
      )}

      {/* Months Panel */}
      {view === 'months' && (
        <div key={`months-${year}`} className="grid grid-cols-3 gap-1.5 py-1 animate-tk-panel-zoom">
          {MONTH_NAMES.map((label, mIdx) => {
            const active = mIdx === month;
            return (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setCursor(new Date(year, mIdx, 1));
                  setView('days');
                }}
                className={cn(
                  'h-9 rounded-lg text-xs font-semibold transition',
                  active
                    ? 'bg-brand text-brand-foreground shadow-tk-xs'
                    : 'text-fg-secondary hover:bg-muted hover:text-fg',
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
      )}

      {/* Days Grid */}
      {view === 'days' && (
        <>
          <div className="mb-1 grid grid-cols-7 text-center">
            {weekdays.map((wd) => (
              <span key={wd} className="py-1 text-[11px] font-semibold text-fg-dim">
                {wd}
              </span>
            ))}
          </div>
          <div
            key={`days-${year}-${month}`}
            role="grid"
            className="grid grid-cols-7 gap-y-0.5 animate-tk-panel-zoom"
            onMouseLeave={() => {
              setInternalHover(null);
              onHoverDate?.(null);
            }}
          >
            {cells.map(({ iso, day, outside }) => {
              const disabled = isDisabled(iso);
              const isSelected = value === iso;
              const isRangeStart = previewStart === iso;
              const isRangeEnd = previewEnd === iso;
              const isEndpoint = isSelected || isRangeStart || isRangeEnd;
              const inRange = Boolean(previewStart && previewEnd && iso > previewStart && iso < previewEnd);
              const isToday = iso === todayIso;
              const meta = dateMeta?.(iso);

              return (
                <button
                  key={iso}
                  type="button"
                  role="gridcell"
                  aria-label={iso}
                  aria-selected={isEndpoint}
                  disabled={disabled}
                  title={meta?.tooltip}
                  onMouseEnter={() => {
                    if (!disabled) {
                      setInternalHover(iso);
                      onHoverDate?.(iso);
                    }
                  }}
                  onClick={() => !disabled && onSelect(iso)}
                  className={cn(
                    'relative flex h-9 w-full flex-col items-center justify-center text-xs font-medium tabular-nums transition-all duration-150 active:scale-90',
                    inRange && 'bg-brand-soft/75 text-brand-hover dark:bg-brand/20 dark:text-indigo-200',
                    isRangeStart && previewEnd && previewStart !== previewEnd && 'rounded-l-lg',
                    isRangeEnd && previewStart && previewStart !== previewEnd && 'rounded-r-lg',
                    !inRange && !isRangeStart && !isRangeEnd && 'rounded-lg',
                    isEndpoint
                      ? 'bg-brand text-brand-foreground font-semibold shadow-tk-xs hover:bg-brand-hover rounded-lg z-10'
                      : outside
                        ? 'text-fg-dim/60 hover:bg-muted/70'
                        : 'text-fg-secondary hover:bg-muted hover:text-fg',
                    isToday && !isEndpoint && 'ring-1 ring-inset ring-brand/60 font-semibold text-brand',
                    disabled && 'pointer-events-none opacity-30 line-through',
                  )}
                >
                  <span className="leading-none">{day}</span>
                  {meta?.badge && (
                    <span
                      className={cn(
                        'mt-0.5 text-[9px] font-bold leading-none',
                        isEndpoint
                          ? 'text-brand-foreground/85'
                          : BADGE_TONE_CLASS[meta.tone ?? 'neutral'],
                      )}
                    >
                      {meta.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

const PICKER_BOX_SIZES: Record<Size, string> = {
  sm: 'h-8 px-2.5 text-xs gap-1.5 rounded-lg shadow-tk-inset',
  md: 'h-9 px-3 text-[13px] gap-2 rounded-[9px] shadow-tk-inset',
  lg: 'h-[42px] px-3.5 text-sm gap-2 rounded-[11px] shadow-tk-inset',
};

export interface DatePickerProps {
  label?: ReactNode;
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
  placeholder?: string;
  size?: Size;
  clearable?: boolean;
  disabled?: boolean;
  hint?: ReactNode;
  error?: ReactNode;
  minDate?: string;
  maxDate?: string;
  disabledDate?: (iso: string) => boolean;
  dateMeta?: (iso: string) => CalendarDateMeta | undefined;
  weekStartsOn?: 0 | 1;
  ariaLabel?: string;
  className?: string;
}

/**
 * 日期选择器：支持直接输入日期（如 2026-12-12 或 2026/12/12）+ Portal 精致日历浮层。
 */
export function DatePicker({
  label,
  value,
  defaultValue = null,
  onChange,
  placeholder = 'YYYY/MM/DD',
  size,
  clearable = true,
  disabled = false,
  hint,
  error,
  minDate,
  maxDate,
  disabledDate,
  dateMeta,
  weekStartsOn = 1,
  ariaLabel,
  className,
}: DatePickerProps) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const uid = useId();
  const inputId = `tk-date-${uid}`;

  const [inner, setInner] = useState<string | null>(defaultValue);
  const current = value === undefined ? inner : value;
  const [text, setText] = useState(() => formatDisplayDate(current));
  const [open, setOpen] = useState(false);

  const triggerRef = useRef<HTMLDivElement | null>(null);
  const floatingRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setText(formatDisplayDate(current));
  }, [current]);

  const pos = useFloating({
    open,
    triggerRef,
    floatingRef,
    onClose: () => setOpen(false),
    estimatedHeight: 350,
    minWidth: 304,
  });

  const commit = (next: string | null) => {
    if (value === undefined) setInner(next);
    onChange?.(next);
    setText(formatDisplayDate(next));
  };

  const commitText = () => {
    if (!text.trim()) {
      commit(null);
      return;
    }
    const parsed = parseFlexibleDate(text);
    if (parsed && !(minDate && parsed < minDate) && !(maxDate && parsed > maxDate) && !disabledDate?.(parsed)) {
      commit(parsed);
    } else {
      setText(formatDisplayDate(current));
    }
  };

  const portalTheme = open ? readPortalTheme(triggerRef.current) : { isDark: false, themeStyle: {} };

  return (
    <FormField label={label} htmlFor={inputId} hint={hint} error={error} className={className}>
      <div
        ref={triggerRef}
        className={cn(
          'flex w-full min-w-[132px] items-center border bg-surface text-fg transition-all duration-150',
          open
            ? 'border-brand ring-2 ring-brand/20'
            : error
              ? 'border-red-400 dark:border-red-500/70'
              : 'border-line-strong hover:border-fg-dim',
          disabled && 'cursor-not-allowed bg-subtle opacity-55',
          PICKER_BOX_SIZES[resolvedSize],
        )}
      >
        <CalendarDays size={15} className="shrink-0 text-fg-dim" aria-hidden="true" />
        <input
          id={inputId}
          type="text"
          aria-label={ariaLabel}
          disabled={disabled}
          value={text}
          placeholder={placeholder}

          onFocus={() => !disabled && setOpen(true)}
          onClick={() => !disabled && setOpen(true)}
          onChange={(event) => setText(event.target.value)}
          onBlur={commitText}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault();
              commitText();
              setOpen(false);
            }
          }}
          className="h-full w-full min-w-0 flex-1 bg-transparent font-medium tabular-nums text-inherit outline-none placeholder:font-normal placeholder:text-fg-dim"
        />
        {clearable && current && !disabled && (
          <button
            type="button"
            tabIndex={-1}
            aria-label="清除日期"
            onClick={(event) => {
              event.stopPropagation();
              commit(null);
            }}
            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-fg-dim transition hover:bg-muted hover:text-fg"
          >
            <X size={13} />
          </button>
        )}
        <button
          type="button"
          tabIndex={-1}
          aria-label="展开日历"
          disabled={disabled}
          onClick={() => !disabled && setOpen((o) => !o)}
          className="inline-flex shrink-0 items-center justify-center text-fg-muted"
        >
          <ChevronDown size={14} className={cn('transition-transform duration-200', open && 'rotate-180 text-brand')} />
        </button>
      </div>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={floatingRef}
            data-theme={portalTheme.isDark ? 'dark' : 'light'}
            style={{
              ...portalTheme.themeStyle,
              position: 'fixed',
              top: pos.top,
              left: pos.left,
              visibility: pos.ready ? 'visible' : 'hidden',
            }}
            className={cn(
              portalTheme.isDark && 'dark',
              'z-[9999] rounded-xl border border-line bg-elevated p-3 text-fg shadow-tk-md dark:shadow-tk-dark-md',
              pos.placement === 'top' ? 'origin-bottom animate-tk-menu-in-up' : 'origin-top animate-tk-menu-in',
            )}
          >
            <Calendar
              value={current}
              onSelect={(iso) => {
                commit(iso);
                setOpen(false);
              }}
              minDate={minDate}
              maxDate={maxDate}
              disabledDate={disabledDate}
              dateMeta={dateMeta}
              weekStartsOn={weekStartsOn}
            />
            <div className="mt-2.5 flex items-center justify-between border-t border-line pt-2.5">
              <button
                type="button"
                onClick={() => {
                  commit(formatIsoDate(new Date()));
                  setOpen(false);
                }}
                className="rounded-md px-2 py-1 text-xs font-semibold text-brand transition hover:bg-brand-soft dark:hover:bg-brand/15"
              >
                今天
              </button>
              {current && (
                <button
                  type="button"
                  onClick={() => {
                    commit(null);
                    setOpen(false);
                  }}
                  className="rounded-md px-2 py-1 text-xs font-medium text-fg-muted transition hover:bg-muted hover:text-fg"
                >
                  清除
                </button>
              )}
            </div>
          </div>,
          document.body,
        )}
    </FormField>
  );
}

export interface DateRangePickerProps {
  label?: ReactNode;
  value?: [string | null, string | null];
  defaultValue?: [string | null, string | null];
  onChange?: (range: [string | null, string | null]) => void;
  startPlaceholder?: string;
  endPlaceholder?: string;
  size?: Size;
  clearable?: boolean;
  disabled?: boolean;
  hint?: ReactNode;
  error?: ReactNode;
  minDate?: string;
  maxDate?: string;
  disabledDate?: (iso: string) => boolean;
  dateMeta?: (iso: string) => CalendarDateMeta | undefined;
  presets?: CalendarPreset[];
  weekStartsOn?: 0 | 1;
  className?: string;
}

function buildDefaultPresets(): CalendarPreset[] {
  const now = new Date();
  const today = formatIsoDate(now);
  const addDays = (delta: number) => {
    const d = new Date(now);
    d.setDate(d.getDate() + delta);
    return formatIsoDate(d);
  };
  const monthStart = `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-01`;
  const monthEnd = formatIsoDate(new Date(now.getFullYear(), now.getMonth() + 1, 0));
  return [
    { label: '今天', value: [today, today] },
    { label: '近 7 天', value: [addDays(-6), today] },
    { label: '近 30 天', value: [addDays(-29), today] },
    { label: '本月', value: [monthStart, monthEnd] },
  ];
}

/**
 * 日期范围选择器：支持直接输入起止日期 + 快捷预设 + 双月/悬停范围预览 + Portal 防裁切。
 */
export function DateRangePicker({
  label,
  value,
  defaultValue = [null, null],
  onChange,
  startPlaceholder = '开始日期',
  endPlaceholder = '结束日期',
  size,
  clearable = true,
  disabled = false,
  hint,
  error,
  minDate,
  maxDate,
  disabledDate,
  dateMeta,
  presets,
  weekStartsOn = 1,
  className,
}: DateRangePickerProps) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const uid = useId();
  const startId = `tk-range-start-${uid}`;

  const [inner, setInner] = useState<[string | null, string | null]>(defaultValue);
  const current = value ?? inner;
  const [startText, setStartText] = useState(() => formatDisplayDate(current[0]));
  const [endText, setEndText] = useState(() => formatDisplayDate(current[1]));
  const [draftStart, setDraftStart] = useState<string | null>(null);
  const [hoverIso, setHoverIso] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const triggerRef = useRef<HTMLDivElement | null>(null);
  const floatingRef = useRef<HTMLDivElement | null>(null);

  const resolvedPresets = useMemo(() => presets ?? buildDefaultPresets(), [presets]);

  useEffect(() => {
    setStartText(formatDisplayDate(current[0]));
    setEndText(formatDisplayDate(current[1]));
  }, [current]);

  const pos = useFloating({
    open,
    triggerRef,
    floatingRef,
    onClose: () => {
      setDraftStart(null);
      setHoverIso(null);
      setOpen(false);
    },
    estimatedHeight: 360,
    minWidth: 410,
  });

  const commit = (next: [string | null, string | null]) => {
    if (value === undefined) setInner(next);
    onChange?.(next);
    setStartText(formatDisplayDate(next[0]));
    setEndText(formatDisplayDate(next[1]));
  };

  const commitInputs = () => {
    const p1 = startText.trim() ? parseFlexibleDate(startText) : null;
    const p2 = endText.trim() ? parseFlexibleDate(endText) : null;
    if (startText.trim() && !p1) {
      setStartText(formatDisplayDate(current[0]));
      return;
    }
    if (endText.trim() && !p2) {
      setEndText(formatDisplayDate(current[1]));
      return;
    }
    if (p1 && p2) {
      commit(p1 <= p2 ? [p1, p2] : [p2, p1]);
    } else {
      commit([p1, p2]);
    }
  };

  const handleSelectDay = (iso: string) => {
    if (!draftStart) {
      setDraftStart(iso);
      return;
    }
    const ordered: [string, string] = draftStart <= iso ? [draftStart, iso] : [iso, draftStart];
    setDraftStart(null);
    setHoverIso(null);
    commit(ordered);
    setOpen(false);
  };

  const hasValue = Boolean(current[0] || current[1]);
  const portalTheme = open ? readPortalTheme(triggerRef.current) : { isDark: false, themeStyle: {} };

  return (
    <FormField label={label} htmlFor={startId} hint={hint} error={error} className={className}>
      <div
        ref={triggerRef}
        className={cn(
          'flex w-full min-w-[260px] items-center border bg-surface text-fg transition-all duration-150',
          open
            ? 'border-brand ring-2 ring-brand/20'
            : error
              ? 'border-red-400 dark:border-red-500/70'
              : 'border-line-strong hover:border-fg-dim',
          disabled && 'cursor-not-allowed bg-subtle opacity-55',
          PICKER_BOX_SIZES[resolvedSize],
        )}
      >
        <CalendarDays size={15} className="shrink-0 text-fg-dim" aria-hidden="true" />
        <input
          id={startId}
          type="text"
          disabled={disabled}
          value={startText}
          placeholder={startPlaceholder}
          onFocus={() => !disabled && setOpen(true)}
          onClick={() => !disabled && setOpen(true)}
          onChange={(event) => setStartText(event.target.value)}
          onBlur={commitInputs}
          onKeyDown={(event) => event.key === 'Enter' && commitInputs()}
          className="h-full w-full min-w-0 flex-1 bg-transparent text-center font-medium tabular-nums outline-none placeholder:font-normal placeholder:text-fg-dim"
        />
        <ArrowRight size={12} className="shrink-0 text-fg-dim" aria-hidden="true" />
        <input
          type="text"
          aria-label="结束日期"
          disabled={disabled}
          value={endText}
          placeholder={endPlaceholder}
          onFocus={() => !disabled && setOpen(true)}
          onClick={() => !disabled && setOpen(true)}
          onChange={(event) => setEndText(event.target.value)}
          onBlur={commitInputs}
          onKeyDown={(event) => event.key === 'Enter' && commitInputs()}
          className="h-full w-full min-w-0 flex-1 bg-transparent text-center font-medium tabular-nums outline-none placeholder:font-normal placeholder:text-fg-dim"
        />
        {clearable && hasValue && !disabled && (
          <button
            type="button"
            tabIndex={-1}
            aria-label="清除日期范围"
            onClick={(event) => {
              event.stopPropagation();
              setDraftStart(null);
              commit([null, null]);
            }}
            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-fg-dim transition hover:bg-muted hover:text-fg"
          >
            <X size={13} />
          </button>
        )}
        <button
          type="button"
          tabIndex={-1}
          aria-label="展开日期范围日历"
          disabled={disabled}
          onClick={() => !disabled && setOpen((o) => !o)}
          className="inline-flex shrink-0 items-center justify-center text-fg-muted"
        >
          <ChevronDown size={14} className={cn('transition-transform duration-200', open && 'rotate-180 text-brand')} />
        </button>
      </div>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={floatingRef}
            data-theme={portalTheme.isDark ? 'dark' : 'light'}
            style={{
              ...portalTheme.themeStyle,
              position: 'fixed',
              top: pos.top,
              left: pos.left,
              visibility: pos.ready ? 'visible' : 'hidden',
            }}
            className={cn(
              portalTheme.isDark && 'dark',
              'z-[9999] flex flex-col overflow-hidden rounded-xl border border-line bg-elevated text-fg shadow-tk-md dark:shadow-tk-dark-md sm:flex-row',
              pos.placement === 'top' ? 'origin-bottom animate-tk-menu-in-up' : 'origin-top animate-tk-menu-in',
            )}
          >
            {resolvedPresets.length > 0 && (
              <div className="flex flex-row gap-1 border-b border-line bg-subtle p-2 sm:w-28 sm:flex-col sm:border-b-0 sm:border-r">
                <span className="hidden px-2 py-1 text-[10.5px] font-bold uppercase tracking-wider text-fg-dim sm:block">
                  快捷区间
                </span>
                {resolvedPresets.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setDraftStart(null);
                      commit(preset.value);
                      setOpen(false);
                    }}
                    className="rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-fg-secondary transition hover:bg-muted hover:text-fg"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            )}

            <div className="p-3">
              <Calendar
                rangeStart={draftStart ?? current[0]}
                rangeEnd={draftStart ? null : current[1]}
                hoverDate={draftStart ? hoverIso : null}
                onHoverDate={setHoverIso}
                onSelect={handleSelectDay}
                minDate={minDate}
                maxDate={maxDate}
                disabledDate={disabledDate}
                dateMeta={dateMeta}
                weekStartsOn={weekStartsOn}
              />
              <div className="mt-2.5 flex items-center justify-between border-t border-line pt-2 text-[11px] text-fg-muted">
                <span>
                  {draftStart ? `已选开始：${formatDisplayDate(draftStart)}，请选择结束日期` : '点选或直接输入起止日期'}
                </span>
                {hasValue && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraftStart(null);
                      commit([null, null]);
                    }}
                    className="font-semibold text-brand hover:underline"
                  >
                    重置
                  </button>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </FormField>
  );
}

export interface TimePickerProps {
  label?: ReactNode;
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
  minuteStep?: number;
  size?: Size;
  clearable?: boolean;
  disabled?: boolean;
  hint?: ReactNode;
  error?: ReactNode;
  placeholder?: string;
  className?: string;
}

export function TimePicker({
  label,
  value,
  defaultValue = null,
  onChange,
  minuteStep = 5,
  size,
  clearable = true,
  disabled = false,
  hint,
  error,
  placeholder = 'HH:mm',
  className,
}: TimePickerProps) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const uid = useId();
  const inputId = `tk-time-${uid}`;

  const [inner, setInner] = useState<string | null>(defaultValue);
  const current = value === undefined ? inner : value;
  const [text, setText] = useState(current ?? '');
  const [open, setOpen] = useState(false);

  const triggerRef = useRef<HTMLDivElement | null>(null);
  const floatingRef = useRef<HTMLDivElement | null>(null);
  const hourListRef = useRef<HTMLDivElement | null>(null);
  const minListRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setText(current ?? '');
  }, [current]);

  const pos = useFloating({
    open,
    triggerRef,
    floatingRef,
    onClose: () => setOpen(false),
    matchWidth: true,
    estimatedHeight: 280,
    minWidth: 224,
  });

  useEffect(() => {
    if (!open) return;
    const raf = window.requestAnimationFrame(() => {
      hourListRef.current?.querySelector<HTMLElement>('[data-selected="true"]')?.scrollIntoView({ block: 'center' });
      minListRef.current?.querySelector<HTMLElement>('[data-selected="true"]')?.scrollIntoView({ block: 'center' });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [open]);

  const [selH, selM] = (current ?? '09:00').split(':');
  const hours = useMemo(() => Array.from({ length: 24 }, (_, i) => pad2(i)), []);
  const minutes = useMemo(
    () => Array.from({ length: Math.ceil(60 / minuteStep) }, (_, i) => pad2(i * minuteStep)).filter((m) => Number(m) < 60),
    [minuteStep],
  );

  const commit = (next: string | null) => {
    if (value === undefined) setInner(next);
    onChange?.(next);
    setText(next ?? '');
  };

  const commitText = () => {
    const trimmed = text.trim();
    if (!trimmed) {
      commit(null);
      return;
    }
    const match = /^(\d{1,2}):(\d{1,2})$/.exec(trimmed);
    if (match) {
      const h = Number(match[1]);
      const m = Number(match[2]);
      if (h >= 0 && h <= 23 && m >= 0 && m <= 59) {
        commit(`${pad2(h)}:${pad2(m)}`);
        return;
      }
    }
    setText(current ?? '');
  };

  const portalTheme = open ? readPortalTheme(triggerRef.current) : { isDark: false, themeStyle: {} };

  return (
    <FormField label={label} htmlFor={inputId} hint={hint} error={error} className={className}>
      <div
        ref={triggerRef}
        className={cn(
          'flex w-full min-w-[140px] items-center border bg-surface text-fg transition-all duration-150',
          open
            ? 'border-brand ring-2 ring-brand/20'
            : error
              ? 'border-red-400'
              : 'border-line-strong hover:border-fg-dim',
          disabled && 'cursor-not-allowed bg-subtle opacity-55',
          PICKER_BOX_SIZES[resolvedSize],
        )}
      >
        <Clock size={15} className="shrink-0 text-fg-dim" aria-hidden="true" />
        <input
          id={inputId}
          type="text"
          disabled={disabled}
          value={text}
          placeholder={placeholder}
          onFocus={() => !disabled && setOpen(true)}
          onClick={() => !disabled && setOpen(true)}
          onChange={(event) => setText(event.target.value)}
          onBlur={commitText}
          onKeyDown={(event) => event.key === 'Enter' && (commitText(), setOpen(false))}
          className="h-full w-full min-w-0 flex-1 bg-transparent font-medium tabular-nums outline-none placeholder:font-normal placeholder:text-fg-dim"
        />
        {clearable && current && !disabled && (
          <button
            type="button"
            tabIndex={-1}
            aria-label="清除时间"
            onClick={(event) => {
              event.stopPropagation();
              commit(null);
            }}
            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-fg-dim transition hover:bg-muted hover:text-fg"
          >
            <X size={13} />
          </button>
        )}
      </div>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={floatingRef}
            data-theme={portalTheme.isDark ? 'dark' : 'light'}
            style={{
              ...portalTheme.themeStyle,
              position: 'fixed',
              top: pos.top,
              left: pos.left,
              width: pos.width ? Math.max(224, Math.min(pos.width, 340)) : 240,
              visibility: pos.ready ? 'visible' : 'hidden',
            }}
            className={cn(
              portalTheme.isDark && 'dark',
              'z-[9999] overflow-hidden rounded-xl border border-line bg-elevated text-fg shadow-tk-md dark:shadow-tk-dark-md',
              pos.placement === 'top' ? 'origin-bottom animate-tk-menu-in-up' : 'origin-top animate-tk-menu-in',
            )}
          >
            <div className="grid grid-cols-2 divide-x divide-line border-b border-line bg-subtle/75 text-center text-[11px] font-bold tracking-wider text-fg-dim">
              <div className="py-1.5">时 (H)</div>
              <div className="py-1.5">分 (M)</div>
            </div>
            <div className="grid grid-cols-2 divide-x divide-line">
              <div ref={hourListRef} className="h-[204px] overflow-y-auto p-1.5 tk-scrollbar">
                {hours.map((h) => {
                  const selected = h === selH && Boolean(current);
                  return (
                    <button
                      key={h}
                      type="button"
                      data-selected={selected || undefined}
                      onClick={() => commit(`${h}:${selM ?? '00'}`)}
                      className={cn(
                        'mb-0.5 flex h-8 w-full items-center justify-center rounded-lg font-mono text-xs font-medium tabular-nums transition-all duration-150 active:scale-95',
                        selected
                          ? 'bg-brand font-semibold text-brand-foreground shadow-tk-brand'
                          : 'text-fg-secondary hover:bg-muted hover:text-fg',
                      )}
                    >
                      {h}
                    </button>
                  );
                })}
              </div>
              <div ref={minListRef} className="h-[204px] overflow-y-auto p-1.5 tk-scrollbar">
                {minutes.map((m) => {
                  const selected = m === selM && Boolean(current);
                  return (
                    <button
                      key={m}
                      type="button"
                      data-selected={selected || undefined}
                      onClick={() => {
                        commit(`${selH ?? '09'}:${m}`);
                        setOpen(false);
                      }}
                      className={cn(
                        'mb-0.5 flex h-8 w-full items-center justify-center rounded-lg font-mono text-xs font-medium tabular-nums transition-all duration-150 active:scale-95',
                        selected
                          ? 'bg-brand font-semibold text-brand-foreground shadow-tk-brand'
                          : 'text-fg-secondary hover:bg-muted hover:text-fg',
                      )}
                    >
                      {m}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-line bg-subtle/40 px-3 py-2">
              <button
                type="button"
                onClick={() => {
                  const now = new Date();
                  commit(`${pad2(now.getHours())}:${pad2(now.getMinutes())}`);
                  setOpen(false);
                }}
                className="text-xs font-semibold text-brand hover:underline"
              >
                此刻
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md bg-brand px-2.5 py-1 text-xs font-semibold text-brand-foreground hover:bg-brand-hover"
              >
                确定
              </button>
            </div>
          </div>,
          document.body,
        )}
    </FormField>
  );
}
