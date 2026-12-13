import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { cn } from '../lib/cn';
import type { Size } from '../lib/types';
import { useWindowSizeClass } from '../lib/useWindowSizeClass';
import { isImeComposing } from '../lib/webPlatform';
import { useTokenyTheme } from './ThemeProvider';

export type PaginationVariant = 'pages' | 'simple' | 'compact' | 'pills';

export interface PaginationProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  variant?: PaginationVariant;
  size?: Size;
  showTotal?: boolean;
  total?: number;
  totalRender?: (total: number, range: [number, number]) => ReactNode;
  pageSize?: number;
  pageSizeOptions?: number[];
  onPageSizeChange?: (pageSize: number) => void;
  showQuickJumper?: boolean;
  showFirstLast?: boolean;
  disabled?: boolean;
  align?: 'start' | 'center' | 'end' | 'between';
  className?: string;
}

const SIZE_MAP: Record<Size, { item: string; btn: string; input: string; text: string }> = {
  sm: {
    item: 'h-7 min-w-[28px] px-2 text-xs rounded-lg',
    btn: 'h-7 px-2.5 text-xs rounded-lg',
    input: 'h-7 w-12 text-xs rounded-lg',
    text: 'text-xs',
  },
  md: {
    item: 'h-[34px] min-w-[34px] px-2.5 text-[13px] rounded-[9px]',
    btn: 'h-[34px] px-3 text-[13px] rounded-[9px]',
    input: 'h-[34px] w-14 text-[13px] rounded-[9px]',
    text: 'text-[13px]',
  },
  lg: {
    item: 'h-10 min-w-[40px] px-3 text-sm rounded-[11px]',
    btn: 'h-10 px-4 text-sm rounded-[11px]',
    input: 'h-10 w-16 text-sm rounded-[11px]',
    text: 'text-sm',
  },
};

const ALIGN_MAP = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
};

export function Pagination({
  page,
  pageCount,
  onPageChange,
  variant = 'pages',
  size,
  showTotal = false,
  total,
  totalRender,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
  showQuickJumper = false,
  showFirstLast = false,
  disabled = false,
  align = 'between',
  className,
}: PaginationProps) {
  const safeCount = Math.max(1, pageCount);
  const current = Math.min(Math.max(1, page), safeCount);
  const [jump, setJump] = useState(String(current));
  const prevPageRef = useRef(current);
  const [direction, setDirection] = useState<'up' | 'down'>('up');
  const pageBtnRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  useEffect(() => {
    setJump(String(current));
    if (current !== prevPageRef.current) {
      setDirection(current > prevPageRef.current ? 'up' : 'down');
      prevPageRef.current = current;
    }
  }, [current]);

  const nearby = [current - 1, current, current + 1].filter((p) => p > 1 && p < safeCount);
  const pageItems: Array<number | 'left' | 'right'> =
    safeCount <= 7
      ? Array.from({ length: safeCount }, (_, i) => i + 1)
      : [
          1,
          ...(current > 3 ? (['left'] as const) : []),
          ...nearby,
          ...(current < safeCount - 2 ? (['right'] as const) : []),
          safeCount,
        ];

  const submitJump = () => {
    if (disabled) return;
    const parsed = Number.parseInt(jump, 10);
    if (Number.isNaN(parsed)) {
      setJump(String(current));
      return;
    }
    const target = Math.min(safeCount, Math.max(1, parsed));
    setJump(String(target));
    if (target !== current) onPageChange(target);
  };

  const ctx = useTokenyTheme();
  const { isCompact } = useWindowSizeClass();
  const effectiveVariant: PaginationVariant =
    isCompact && (variant === 'pages' || variant === 'pills') ? 'simple' : variant;
  const resolvedSize = size ?? ctx.size;
  const sz = SIZE_MAP[resolvedSize];
  const isPills = effectiveVariant === 'pills';
  const startRow = total && pageSize ? Math.min(total, (current - 1) * pageSize + 1) : 0;
  const endRow = total && pageSize ? Math.min(total, current * pageSize) : 0;

  useLayoutEffect(() => {
    if (effectiveVariant === 'simple' || effectiveVariant === 'compact') return;
    const btn = pageBtnRefs.current[current];
    if (!btn) {
      setPill((p) => (p.ready ? { ...p, ready: false } : p));
      return;
    }
    setPill({ left: btn.offsetLeft, width: btn.offsetWidth, ready: true });
  }, [current, safeCount, resolvedSize, effectiveVariant]);

  return (
    <nav
      aria-label="分页导航"
      className={cn(
        'flex flex-wrap items-center gap-3',
        ALIGN_MAP[align],
        disabled && 'pointer-events-none opacity-55',
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-1.5">
        {showTotal && total !== undefined && (
          <span className={cn('mr-1.5 font-medium tabular-nums text-fg-muted', sz.text)}>
            {totalRender ? (
              totalRender(total, [startRow, endRow])
            ) : (
              <>
                共 <strong className="font-mono font-semibold text-fg">{total}</strong> 条
              </>
            )}
          </span>
        )}

        {showFirstLast && (
          <button
            type="button"
            disabled={disabled || current <= 1}
            onClick={() => onPageChange(1)}
            aria-label="第一页"
            className={cn(
              'group inline-flex items-center justify-center border border-line bg-surface text-fg-secondary shadow-tk-xs transition-all duration-150 hover:border-line-strong hover:bg-subtle hover:text-fg active:scale-95 disabled:opacity-40 disabled:active:scale-100',
              sz.item,
              isPills && 'rounded-full',
            )}
          >
            <ChevronsLeft size={14} className="transition-transform duration-150 group-hover:-translate-x-0.5" />
          </button>
        )}

        <button
          type="button"
          disabled={disabled || current <= 1}
          onClick={() => onPageChange(current - 1)}
          aria-label="上一页"
          className={cn(
            'group inline-flex items-center justify-center gap-1 border border-line bg-surface font-medium text-fg-secondary shadow-tk-xs transition-all duration-150 hover:border-line-strong hover:bg-subtle hover:text-fg active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100',
            effectiveVariant === 'compact' ? sz.item : sz.btn,
            isPills && 'rounded-full',
          )}
        >
          <ChevronLeft size={14} className="transition-transform duration-150 group-hover:-translate-x-0.5" />
          {effectiveVariant !== 'compact' && <span>上一页</span>}
        </button>

        {effectiveVariant === 'simple' || effectiveVariant === 'compact' ? (
          <span
            className={cn(
              'inline-flex items-center gap-1.5 overflow-hidden px-2 font-mono font-semibold tabular-nums text-fg-secondary',
              sz.text,
            )}
          >
            <strong
              key={current}
              className={cn(
                'inline-block text-fg',
                direction === 'up' ? 'animate-tk-num-up' : 'animate-tk-num-down',
              )}
            >
              {current}
            </strong>
            <span className="text-fg-dim">/</span>
            <span>{safeCount}</span>
          </span>
        ) : (
          <div className="relative flex items-center gap-1">
            {pill.ready && (
              <span
                aria-hidden="true"
                style={{ transform: `translateX(${pill.left}px)`, width: pill.width }}
                className={cn(
                  'pointer-events-none absolute inset-y-0 left-0 bg-brand shadow-tk-brand transition-all duration-[260ms] ease-[cubic-bezier(0.34,1.35,0.64,1)]',
                  isPills
                    ? 'rounded-full'
                    : resolvedSize === 'sm'
                      ? 'rounded-lg'
                      : resolvedSize === 'lg'
                        ? 'rounded-[11px]'
                        : 'rounded-[9px]',
                )}
              />
            )}
            {pageItems.map((item) =>
              typeof item === 'number' ? (
                <button
                  key={item}
                  ref={(el) => {
                    pageBtnRefs.current[item] = el;
                  }}
                  type="button"
                  disabled={disabled}
                  aria-current={item === current ? 'page' : undefined}
                  onClick={() => onPageChange(item)}
                  className={cn(
                    'relative z-10 inline-flex items-center justify-center border font-mono font-semibold tabular-nums transition-colors duration-150 active:scale-95',
                    sz.item,
                    isPills && 'rounded-full',
                    item === current
                      ? pill.ready
                        ? 'border-transparent bg-transparent text-brand-foreground'
                        : 'border-brand bg-brand text-brand-foreground shadow-tk-brand'
                      : 'border-transparent bg-transparent text-fg-secondary hover:border-line hover:bg-subtle/80 hover:text-fg',
                  )}
                >
                  {item}
                </button>
              ) : (
                <button
                  key={item}
                  type="button"
                  disabled={disabled}
                  onClick={() =>
                    onPageChange(
                      item === 'left'
                        ? Math.max(1, current - 5)
                        : Math.min(safeCount, current + 5),
                    )
                  }
                  title={item === 'left' ? '向前 5 页' : '向后 5 页'}
                  className={cn(
                    'relative z-10 inline-flex items-center justify-center text-fg-dim transition-all duration-150 hover:scale-110 hover:text-brand',
                    sz.item,
                  )}
                >
                  ···
                </button>
              ),
            )}
          </div>
        )}

        <button
          type="button"
          disabled={disabled || current >= safeCount}
          onClick={() => onPageChange(current + 1)}
          aria-label="下一页"
          className={cn(
            'group inline-flex items-center justify-center gap-1 border border-line bg-surface font-medium text-fg-secondary shadow-tk-xs transition-all duration-150 hover:border-line-strong hover:bg-subtle hover:text-fg active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100',
            effectiveVariant === 'compact' ? sz.item : sz.btn,
            isPills && 'rounded-full',
          )}
        >
          {effectiveVariant !== 'compact' && <span>下一页</span>}
          <ChevronRight size={14} className="transition-transform duration-150 group-hover:translate-x-0.5" />
        </button>

        {showFirstLast && (
          <button
            type="button"
            disabled={disabled || current >= safeCount}
            onClick={() => onPageChange(safeCount)}
            aria-label="最后一页"
            className={cn(
              'group inline-flex items-center justify-center border border-line bg-surface text-fg-secondary shadow-tk-xs transition-all duration-150 hover:border-line-strong hover:bg-subtle hover:text-fg active:scale-95 disabled:opacity-40 disabled:active:scale-100',
              sz.item,
              isPills && 'rounded-full',
            )}
          >
            <ChevronsRight size={14} className="transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        )}
      </div>

      {!isCompact && (showQuickJumper || (pageSizeOptions && pageSizeOptions.length > 0 && onPageSizeChange)) && (
        <div className="flex flex-wrap items-center gap-2.5">
          {pageSizeOptions && pageSizeOptions.length > 0 && onPageSizeChange && (
            <label className={cn('inline-flex items-center gap-1.5 text-fg-muted', sz.text)}>
              <span>每页</span>
              <select
                disabled={disabled}
                value={pageSize ?? pageSizeOptions[0]}
                onChange={(e) => onPageSizeChange(Number(e.target.value))}
                className={cn(
                  'border border-line-strong bg-surface px-2 font-mono font-medium text-fg outline-none transition focus:border-brand',
                  sz.btn,
                )}
              >
                {pageSizeOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt} 条
                  </option>
                ))}
              </select>
            </label>
          )}

          {showQuickJumper && (
            <div className={cn('inline-flex items-center gap-1.5 text-fg-muted', sz.text)}>
              <span>跳至</span>
              <input
                type="number"
                disabled={disabled}
                min={1}
                max={safeCount}
                value={jump}
                aria-label="跳转到页码"
                onChange={(e) => setJump(e.target.value)}
                onKeyDown={(e) => {
                  if (isImeComposing(e)) return;
                  if (e.key === 'Enter') submitJump();
                }}
                className={cn(
                  'border border-line-strong bg-surface px-1.5 text-center font-mono font-semibold tabular-nums text-fg outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none',
                  sz.input,
                )}
              />
              <span>页</span>
              <button
                type="button"
                disabled={disabled}
                onClick={submitJump}
                className={cn(
                  'inline-flex items-center justify-center border border-line bg-subtle font-semibold text-brand transition hover:border-brand/40 hover:bg-brand-soft dark:hover:bg-brand/15',
                  sz.btn,
                )}
              >
                确定
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
