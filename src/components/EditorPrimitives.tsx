import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
  type RefObject,
  type SetStateAction,
} from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  Folder,
  FolderOpen,
  GripVertical,
  Keyboard,
  Lock,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  RotateCcw,
  Search,
  Unlock,
  X,
} from 'lucide-react';
import { cn } from '../lib/cn';
import { readPortalTheme, useFloating } from '../lib/useFloating';
import { useEscapeStack } from '../lib/useEscapeStack';
import { Kbd } from './Layout';
import { Dialog } from './Overlay';

/* ─────────────────────────────────────────────────────────────────────────────
 * 1. ZoomControlBar & useWheelZoom
 * ───────────────────────────────────────────────────────────────────────────── */

export const DEFAULT_ZOOM_STEPS = [0.25, 0.35, 0.5, 0.65, 0.75, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2, 2.5, 3];
export const DEFAULT_ZOOM_PRESETS = [0.5, 0.75, 1, 1.25, 1.5, 2];

export function clampZoom(zoom: number, min = 0.25, max = 3): number {
  if (!Number.isFinite(zoom)) return 1;
  return Math.min(max, Math.max(min, Math.round(zoom * 100) / 100));
}

export function stepZoom(current: number, dir: -1 | 1, steps = DEFAULT_ZOOM_STEPS): number {
  const c = clampZoom(current, steps[0], steps[steps.length - 1]);
  if (dir > 0) return steps.find((s) => s > c + 0.015) ?? steps[steps.length - 1];
  for (let i = steps.length - 1; i >= 0; i -= 1) {
    if (steps[i] < c - 0.015) return steps[i];
  }
  return steps[0];
}

export function useWheelZoom(
  containerRef: RefObject<HTMLElement | null>,
  setZoom: Dispatch<SetStateAction<number>>,
  options: { min?: number; max?: number; enabled?: boolean } = {},
) {
  const { min = 0.25, max = 3, enabled = true } = options;
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !enabled) return;
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      event.stopPropagation();
      const rect = el.getBoundingClientRect();
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;
      const startLeft = el.scrollLeft;
      const startTop = el.scrollTop;
      const delta = Math.max(-120, Math.min(120, event.deltaY));
      const factor = Math.exp(-delta * 0.0045);
      setZoom((prev) => {
        const next = clampZoom(prev * factor, min, max);
        if (Math.abs(next - prev) > 0.001 && prev > 0) {
          const ratio = next / prev;
          window.requestAnimationFrame(() => {
            el.scrollLeft = Math.max(0, (startLeft + px) * ratio - px);
            el.scrollTop = Math.max(0, (startTop + py) * ratio - py);
          });
        }
        return next;
      });
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [containerRef, setZoom, min, max, enabled]);
}

export interface ZoomControlBarProps {
  zoom: number;
  onChange: (nextZoom: number) => void;
  min?: number;
  max?: number;
  presets?: number[];
  onFitWidth?: () => void;
  onFitPage?: () => void;
  compact?: boolean;
  className?: string;
}

export function ZoomControlBar({
  zoom,
  onChange,
  min = 0.25,
  max = 3,
  presets = DEFAULT_ZOOM_PRESETS,
  onFitWidth,
  onFitPage,
  compact = false,
  className,
}: ZoomControlBarProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const pos = useFloating({
    open,
    triggerRef,
    floatingRef: menuRef,
    onClose: () => setOpen(false),
    placement: 'top',
    align: 'center',
    minWidth: 168,
    offset: 8,
    estimatedHeight: 240,
  });
  const portalTheme = open ? readPortalTheme(triggerRef.current) : { isDark: false, themeStyle: {} };

  useEscapeStack(open, () => setOpen(false), 75);

  const pct = Math.round(clampZoom(zoom, min, max) * 100);
  const btnCls = cn(
    'inline-flex items-center justify-center rounded-md text-fg-secondary transition-colors hover:bg-subtle hover:text-fg disabled:cursor-not-allowed disabled:opacity-40',
    compact ? 'h-5 w-5' : 'h-7 w-7',
  );

  return (
    <div
      className={cn(
        'inline-flex items-center gap-0.5 rounded-lg border border-line bg-surface px-1 text-fg',
        compact ? 'h-6 text-[11px]' : 'h-8 text-[12px] shadow-tk-xs',
        className,
      )}
    >
      <button
        type="button"
        title="缩小"
        aria-label="缩小"
        disabled={zoom <= min + 0.005}
        onClick={() => onChange(clampZoom(stepZoom(zoom, -1), min, max))}
        className={btnCls}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>

      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-label="缩放比例预设"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'inline-flex items-center justify-center gap-1 rounded-md px-1.5 font-mono font-medium tabular-nums text-fg transition-colors hover:bg-subtle',
          compact ? 'h-5 min-w-[46px] text-[11px]' : 'h-7 min-w-[56px] text-[12px]',
        )}
      >
        <span>{pct}%</span>
        <ChevronDown className={cn('h-3 w-3 text-fg-muted transition-transform', open && 'rotate-180')} />
      </button>

      <button
        type="button"
        title="放大"
        aria-label="放大"
        disabled={zoom >= max - 0.005}
        onClick={() => onChange(clampZoom(stepZoom(zoom, 1), min, max))}
        className={btnCls}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>

      {(onFitPage || onFitWidth) && (
        <>
          <span className="mx-0.5 h-3.5 w-px bg-line" />
          {onFitWidth && (
            <button type="button" title="适应宽度" aria-label="适应宽度" onClick={onFitWidth} className={btnCls}>
              <Minimize2 className="h-3.5 w-3.5" />
            </button>
          )}
          {onFitPage && (
            <button type="button" title="适应整页" aria-label="适应整页" onClick={onFitPage} className={btnCls}>
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          )}
        </>
      )}

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className={cn(portalTheme.isDark && 'dark')} style={portalTheme.themeStyle}>
            <div
              ref={menuRef}
              style={{
                position: 'fixed',
                top: pos.top,
                left: pos.left,
                minWidth: 168,
                zIndex: 1200,
                visibility: pos.ready ? 'visible' : 'hidden',
              }}
              className={cn(
                'rounded-xl border border-line bg-elevated p-1.5 shadow-tk-lg',
                pos.placement === 'top' ? 'origin-bottom animate-tk-menu-in-up' : 'origin-top animate-tk-menu-in',
              )}
            >
              {presets.map((preset) => {
                const active = Math.abs(preset - zoom) < 0.02;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      onChange(clampZoom(preset, min, max));
                      setOpen(false);
                    }}
                    className={cn(
                      'flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 font-mono text-[12px] transition-colors',
                      active
                        ? 'bg-brand-soft font-semibold text-brand'
                        : 'text-fg hover:bg-subtle',
                    )}
                  >
                    <span>{Math.round(preset * 100)}%</span>
                    {preset === 1 && <span className="font-sans text-[10.5px] text-fg-muted">原始大小</span>}
                  </button>
                );
              })}
              {(onFitWidth || onFitPage) && <div className="my-1 h-px bg-line" />}
              {onFitWidth && (
                <button
                  type="button"
                  onClick={() => {
                    onFitWidth();
                    setOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[12px] text-fg hover:bg-subtle"
                >
                  <span>适应宽度</span>
                  <span className="font-mono text-[10px] text-fg-muted">Shift+1</span>
                </button>
              )}
              {onFitPage && (
                <button
                  type="button"
                  onClick={() => {
                    onFitPage();
                    setOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[12px] text-fg hover:bg-subtle"
                >
                  <span>适应整页</span>
                  <span className="font-mono text-[10px] text-fg-muted">Ctrl+0</span>
                </button>
              )}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 2. EditorStatusBar (28px standardized editor bottom status bar)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface EditorStatusBarProps {
  left?: ReactNode;
  center?: ReactNode;
  right?: ReactNode;
  className?: string;
}

export function EditorStatusBar({ left, center, right, className }: EditorStatusBarProps) {
  return (
    <div
      className={cn(
        'flex h-7 w-full shrink-0 items-center justify-between gap-2 overflow-hidden border-t border-line bg-surface px-2.5 text-[11px] text-fg-secondary select-none sm:gap-3 sm:px-3',
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden sm:gap-2.5">{left}</div>
      {center && <div className="hidden min-w-0 items-center gap-2 md:flex">{center}</div>}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">{right}</div>
    </div>
  );
}

export interface StatusBarItemProps {
  icon?: ReactNode;
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
  title?: string;
  className?: string;
}

export function StatusBarItem({ icon, children, active, onClick, title, className }: StatusBarItemProps) {
  const baseCls = cn(
    'inline-flex h-5 items-center gap-1 rounded px-1.5 text-[11px] tabular-nums transition-colors',
    active ? 'bg-brand-soft font-medium text-brand' : 'text-fg-secondary',
    onClick && !active && 'cursor-pointer hover:bg-subtle hover:text-fg',
    className,
  );
  if (onClick) {
    return (
      <button type="button" title={title} onClick={onClick} className={baseCls}>
        {icon}
        <span>{children}</span>
      </button>
    );
  }
  return (
    <span title={title} className={baseCls}>
      {icon}
      <span>{children}</span>
    </span>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 3. ProSlider (Precision inspector slider: bipolar zero, gradient tracks, scrub, dblclick reset)
 * ───────────────────────────────────────────────────────────────────────────── */

export type ProSliderTrackStyle = 'default' | 'temperature' | 'tint' | 'saturation' | 'exposure' | 'hue';

const PRO_TRACK_GRADIENTS: Record<ProSliderTrackStyle, string | undefined> = {
  default: undefined,
  temperature: 'linear-gradient(90deg, #3b82f6 0%, #94a3b8 50%, #f59e0b 100%)',
  tint: 'linear-gradient(90deg, #22c55e 0%, #94a3b8 50%, #ec4899 100%)',
  saturation: 'linear-gradient(90deg, #64748b 0%, #38bdf8 50%, #f43f5e 100%)',
  exposure: 'linear-gradient(90deg, #0f172a 0%, #64748b 50%, #f8fafc 100%)',
  hue: 'linear-gradient(90deg, #ef4444 0%, #eab308 17%, #22c55e 33%, #06b6d4 50%, #3b82f6 67%, #a855f7 83%, #ef4444 100%)',
};

export interface ProSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  defaultValue?: number;
  unit?: string;
  decimals?: number;
  trackStyle?: ProSliderTrackStyle;
  disabled?: boolean;
  formatValue?: (v: number) => string;
  onChange: (value: number) => void;
  onCommit?: (value: number) => void;
  className?: string;
}

export function ProSlider({
  label,
  value,
  min,
  max,
  step = 1,
  defaultValue = 0,
  unit = '',
  decimals,
  trackStyle = 'default',
  disabled = false,
  formatValue,
  onChange,
  onCommit,
  className,
}: ProSliderProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const scrubRef = useRef<{ startX: number; startVal: number; moved: boolean } | null>(null);

  const clamped = Math.max(min, Math.min(max, Number.isFinite(value) ? value : defaultValue));
  const span = Math.max(1e-6, max - min);
  const pct = ((clamped - min) / span) * 100;
  const isBipolar = min < 0 && max > 0;
  const zeroPct = isBipolar ? ((0 - min) / span) * 100 : 0;
  const inferredDecimals = decimals ?? (step < 0.1 ? 2 : step < 1 ? 1 : 0);
  const formatted = formatValue
    ? formatValue(clamped)
    : `${isBipolar && clamped > 0 ? '+' : ''}${clamped.toFixed(inferredDecimals)}${unit}`;

  const snap = (raw: number) => {
    const c = Math.max(min, Math.min(max, raw));
    return Number((Math.round(c / step) * step).toFixed(4));
  };

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const commitDraft = () => {
    setEditing(false);
    const parsed = Number.parseFloat(draft.replace(/[^\d.+-]/g, ''));
    if (Number.isFinite(parsed)) {
      const next = snap(parsed);
      onChange(next);
      onCommit?.(next);
    }
  };

  const resetDefault = () => {
    if (disabled) return;
    const next = snap(defaultValue);
    onChange(next);
    onCommit?.(next);
  };

  const startLabelScrub = (event: React.PointerEvent<HTMLSpanElement>) => {
    if (disabled) return;
    const el = event.currentTarget;
    el.setPointerCapture(event.pointerId);
    scrubRef.current = { startX: event.clientX, startVal: clamped, moved: false };
    const onMove = (ev: PointerEvent) => {
      const st = scrubRef.current;
      if (!st) return;
      const dx = ev.clientX - st.startX;
      if (Math.abs(dx) > 2) st.moved = true;
      if (!st.moved) return;
      const sensitivity = ev.shiftKey ? 0.25 : 1;
      const next = snap(st.startVal + (dx / 160) * span * sensitivity);
      onChange(next);
    };
    const onUp = () => {
      const st = scrubRef.current;
      scrubRef.current = null;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      if (st?.moved) onCommit?.(clamped);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const gradient = PRO_TRACK_GRADIENTS[trackStyle];
  const isModified = Math.abs(clamped - defaultValue) > step / 10;

  return (
    <div className={cn('flex flex-col gap-1.5 select-none', disabled && 'opacity-50', className)}>
      <div className="flex items-center justify-between gap-2 text-[12px]">
        <span
          onPointerDown={startLabelScrub}
          onDoubleClick={resetDefault}
          title="左右拖拽微调（按住 Shift 精细调节），双击恢复默认"
          className={cn(
            'truncate font-medium text-fg-secondary transition-colors',
            !disabled && 'cursor-ew-resize hover:text-fg',
          )}
        >
          {label}
        </span>
        <div className="flex items-center gap-1">
          {isModified && !disabled && (
            <button
              type="button"
              title="恢复默认值"
              aria-label={`重置${label}`}
              onClick={resetDefault}
              className="inline-flex h-4 w-4 items-center justify-center rounded text-fg-muted transition-colors hover:bg-subtle hover:text-brand"
            >
              <RotateCcw className="h-2.5 w-2.5" />
            </button>
          )}
          {editing ? (
            <input
              ref={inputRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={commitDraft}
              onKeyDown={(e) => {
                if (e.key === 'Enter') commitDraft();
                if (e.key === 'Escape') setEditing(false);
              }}
              className="h-5 w-16 rounded border border-brand bg-surface px-1.5 text-right font-mono text-[11px] text-fg outline-none"
            />
          ) : (
            <button
              type="button"
              disabled={disabled}
              onClick={() => {
                setDraft(String(clamped));
                setEditing(true);
              }}
              onDoubleClick={resetDefault}
              className="rounded px-1 py-0.5 font-mono text-[11px] tabular-nums text-fg transition-colors hover:bg-subtle"
            >
              {formatted}
            </button>
          )}
        </div>
      </div>

      <div className="relative flex h-4 items-center">
        <div
          className="relative h-1.5 w-full overflow-hidden rounded-full bg-subtle"
          style={gradient ? { background: gradient } : undefined}
        >
          {!gradient && (
            <div
              className="absolute top-0 bottom-0 rounded-full bg-brand"
              style={
                isBipolar
                  ? { left: `${Math.min(zeroPct, pct)}%`, width: `${Math.abs(pct - zeroPct)}%` }
                  : { left: 0, width: `${pct}%` }
              }
            />
          )}
          {isBipolar && (
            <span
              className="pointer-events-none absolute top-0 bottom-0 w-px bg-fg/40"
              style={{ left: `${zeroPct}%` }}
            />
          )}
        </div>

        <span
          className="pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-white shadow-tk-xs transition-transform"
          style={{ left: `${pct}%` }}
        />

        <input
          type="range"
          aria-label={label}
          disabled={disabled}
          min={min}
          max={max}
          step={step}
          value={clamped}
          onChange={(e) => onChange(Number(e.target.value))}
          onMouseUp={(e) => onCommit?.(Number(e.currentTarget.value))}
          onTouchEnd={(e) => onCommit?.(Number(e.currentTarget.value))}
          onDoubleClick={resetDefault}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
        />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 4. FindBar (Inline Ctrl+F search & locate bar)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface FindBarProps {
  open: boolean;
  query: string;
  onQueryChange: (next: string) => void;
  totalMatches: number;
  activeIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  placeholder?: string;
  caseSensitive?: boolean;
  onToggleCaseSensitive?: () => void;
  testId?: string;
  inputTestId?: string;
  counterTestId?: string;
  className?: string;
}

export function FindBar({
  open,
  query,
  onQueryChange,
  totalMatches,
  activeIndex,
  onPrev,
  onNext,
  onClose,
  placeholder = '查找节点、文本或属性...',
  caseSensitive,
  onToggleCaseSensitive,
  testId,
  inputTestId,
  counterTestId,
  className,
}: FindBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEscapeStack(open, onClose, 70);

  useEffect(() => {
    if (open) {
      window.requestAnimationFrame(() => {
        inputRef.current?.focus();
        inputRef.current?.select();
      });
    }
  }, [open]);

  if (!open) return null;

  const hasQuery = query.trim().length > 0;
  const counterText = !hasQuery
    ? ''
    : totalMatches === 0
      ? '无结果'
      : `${Math.min(activeIndex + 1, totalMatches)} / ${totalMatches}`;

  return (
    <div
      role="search"
      data-testid={testId}
      onPointerDown={(e) => e.stopPropagation()}
      onDoubleClick={(e) => e.stopPropagation()}
      className={cn(
        'inline-flex items-center gap-1 rounded-xl border border-line bg-elevated/95 px-2.5 py-1.5 shadow-tk-lg backdrop-blur-md animate-tk-menu-in',
        className,
      )}
    >
      <Search className="h-3.5 w-3.5 shrink-0 text-fg-muted" />
      <input
        ref={inputRef}
        type="text"
        data-testid={inputTestId}
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing) return;
          if (e.key === 'Enter') {
            e.preventDefault();
            if (e.shiftKey) onPrev();
            else onNext();
          } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            onNext();
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            onPrev();
          }
        }}
        placeholder={placeholder}
        className="w-44 bg-transparent text-[12.5px] text-fg placeholder:text-fg-muted focus:outline-none sm:w-52"
      />
      {counterText && (
        <span
          data-testid={counterTestId}
          className={cn(
            'shrink-0 px-1 font-mono text-[11px] tabular-nums',
            totalMatches === 0 ? 'text-rose-600 dark:text-rose-400' : 'text-fg-muted',
          )}
        >
          {counterText}
        </span>
      )}
      {onToggleCaseSensitive && (
        <button
          type="button"
          title="区分大小写"
          aria-pressed={caseSensitive}
          onClick={onToggleCaseSensitive}
          className={cn(
            'inline-flex h-6 w-6 items-center justify-center rounded-md font-mono text-[11px] font-semibold transition-colors',
            caseSensitive
              ? 'bg-brand-soft text-brand'
              : 'text-fg-muted hover:bg-subtle hover:text-fg',
          )}
        >
          Aa
        </button>
      )}
      <span className="mx-0.5 h-3.5 w-px bg-line" />
      <button
        type="button"
        title="上一个 (Shift+Enter)"
        aria-label="上一个匹配项"
        disabled={totalMatches === 0}
        onClick={onPrev}
        className="inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-secondary transition-colors hover:bg-subtle hover:text-fg disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronUp className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        title="下一个 (Enter)"
        aria-label="下一个匹配项"
        disabled={totalMatches === 0}
        onClick={onNext}
        className="inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-secondary transition-colors hover:bg-subtle hover:text-fg disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronDown className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        title="关闭 (Esc)"
        aria-label="关闭查找栏"
        onClick={onClose}
        className="inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-subtle hover:text-fg"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 5. ShortcutsModal (Categorized keyboard shortcuts modal)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface ShortcutEntry {
  keys: string[];
  label: string;
  separator?: string;
}

export interface ShortcutCategory {
  title: string;
  items: ShortcutEntry[];
}

export interface ShortcutsModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  categories: ShortcutCategory[];
  headerExtra?: ReactNode;
}

export function ShortcutsModal({
  open,
  onClose,
  title = '快捷键速查表',
  description = '掌握高频键盘操作，大幅提升画布与工作台编辑效率。',
  categories,
  headerExtra,
}: ShortcutsModalProps) {
  return (
    <Dialog open={open} onOpenChange={(next) => { if (!next) onClose(); }} title={title} description={description} size="lg">

      <div className="space-y-4">
        {headerExtra && (
          <div className="rounded-xl border border-line bg-subtle/60 px-3.5 py-2.5">
            {headerExtra}
          </div>
        )}
        <div className="grid gap-4 md:grid-cols-2">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="rounded-xl border border-line bg-surface p-3.5"
            >
              <div className="mb-2.5 flex items-center gap-1.5 text-[12px] font-semibold text-brand">
                <Keyboard className="h-3.5 w-3.5" />
                <span>{cat.title}</span>
              </div>
              <div className="space-y-1.5">
                {cat.items.map((item) => (
                  <div
                    key={`${cat.title}-${item.label}`}
                    className="flex items-center justify-between gap-3 rounded-lg px-1.5 py-1 text-[12.5px] transition-colors hover:bg-subtle/70"
                  >
                    <span className="text-fg-secondary">{item.label}</span>
                    <span className="inline-flex shrink-0 items-center gap-1">
                      {item.keys.map((key, idx) => (
                        <span key={`${key}-${idx}`} className="inline-flex items-center gap-1">
                          {idx > 0 && (
                            <span className="text-[10px] text-fg-muted">
                              {item.separator ?? '+'}
                            </span>
                          )}
                          <Kbd>{key}</Kbd>
                        </span>
                      ))}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Dialog>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 6. PropertySection & PropertyRow (Right inspector collapsible section)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface PropertySectionProps {
  title: string;
  icon?: ReactNode;
  extra?: ReactNode;
  defaultOpen?: boolean;
  collapsible?: boolean;
  children: ReactNode;
  className?: string;
}

export function PropertySection({
  title,
  icon,
  extra,
  defaultOpen = true,
  collapsible = true,
  children,
  className,
}: PropertySectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className={cn('border-b border-line last:border-b-0', className)}>
      <div className="flex items-center justify-between gap-2 px-3 py-2">
        <button
          type="button"
          disabled={!collapsible}
          onClick={() => collapsible && setOpen((v) => !v)}
          className={cn(
            'flex min-w-0 flex-1 items-center gap-1.5 text-left text-[12px] font-semibold text-fg',
            collapsible ? 'cursor-pointer' : 'cursor-default',
          )}
        >
          {collapsible && (
            <ChevronRight
              className={cn('h-3.5 w-3.5 shrink-0 text-fg-muted transition-transform duration-200', open && 'rotate-90')}
            />
          )}
          {icon && <span className="shrink-0 text-fg-muted">{icon}</span>}
          <span className="truncate">{title}</span>
        </button>
        {extra && <div className="flex shrink-0 items-center gap-1">{extra}</div>}
      </div>
      {open && <div className="space-y-2.5 px-3 pb-3 pt-0.5">{children}</div>}
    </section>
  );
}

export interface PropertyRowProps {
  label: string;
  children: ReactNode;
  className?: string;
}

export function PropertyRow({ label, children, className }: PropertyRowProps) {
  return (
    <div className={cn('grid grid-cols-[76px_minmax(0,1fr)] items-center gap-2', className)}>
      <span className="truncate text-[12px] text-fg-secondary">{label}</span>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 7. LayerTree (Editor layer / outline panel with eye, lock, filter, reorder)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface LayerItem {
  id: string;
  name: string;
  type?: string;
  icon?: ReactNode;
  thumbnail?: ReactNode;
  visible?: boolean;
  locked?: boolean;
  meta?: string;
  children?: LayerItem[];
}

export interface LayerTreeProps {
  items: LayerItem[];
  selectedIds: string[];
  onSelect: (ids: string[]) => void;
  onToggleVisible?: (id: string) => void;
  onToggleLock?: (id: string) => void;
  onReorder?: (dragId: string, targetId: string) => void;
  onContextMenu?: (event: React.MouseEvent, item: LayerItem) => void;
  searchable?: boolean;
  filterOptions?: Array<{ value: string; label: string }>;
  emptyText?: string;
  className?: string;
}

function filterLayerTree(items: LayerItem[], query: string, typeFilter: string): LayerItem[] {
  const q = query.trim().toLowerCase();
  const walk = (nodes: LayerItem[]): LayerItem[] => {
    const out: LayerItem[] = [];
    for (const node of nodes) {
      const children = node.children ? walk(node.children) : undefined;
      const matchesQuery = !q || node.name.toLowerCase().includes(q) || (node.meta?.toLowerCase().includes(q) ?? false);
      const matchesType = typeFilter === 'all' || node.type === typeFilter;
      if ((matchesQuery && matchesType) || (children && children.length > 0)) {
        out.push({ ...node, children });
      }
    }
    return out;
  };
  return walk(items);
}

export function LayerTree({
  items,
  selectedIds,
  onSelect,
  onToggleVisible,
  onToggleLock,
  onReorder,
  onContextMenu,
  searchable = true,
  filterOptions,
  emptyText = '暂无图层',
  className,
}: LayerTreeProps) {
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {};
    const init = (nodes: LayerItem[]) => {
      for (const n of nodes) {
        if (n.children?.length) {
          map[n.id] = true;
          init(n.children);
        }
      }
    };
    init(items);
    return map;
  });
  const [dragId, setDragId] = useState<string | null>(null);
  const [dropTargetId, setDropTargetId] = useState<string | null>(null);

  const visibleItems = useMemo(
    () => filterLayerTree(items, query, typeFilter),
    [items, query, typeFilter],
  );

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const handleRowSelect = (event: React.MouseEvent, id: string) => {
    if (event.metaKey || event.ctrlKey) {
      const next = selectedSet.has(id)
        ? selectedIds.filter((x) => x !== id)
        : [...selectedIds, id];
      onSelect(next);
    } else {
      onSelect([id]);
    }
  };

  const renderNodes = (nodes: LayerItem[], depth = 0): ReactNode =>
    nodes.map((item) => {
      const hasChildren = Boolean(item.children?.length);
      const isOpen = expanded[item.id] ?? true;
      const isSelected = selectedSet.has(item.id);
      const isHidden = item.visible === false;
      const isLocked = item.locked === true;

      return (
        <div key={item.id}>
          <div
            role="treeitem"
            aria-selected={isSelected}
            draggable={Boolean(onReorder)}
            onDragStart={() => setDragId(item.id)}
            onDragOver={(e) => {
              if (!onReorder || !dragId || dragId === item.id) return;
              e.preventDefault();
              setDropTargetId(item.id);
            }}
            onDragLeave={() => {
              if (dropTargetId === item.id) setDropTargetId(null);
            }}
            onDrop={(e) => {
              e.preventDefault();
              if (onReorder && dragId && dragId !== item.id) {
                onReorder(dragId, item.id);
              }
              setDragId(null);
              setDropTargetId(null);
            }}
            onDragEnd={() => {
              setDragId(null);
              setDropTargetId(null);
            }}
            onClick={(e) => handleRowSelect(e, item.id)}
            onContextMenu={(e) => onContextMenu?.(e, item)}
            style={{ paddingLeft: 8 + depth * 14 }}
            className={cn(
              'group flex h-8 cursor-pointer items-center gap-1.5 rounded-lg pr-1.5 text-[12px] transition-colors select-none',
              isSelected
                ? 'bg-brand-soft font-medium text-brand'
                : 'text-fg hover:bg-subtle',
              isHidden && 'opacity-50',
              dropTargetId === item.id && 'ring-1 ring-brand',

            )}
          >
            {onReorder && (
              <GripVertical className="h-3 w-3 shrink-0 text-fg-muted opacity-0 transition-opacity group-hover:opacity-70" />
            )}

            {hasChildren ? (
              <button
                type="button"
                aria-label={isOpen ? '折叠图层组' : '展开图层组'}
                onClick={(e) => {
                  e.stopPropagation();
                  setExpanded((prev) => ({ ...prev, [item.id]: !isOpen }));
                }}
                className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded text-fg-muted hover:text-fg"
              >
                <ChevronRight className={cn('h-3 w-3 transition-transform', isOpen && 'rotate-90')} />
              </button>
            ) : (
              <span className="h-4 w-4 shrink-0" />
            )}

            {item.thumbnail ? (
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded border border-line bg-subtle">
                {item.thumbnail}
              </span>
            ) : (
              <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center text-fg-muted">
                {item.icon ?? (hasChildren ? (isOpen ? <FolderOpen className="h-3.5 w-3.5" /> : <Folder className="h-3.5 w-3.5" />) : null)}
              </span>
            )}

            <span className="min-w-0 flex-1 truncate">{item.name}</span>

            {item.meta && (
              <span className="hidden shrink-0 font-mono text-[10px] text-fg-muted group-hover:hidden sm:inline">
                {item.meta}
              </span>
            )}

            <div className="flex shrink-0 items-center gap-0.5">
              {onToggleLock && (
                <button
                  type="button"
                  title={isLocked ? '解锁图层' : '锁定图层'}
                  aria-label={isLocked ? '解锁图层' : '锁定图层'}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleLock(item.id);
                  }}
                  className={cn(
                    'inline-flex h-5 w-5 items-center justify-center rounded transition-opacity hover:bg-surface',
                    isLocked ? 'text-amber-500 opacity-100' : 'text-fg-muted opacity-0 group-hover:opacity-100',
                  )}
                >
                  {isLocked ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
                </button>
              )}
              {onToggleVisible && (
                <button
                  type="button"
                  title={isHidden ? '显示图层' : '隐藏图层'}
                  aria-label={isHidden ? '显示图层' : '隐藏图层'}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleVisible(item.id);
                  }}
                  className={cn(
                    'inline-flex h-5 w-5 items-center justify-center rounded transition-opacity hover:bg-surface',
                    isHidden ? 'text-fg-muted opacity-100' : 'text-fg-muted opacity-0 group-hover:opacity-100',
                  )}
                >
                  {isHidden ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                </button>
              )}
            </div>
          </div>
          {hasChildren && isOpen && renderNodes(item.children!, depth + 1)}
        </div>
      );
    });

  return (
    <div className={cn('flex flex-col rounded-xl border border-line bg-surface', className)}>
      {(searchable || filterOptions?.length) && (
        <div className="space-y-2 border-b border-line p-2">
          {searchable && (
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fg-muted" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索图层或节点..."
                className="h-7 w-full rounded-lg border border-line bg-canvas pl-7 pr-2 text-[12px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
              />
            </div>
          )}
          {filterOptions && filterOptions.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {filterOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setTypeFilter(opt.value)}
                  className={cn(
                    'rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors',
                    typeFilter === opt.value
                      ? 'bg-brand-soft text-brand'
                      : 'text-fg-muted hover:bg-subtle hover:text-fg',
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div role="tree" className="max-h-72 space-y-0.5 overflow-y-auto p-1.5">
        {visibleItems.length > 0 ? (
          renderNodes(visibleItems)
        ) : (
          <div className="py-6 text-center text-[12px] text-fg-muted">{emptyText}</div>
        )}
      </div>
    </div>
  );
}
