import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Check, ChevronRight, MoreHorizontal, Plus, X } from 'lucide-react';
import { cn } from '../lib/cn';
import type { Size } from '../lib/types';
import { handleRovingKeyDown } from '../lib/webPlatform';
import { useTokenyTheme } from './ThemeProvider';

export interface TabItem {
  value: string;
  label: ReactNode;
  icon?: ReactNode;
  badge?: ReactNode;
  disabled?: boolean;
  closable?: boolean;
  content?: ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  variant?: 'line' | 'pills' | 'card';
  size?: Size;
  extra?: ReactNode;
  addable?: boolean;
  onAdd?: () => void;
  onClose?: (id: string) => void;
  className?: string;
}

const TAB_LINE_SIZES: Record<Size, string> = {
  sm: 'h-8 px-2.5 text-xs',
  md: 'h-9 px-3.5 text-[13px]',
  lg: 'h-[42px] px-4 text-sm',
};

const TAB_PILL_SIZES: Record<Size, string> = {
  sm: 'h-6 px-2.5 text-xs',
  md: 'h-7 px-3 text-[13px]',
  lg: 'h-[34px] px-4 text-sm',
};

const TAB_PILL_TRACK: Record<Size, string> = {
  sm: 'h-8 rounded-lg p-[3px]',
  md: 'h-9 rounded-[10px] p-[3px]',
  lg: 'h-[42px] rounded-xl p-[3px]',
};

/**
 * Tabs：实时测量当前选中 Tab 坐标，驱动平滑滑动指示条（line）或立体滑块（pills），
 * 新增 card 卡片模式、可关闭页签、可新增按钮与 extra 右侧扩展槽。
 */
export function Tabs({
  items,
  value,
  defaultValue,
  onValueChange,
  variant = 'line',
  size,
  extra,
  addable = false,
  onAdd,
  onClose,
  className,
}: TabsProps) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const uid = useId();
  const [inner, setInner] = useState(defaultValue ?? items[0]?.value ?? '');
  const activeId = value ?? inner;
  const prevIdxRef = useRef<number>(
    Math.max(0, items.findIndex((item) => item.value === (value ?? defaultValue ?? items[0]?.value))),
  );
  const [panelDir, setPanelDir] = useState<'right' | 'left'>('right');
  const listRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const measure = () => {
    const el = itemRefs.current[activeId];
    if (!el) return;
    setIndicator({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
  };

  useLayoutEffect(() => {
    measure();
    const list = listRef.current;
    const activeEl = itemRefs.current[activeId];
    if (list && activeEl && list.scrollWidth > list.clientWidth) {
      activeEl.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
    const nextIdx = items.findIndex((item) => item.value === activeId);
    if (nextIdx !== -1 && nextIdx !== prevIdxRef.current) {
      setPanelDir(nextIdx > prevIdxRef.current ? 'right' : 'left');
      prevIdxRef.current = nextIdx;
    }
  }, [activeId, items, variant, resolvedSize]);

  useEffect(() => {
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [activeId]);

  const select = (id: string) => {
    if (value === undefined) setInner(id);
    onValueChange?.(id);
  };

  const tabIdFor = (val: string) => `${uid}-tab-${val}`;
  const panelIdFor = (val: string) => `${uid}-panel-${val}`;
  const firstEnabledValue = items.find((item) => !item.disabled)?.value;
  const hasActiveEnabled = items.some((item) => item.value === activeId && !item.disabled);
  const activeItem = items.find((item) => item.value === activeId);

  return (
    <div className={cn('w-full', className)}>
      <div
        className={cn(
          'flex items-center justify-between gap-3',
          (variant === 'line' || variant === 'card') && 'border-b border-line',
        )}
      >
        <div
          ref={listRef}
          role="tablist"
          onKeyDown={(e) => {
            if (!listRef.current) return;
            handleRovingKeyDown(e, listRef.current, 'button[role="tab"]:not(:disabled)', {
              orientation: 'horizontal',
              onSelectFocused: (el) => {
                const nextVal = el.dataset.tabValue;
                if (nextVal !== undefined) select(nextVal);
              },
            });
          }}
          className={cn(
            'relative inline-flex max-w-full items-center overflow-x-auto overflow-y-hidden tk-scrollbar-none tk-scroll-fade-x',
            variant === 'line' && 'gap-1',
            variant === 'pills' && cn('gap-0.5 border border-line bg-muted/90', TAB_PILL_TRACK[resolvedSize]),
            variant === 'card' && 'gap-1 -mb-px',
          )}
        >
          {indicator.ready && variant !== 'card' && (
            <span
              aria-hidden="true"
              style={{ transform: `translateX(${indicator.left}px)`, width: indicator.width }}
              className={cn(
                'pointer-events-none absolute left-0 transition-[transform,width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                variant === 'line'
                  ? 'tk-tab-indicator bottom-0 h-[2px] rounded-full bg-brand'
                  : cn(
                      'tk-seg-thumb bottom-[3px] top-[3px] bg-surface',
                      resolvedSize === 'sm' ? 'rounded-[6px]' : resolvedSize === 'lg' ? 'rounded-[9px]' : 'rounded-[7px]',
                    ),
              )}
            />
          )}

          {items.map((item) => {
            const active = item.value === activeId;
            const tabStop = !item.disabled && (active || (!hasActiveEnabled && item.value === firstEnabledValue));
            const isPrimitiveBadge =
              typeof item.badge === 'string' || typeof item.badge === 'number';
            const tabClassName = cn(
              'relative z-10 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/35',
              'disabled:cursor-not-allowed disabled:opacity-45',
              variant === 'pills' ? TAB_PILL_SIZES[resolvedSize] : TAB_LINE_SIZES[resolvedSize],
              variant === 'pills' &&
                (resolvedSize === 'sm' ? 'rounded-[6px]' : resolvedSize === 'lg' ? 'rounded-[9px]' : 'rounded-[7px]'),
              variant === 'card' &&
                cn(
                  'rounded-t-lg border border-b-0',
                  active
                    ? 'border-line bg-surface text-brand'
                    : 'border-transparent bg-subtle/70 text-fg-muted hover:text-fg',
                ),
              variant !== 'card' &&
                (active
                  ? variant === 'line'
                    ? 'text-brand'
                    : 'text-fg'
                  : 'text-fg-muted hover:text-fg'),
            );

            const innerLabel = (
              <>
                {item.icon && <span className="inline-flex shrink-0 items-center">{item.icon}</span>}
                <span>{item.label}</span>
                {item.badge !== undefined &&
                  (isPrimitiveBadge ? (
                    <span
                      className={cn(
                        'inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1.5 font-mono text-[10px] font-bold leading-none tabular-nums',
                        active
                          ? 'bg-brand/15 text-brand-text dark:bg-brand/25'
                          : 'bg-muted text-fg-muted',
                      )}
                    >
                      {item.badge}
                    </span>
                  ) : (
                    <span className="inline-flex shrink-0 items-center">{item.badge}</span>
                  ))}
              </>
            );

            if (item.closable && onClose) {
              return (
                <div
                  key={item.value}
                  ref={(el) => {
                    itemRefs.current[item.value] = el;
                  }}
                  className={cn(tabClassName, 'pr-1.5')}
                >
                  <button
                    id={tabIdFor(item.value)}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={item.content !== undefined ? panelIdFor(item.value) : undefined}
                    tabIndex={tabStop ? 0 : -1}
                    data-tab-value={item.value}
                    disabled={item.disabled}
                    onClick={() => select(item.value)}
                    className="inline-flex h-full items-center gap-1.5 outline-none focus-visible:underline"
                  >
                    {innerLabel}
                  </button>
                  <button
                    type="button"
                    aria-label={`关闭 ${typeof item.label === 'string' ? item.label : '页签'}`}
                    onClick={() => onClose(item.value)}
                    className="inline-flex h-5 w-5 items-center justify-center rounded text-fg-muted transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35"
                  >
                    <X size={11} />
                  </button>
                </div>
              );
            }

            return (
              <button
                key={item.value}
                id={tabIdFor(item.value)}
                ref={(el) => {
                  itemRefs.current[item.value] = el;
                }}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={item.content !== undefined ? panelIdFor(item.value) : undefined}
                tabIndex={tabStop ? 0 : -1}
                data-tab-value={item.value}
                disabled={item.disabled}
                onClick={() => select(item.value)}
                className={cn(tabClassName, 'active:scale-[0.97]')}
              >
                {innerLabel}
              </button>
            );
          })}

          {addable && onAdd && (
            <button
              type="button"
              onClick={onAdd}
              aria-label="新增页签"
              className="ml-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-fg-muted transition hover:border-brand/50 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35"
            >
              <Plus size={13} />
            </button>
          )}
        </div>

        {extra && <div className="shrink-0 pb-1">{extra}</div>}
      </div>

      {activeItem?.content !== undefined && (
        <div
          key={activeItem.value}
          id={panelIdFor(activeItem.value)}
          role="tabpanel"
          aria-labelledby={tabIdFor(activeItem.value)}
          tabIndex={0}
          className={cn(
            'pt-4 outline-none focus-visible:ring-2 focus-visible:ring-brand/25',
            panelDir === 'right' ? 'animate-tk-tab-panel-right' : 'animate-tk-tab-panel-left',
          )}
        >
          {activeItem.content}
        </div>
      )}
    </div>
  );
}

export interface SegmentedOption {
  value: string;
  label?: ReactNode;
  icon?: ReactNode;
  badge?: ReactNode;
  title?: string;
  ariaLabel?: string;
  testId?: string;
  disabled?: boolean;
}

export interface SegmentedProps {
  options: SegmentedOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  size?: Size;
  block?: boolean;
  ariaLabel?: string;
  className?: string;
}

const SEG_TRACK: Record<Size, string> = {
  sm: 'h-8 rounded-lg p-[3px]',
  md: 'h-9 rounded-[10px] p-[3px]',
  lg: 'h-[42px] rounded-xl p-[3px]',
};

const SEG_SIZES: Record<Size, string> = {
  sm: 'h-6 px-2.5 text-xs rounded-[6px]',
  md: 'h-7 px-3 text-[13px] rounded-[7px]',
  lg: 'h-[34px] px-4 text-sm rounded-[9px]',
};

export function Segmented({
  options,
  value,
  defaultValue,
  onValueChange,
  size,
  block = false,
  ariaLabel,
  className,
}: SegmentedProps) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const [inner, setInner] = useState(defaultValue ?? options[0]?.value ?? '');
  const active = value ?? inner;
  const trackRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [thumb, setThumb] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const measure = () => {
    const btn = btnRefs.current[active];
    if (!btn || btn.offsetWidth === 0) return;
    setThumb((prev) =>
      prev.ready && prev.left === btn.offsetLeft && prev.width === btn.offsetWidth
        ? prev
        : { left: btn.offsetLeft, width: btn.offsetWidth, ready: true },
    );
  };

  useLayoutEffect(() => {
    measure();
  }, [active, options.length, resolvedSize, block]);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measure);
      if (trackRef.current) ro.observe(trackRef.current);
      const btn = btnRefs.current[active];
      if (btn) ro.observe(btn);
    }
    return () => {
      window.removeEventListener('resize', measure);
      ro?.disconnect();
    };
  }, [active, options.length, resolvedSize, block]);

  const choose = (val: string) => {
    if (value === undefined) setInner(val);
    onValueChange?.(val);
  };

  const firstEnabledValue = options.find((opt) => !opt.disabled)?.value;
  const hasActiveEnabled = options.some((opt) => opt.value === active && !opt.disabled);

  return (
    <div
      ref={trackRef}
      role="radiogroup"
      aria-label={ariaLabel}
      onKeyDown={(e) => {
        if (!trackRef.current) return;
        handleRovingKeyDown(e, trackRef.current, 'button[role="radio"]:not(:disabled)', {
          orientation: 'horizontal',
          onSelectFocused: (el) => {
            const nextVal = el.dataset.segValue;
            if (nextVal !== undefined) choose(nextVal);
          },
        });
      }}
      className={cn(
        'relative inline-flex items-center overflow-hidden border border-line bg-muted/90',
        SEG_TRACK[resolvedSize],
        block && 'flex w-full',
        className,
      )}
    >
      {thumb.ready && (
        <span
          aria-hidden="true"
          style={{ transform: `translateX(${thumb.left - 3}px)`, width: thumb.width }}
          className={cn(
            'tk-seg-thumb pointer-events-none absolute bottom-[3px] left-[3px] top-[3px] bg-surface transition-[transform,width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
            resolvedSize === 'sm' ? 'rounded-[6px]' : resolvedSize === 'lg' ? 'rounded-[9px]' : 'rounded-[7px]',
          )}
        />
      )}
      {options.map((opt) => {
        const isCurrent = opt.value === active;
        const tabStop = !opt.disabled && (isCurrent || (!hasActiveEnabled && opt.value === firstEnabledValue));
        const iconOnly = Boolean(opt.icon) && !opt.label && opt.badge === undefined;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              btnRefs.current[opt.value] = el;
            }}
            type="button"
            role="radio"
            aria-checked={isCurrent}
            tabIndex={tabStop ? 0 : -1}
            data-seg-value={opt.value}
            aria-label={opt.ariaLabel}
            title={opt.title}
            data-testid={opt.testId}
            disabled={opt.disabled}
            onClick={() => choose(opt.value)}
            className={cn(
              'relative z-10 inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap font-semibold transition-all duration-150 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
              SEG_SIZES[resolvedSize],
              iconOnly && '!px-2',
              block && 'flex-1',
              isCurrent ? 'text-fg' : 'text-fg-muted hover:text-fg',
              opt.disabled && 'cursor-not-allowed opacity-45',
            )}
          >
            {opt.icon && <span className="inline-flex shrink-0 items-center">{opt.icon}</span>}
            {opt.label !== undefined && opt.label !== null && <span>{opt.label}</span>}
            {opt.badge !== undefined && opt.badge !== null && (
              <span
                className={cn(
                  'inline-flex min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-bold tabular-nums leading-4',
                  isCurrent
                    ? 'bg-brand-soft text-brand-text dark:bg-brand/25'
                    : 'bg-line/80 text-fg-muted',
                )}
              >
                {opt.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}


export interface BreadcrumbItem {
  label: ReactNode;
  href?: string;
  icon?: ReactNode;
  onClick?: () => void;
}

export function Breadcrumb({
  items,
  separator,
  maxItems,
  size,
  className,
}: {
  items: BreadcrumbItem[];
  separator?: ReactNode;
  maxItems?: number;
  size?: Size;
  className?: string;
}) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const [expanded, setExpanded] = useState(false);
  const shouldCollapse = !expanded && maxItems !== undefined && maxItems >= 3 && items.length > maxItems;

  const visibleItems: Array<{ item?: BreadcrumbItem; ellipsis?: boolean; key: string }> = shouldCollapse
    ? [
        { item: items[0], key: '0' },
        { ellipsis: true, key: 'ellipsis' },
        ...items.slice(-(maxItems - 1)).map((item, idx) => ({ item, key: `tail-${idx}` })),
      ]
    : items.map((item, idx) => ({ item, key: String(idx) }));

  return (
    <nav
      aria-label="面包屑导航"
      className={cn(
        resolvedSize === 'sm' ? 'text-xs' : resolvedSize === 'lg' ? 'text-sm' : 'text-[13px]',
        className,
      )}
    >
      <ol className="flex flex-wrap items-center gap-1.5">
        {visibleItems.map((entry, idx) => {
          const last = idx === visibleItems.length - 1;
          return (
            <li key={entry.key} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <span aria-hidden="true" className="text-fg-dim">
                  {separator ?? <ChevronRight size={13} />}
                </span>
              )}
              {entry.ellipsis ? (
                <button
                  type="button"
                  onClick={() => setExpanded(true)}
                  aria-label="展开全部路径"
                  title="展开全部路径"
                  className="inline-flex h-6 w-6 items-center justify-center rounded text-fg-muted hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35"
                >
                  <MoreHorizontal size={13} />
                </button>
              ) : entry.item ? (
                last ? (
                  <span
                    aria-current="page"
                    className="inline-flex items-center gap-1 font-semibold text-fg"
                  >
                    {entry.item.icon}
                    {entry.item.label}
                  </span>
                ) : entry.item.href ? (
                  <a
                    href={entry.item.href}
                    onClick={entry.item.onClick}
                    className="inline-flex items-center gap-1 rounded text-fg-muted transition hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35"
                  >
                    {entry.item.icon}
                    {entry.item.label}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={entry.item.onClick}
                    className="inline-flex items-center gap-1 rounded text-fg-muted transition hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35"
                  >
                    {entry.item.icon}
                    {entry.item.label}
                  </button>
                )
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export interface StepItem {
  title: ReactNode;
  description?: ReactNode;
  status?: 'wait' | 'process' | 'finish' | 'error';
}

export interface StepsProps {
  items: StepItem[];
  current: number;
  size?: Size;
  orientation?: 'horizontal' | 'vertical';
  onStepClick?: (index: number) => void;
  className?: string;
}

export function Steps({
  items,
  current,
  size,
  orientation = 'horizontal',
  onStepClick,
  className,
}: StepsProps) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const circleSz =
    resolvedSize === 'sm'
      ? 'h-6 w-6 text-[11px]'
      : resolvedSize === 'lg'
        ? 'h-9 w-9 text-sm'
        : 'h-7 w-7 text-xs';

  if (orientation === 'vertical') {
    return (
      <ol className={cn('flex flex-col', className)}>
        {items.map((item, idx) => {
          const derivedStatus =
            item.status ?? (idx < current ? 'finish' : idx === current ? 'process' : 'wait');
          const last = idx === items.length - 1;
          return (
            <li key={idx} className="flex gap-3">
              <div className="flex flex-col items-center">
                <button
                  type="button"
                  disabled={!onStepClick}
                  onClick={() => onStepClick?.(idx)}
                  className={cn(
                    'inline-flex shrink-0 items-center justify-center rounded-full border font-mono font-bold tabular-nums transition-all',
                    onStepClick ? 'cursor-pointer hover:scale-105' : 'cursor-default',
                    circleSz,
                    derivedStatus === 'finish' && 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
                    derivedStatus === 'process' && 'scale-105 border-brand bg-brand text-brand-foreground shadow-tk-brand animate-tk-step-pulse',
                    derivedStatus === 'error' && 'border-red-500 bg-red-500/15 text-red-600 dark:text-red-400',
                    derivedStatus === 'wait' && 'border-line-strong bg-surface text-fg-muted',
                  )}
                >
                  {derivedStatus === 'finish' ? (
                    <Check
                      key={`v-check-${idx}`}
                      size={resolvedSize === 'sm' ? 12 : resolvedSize === 'lg' ? 16 : 14}
                      strokeWidth={2.5}
                      className="animate-tk-check-pop"
                    />
                  ) : derivedStatus === 'error' ? (
                    <X
                      key={`v-err-${idx}`}
                      size={resolvedSize === 'sm' ? 12 : resolvedSize === 'lg' ? 16 : 14}
                      strokeWidth={2.5}
                      className="animate-tk-check-pop"
                    />
                  ) : (
                    idx + 1
                  )}
                </button>
                {!last && (
                  <div className="relative my-1.5 min-h-[24px] w-[2px] flex-1 overflow-hidden rounded-full bg-line">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-0 origin-top rounded-full bg-emerald-500/80 transition-transform duration-300 ease-out',
                        derivedStatus === 'finish' ? 'scale-y-100' : 'scale-y-0',
                      )}
                    />
                  </div>
                )}
              </div>
              <div className={cn('min-w-0 flex-1', !last && 'pb-5')}>
                <div
                  className={cn(
                    'font-semibold',
                    resolvedSize === 'sm'
                      ? 'text-xs leading-6'
                      : resolvedSize === 'lg'
                        ? 'text-sm leading-9'
                        : 'text-[13px] leading-7',
                    derivedStatus === 'process'
                      ? 'text-fg'
                      : derivedStatus === 'error'
                        ? 'text-red-600 dark:text-red-400'
                        : derivedStatus === 'finish'
                          ? 'text-fg-secondary'
                          : 'text-fg-muted',
                  )}
                >
                  {item.title}
                </div>
                {item.description && (
                  <p className="text-xs leading-relaxed text-fg-muted">{item.description}</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    );
  }

  return (
    <ol className={cn('flex w-full items-start gap-2', className)}>
      {items.map((item, idx) => {
        const derivedStatus =
          item.status ?? (idx < current ? 'finish' : idx === current ? 'process' : 'wait');
        const last = idx === items.length - 1;

        return (
          <li key={idx} className={cn('flex items-start', last ? 'shrink-0' : 'min-w-0 flex-1')}>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={!onStepClick}
                  onClick={() => onStepClick?.(idx)}
                  className={cn(
                    'inline-flex shrink-0 items-center justify-center rounded-full border font-mono font-bold tabular-nums transition-all',
                    onStepClick ? 'cursor-pointer hover:scale-105' : 'cursor-default',
                    circleSz,
                    derivedStatus === 'finish' && 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
                    derivedStatus === 'process' && 'scale-105 border-brand bg-brand text-brand-foreground shadow-tk-brand animate-tk-step-pulse',
                    derivedStatus === 'error' && 'border-red-500 bg-red-500/15 text-red-600 dark:text-red-400',
                    derivedStatus === 'wait' && 'border-line-strong bg-surface text-fg-muted',
                  )}
                >
                  {derivedStatus === 'finish' ? (
                    <Check
                      key={`h-check-${idx}`}
                      size={resolvedSize === 'sm' ? 12 : resolvedSize === 'lg' ? 16 : 14}
                      strokeWidth={2.5}
                      className="animate-tk-check-pop"
                    />
                  ) : derivedStatus === 'error' ? (
                    <X
                      key={`h-err-${idx}`}
                      size={resolvedSize === 'sm' ? 12 : resolvedSize === 'lg' ? 16 : 14}
                      strokeWidth={2.5}
                      className="animate-tk-check-pop"
                    />
                  ) : (
                    idx + 1
                  )}
                </button>
                <span
                  className={cn(
                    'whitespace-nowrap font-semibold leading-none transition-colors duration-200',
                    resolvedSize === 'sm' ? 'text-xs' : resolvedSize === 'lg' ? 'text-sm' : 'text-[13px]',
                    derivedStatus === 'process'
                      ? 'text-fg'
                      : derivedStatus === 'error'
                        ? 'text-red-600 dark:text-red-400'
                        : derivedStatus === 'finish'
                          ? 'text-fg-secondary'
                          : 'text-fg-muted',
                  )}
                >
                  {item.title}
                </span>
                {!last && (
                  <div className="relative mx-1.5 h-[2px] flex-1 overflow-hidden rounded-full bg-line">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-0 origin-left rounded-full bg-emerald-500/80 transition-transform duration-300 ease-out',
                        derivedStatus === 'finish' ? 'scale-x-100' : 'scale-x-0',
                      )}
                    />
                  </div>
                )}
              </div>
              {item.description && (
                <p
                  className={cn(
                    'mt-1.5 pr-3 text-xs leading-relaxed text-fg-muted',
                    resolvedSize === 'sm' ? 'pl-[34px]' : resolvedSize === 'lg' ? 'pl-[46px]' : 'pl-[38px]',
                  )}
                >
                  {item.description}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
