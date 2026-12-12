import {
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { Check, Copy, GripHorizontal, GripVertical } from 'lucide-react';
import { cn } from '../lib/cn';

/* ---------- Divider ---------- */
export interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
  dashed?: boolean;
  gradient?: boolean;
  label?: ReactNode;
  labelAlign?: 'left' | 'center' | 'right';
}

export function Divider({
  orientation = 'horizontal',
  dashed = false,
  gradient = false,
  label,
  labelAlign = 'center',
  className,
  ...props
}: DividerProps) {
  if (orientation === 'vertical') {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={cn(
          'mx-1 inline-block h-4 self-center border-l',
          dashed ? 'border-dashed border-line-strong' : 'border-line',
          className,
        )}
        {...props}
      />
    );
  }

  if (!label) {
    return (
      <div
        role="separator"
        aria-orientation="horizontal"
        className={cn(
          'my-3 w-full',
          gradient
            ? 'h-px bg-gradient-to-r from-transparent via-line-strong to-transparent'
            : cn('border-t', dashed ? 'border-dashed border-line-strong' : 'border-line'),
          className,
        )}
        {...props}
      />
    );
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      className={cn('my-3 flex w-full items-center gap-3', className)}
      {...props}
    >
      <span
        className={cn(
          'h-px border-t',
          dashed ? 'border-dashed border-line-strong' : 'border-line',
          labelAlign === 'left' ? 'w-6 shrink-0' : 'flex-1',
        )}
      />
      <span className="shrink-0 text-xs font-semibold text-fg-muted">{label}</span>
      <span
        className={cn(
          'h-px border-t',
          dashed ? 'border-dashed border-line-strong' : 'border-line',
          labelAlign === 'right' ? 'w-6 shrink-0' : 'flex-1',
        )}
      />
    </div>
  );
}

/* ---------- Splitter (可拖拽双栏分隔面板，绘界/墨格/序格工作台核心组件) ---------- */
export interface SplitterProps {
  direction?: 'horizontal' | 'vertical';
  defaultRatio?: number;
  minRatio?: number;
  maxRatio?: number;
  primary: ReactNode;
  secondary: ReactNode;
  onRatioChange?: (ratio: number) => void;
  className?: string;
}

export function Splitter({
  direction = 'horizontal',
  defaultRatio = 42,
  minRatio = 18,
  maxRatio = 82,
  primary,
  secondary,
  onRatioChange,
  className,
}: SplitterProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [ratio, setRatio] = useState(defaultRatio);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: MouseEvent) => {
      const box = containerRef.current?.getBoundingClientRect();
      if (!box) return;
      const raw =
        direction === 'horizontal'
          ? ((e.clientX - box.left) / box.width) * 100
          : ((e.clientY - box.top) / box.height) * 100;
      const clamped = Math.min(maxRatio, Math.max(minRatio, Math.round(raw * 10) / 10));
      setRatio(clamped);
      onRatioChange?.(clamped);
    };
    const onUp = () => setDragging(false);
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
    document.body.style.userSelect = 'none';
    document.body.style.cursor = direction === 'horizontal' ? 'col-resize' : 'row-resize';
    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      document.body.style.userSelect = '';
      document.body.style.cursor = '';
    };
  }, [direction, dragging, maxRatio, minRatio, onRatioChange]);

  const isHorizontal = direction === 'horizontal';

  return (
    <div
      ref={containerRef}
      className={cn(
        'tk-surface relative flex overflow-hidden rounded-2xl',
        isHorizontal ? 'flex-row' : 'flex-col',
        className,
      )}
    >
      <div
        style={isHorizontal ? { width: `${ratio}%` } : { height: `${ratio}%` }}
        className="min-h-0 min-w-0 shrink-0 overflow-auto tk-scrollbar"
      >
        {primary}
      </div>

      <div
        role="separator"
        tabIndex={0}
        aria-orientation={isHorizontal ? 'vertical' : 'horizontal'}
        aria-valuenow={Math.round(ratio)}
        aria-valuemin={minRatio}
        aria-valuemax={maxRatio}
        title="拖拽调节面板比例，双击重置"
        onMouseDown={() => setDragging(true)}
        onDoubleClick={() => {
          setRatio(defaultRatio);
          onRatioChange?.(defaultRatio);
        }}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 10 : 2;
          if (
            (isHorizontal && e.key === 'ArrowLeft') ||
            (!isHorizontal && e.key === 'ArrowUp')
          ) {
            e.preventDefault();
            const next = Math.max(minRatio, ratio - step);
            setRatio(next);
            onRatioChange?.(next);
          } else if (
            (isHorizontal && e.key === 'ArrowRight') ||
            (!isHorizontal && e.key === 'ArrowDown')
          ) {
            e.preventDefault();
            const next = Math.min(maxRatio, ratio + step);
            setRatio(next);
            onRatioChange?.(next);
          }
        }}
        className={cn(
          'group relative z-10 flex shrink-0 select-none items-center justify-center bg-subtle transition-colors',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40',
          isHorizontal
            ? 'w-2 cursor-col-resize border-x border-line hover:bg-brand/10'
            : 'h-2 cursor-row-resize border-y border-line hover:bg-brand/10',
          dragging && 'bg-brand/15',
        )}
      >
        <span
          className={cn(
            'inline-flex items-center justify-center text-fg-dim transition group-hover:text-brand',
            dragging && 'text-brand',
          )}
        >
          {isHorizontal ? <GripVertical size={12} /> : <GripHorizontal size={12} />}
        </span>
        {dragging && (
          <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-md bg-brand px-1.5 py-0.5 font-mono text-[10px] font-bold text-brand-foreground shadow-tk-brand">
            {Math.round(ratio)}%
          </span>
        )}
      </div>

      <div className="min-h-0 min-w-0 flex-1 overflow-auto tk-scrollbar">{secondary}</div>
    </div>
  );
}

/* ---------- Kbd (精工机械键帽) ---------- */
export function Kbd({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <kbd
      className={cn(
        'inline-flex h-5 min-w-[20px] items-center justify-center rounded-md border border-line-strong bg-surface px-1.5 font-mono text-[11px] font-semibold text-fg-secondary',
        'shadow-[0_1.5px_0_rgb(var(--tkui-border-strong)),inset_0_1px_0_rgba(255,255,255,0.75)] dark:shadow-[0_1.5px_0_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)]',
        className,
      )}
    >
      {children}
    </kbd>
  );
}

/* ---------- CopyableText (一键复制 Token / ID / 链接) ---------- */
export interface CopyableTextProps {
  text: string;
  displayText?: ReactNode;
  mono?: boolean;
  className?: string;
}

export function CopyableText({
  text,
  displayText,
  mono = true,
  className,
}: CopyableTextProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <span
      className={cn(
        'inline-flex max-w-full items-center gap-1.5 rounded-lg border border-line bg-subtle px-2.5 py-1 text-xs text-fg',
        mono && 'font-mono',
        className,
      )}
    >
      <span className="truncate">{displayText ?? text}</span>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="复制内容"
        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-fg-muted transition hover:bg-muted hover:text-fg"
      >
        {copied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
      </button>
    </span>
  );
}

/* ---------- CodeBlock (带行号、语言角标与一键复制的代码展示块) ---------- */
export interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
  highlightLines?: number[];
  className?: string;
}

export function CodeBlock({
  code,
  language = 'tsx',
  filename,
  showLineNumbers = true,
  highlightLines = [],
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const lines = code.replace(/\n$/, '').split('\n');

  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-line bg-slate-950 text-slate-100 shadow-tk-sm dark:shadow-tk-dark-bevel',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b border-slate-800/90 bg-slate-900/90 px-3.5 py-2">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/75" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/75" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/75" />
          </span>
          <span className="ml-1 font-mono text-[11px] font-semibold text-slate-300">
            {filename ?? language}
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(code);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
          }}
          className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-800/80 px-2 py-0.5 text-[11px] font-semibold text-slate-300 transition hover:bg-slate-700 hover:text-white"
        >
          {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
          <span>{copied ? '已复制' : '复制'}</span>
        </button>
      </div>
      <pre className="tk-scrollbar m-0 overflow-x-auto py-3 font-mono text-[12px] leading-6">
        <code>
          {lines.map((line, i) => {
            const lineNo = i + 1;
            const highlighted = highlightLines.includes(lineNo);
            return (
              <div
                key={lineNo}
                className={cn(
                  'flex px-4',
                  highlighted && 'bg-indigo-500/15 border-l-2 border-indigo-400 pl-[14px]',
                )}
              >
                {showLineNumbers && (
                  <span className="mr-4 inline-block w-7 shrink-0 select-none text-right text-slate-600 tabular-nums">
                    {lineNo}
                  </span>
                )}
                <span className="whitespace-pre text-slate-200">{line || ' '}</span>
              </div>
            );
          })}
        </code>
      </pre>
    </div>
  );
}
