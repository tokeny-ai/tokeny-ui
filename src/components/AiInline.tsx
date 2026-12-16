import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
} from 'react';
import {
  AlertCircle,
  ArrowRight,
  Brain,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  LoaderCircle,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { cn } from '../lib/cn';
import type { Size } from '../lib/types';
import { useAiWorkspaceOptional, type AiPendingAction } from '../lib/aiWorkspace';
import { isImeComposing } from '../lib/webPlatform';
import { Badge } from './Badge';
import { Button } from './Button';
import { FloatingSurface } from './FloatingSurface';
import { useTokenyTheme } from './ThemeProvider';

/* ─────────────────────────────────────────────────────────────────────────────
 * 1. AiThoughtChain (Collapsible Reasoning & Tool-Call Execution Timeline)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface AiThoughtStep {
  id: string;
  title: string;
  detail?: string;
  kind?: 'thought' | 'tool' | 'search' | 'write';
  status: 'pending' | 'running' | 'done' | 'error';
  durationMs?: number;
  /** 可选工具入参/出参摘要（折叠或代码等宽展示） */
  payload?: string;
}

export interface AiThoughtChainProps {
  title?: string;
  status?: 'thinking' | 'done' | 'error';
  steps: AiThoughtStep[];
  /** 总耗时（毫秒），可选 */
  durationMs?: number;
  defaultOpen?: boolean;
  className?: string;
  testId?: string;
}

function formatDuration(ms?: number): string | null {
  if (typeof ms !== 'number' || Number.isNaN(ms) || ms < 0) return null;
  if (ms < 1000) return `${Math.round(ms)}ms`;
  return `${(ms / 1000).toFixed(1)}s`;
}

export function AiThoughtChain({
  title,
  status = 'done',
  steps,
  durationMs,
  defaultOpen = false,
  className,
  testId,
}: AiThoughtChainProps) {
  const [open, setOpen] = useState(defaultOpen || status === 'thinking');
  const contentId = useId();

  useEffect(() => {
    if (status === 'thinking') setOpen(true);
  }, [status]);

  const doneCount = steps.filter((s) => s.status === 'done').length;
  const computedTitle =
    title ??
    (status === 'thinking'
      ? 'AI 正在推理与调用工具...'
      : status === 'error'
        ? '执行过程中出现异常'
        : `已完成 ${doneCount}/${steps.length} 个步骤`);

  const totalText = formatDuration(durationMs);

  return (
    <section
      data-slot="ai-thought-chain"
      data-state={open ? 'open' : 'closed'}
      data-status={status}
      data-testid={testId}
      className={cn(
        'overflow-hidden rounded-xl border border-line bg-surface text-fg',
        className,
      )}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-2.5 px-3.5 py-2.5 text-left transition-colors hover:bg-subtle/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/35"
      >
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className={cn(
              'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg',
              status === 'thinking'
                ? 'bg-brand-soft text-brand-text dark:bg-brand/20'
                : status === 'error'
                  ? 'bg-red-500/15 text-red-600 dark:text-red-400'
                  : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
            )}
          >
            {status === 'thinking' ? (
              <LoaderCircle size={13} className="animate-spin" />
            ) : status === 'error' ? (
              <AlertCircle size={13} />
            ) : (
              <Brain size={13} />
            )}
          </span>
          <span className="truncate text-xs font-semibold text-fg">{computedTitle}</span>
          <span className="shrink-0 rounded-md bg-muted px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-fg-muted tabular-nums">
            {doneCount}/{steps.length}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2 text-[11px] text-fg-muted">
          {totalText && (
            <span className="inline-flex items-center gap-1 font-mono tabular-nums">
              <Clock size={11} />
              {totalText}
            </span>
          )}
          <ChevronDown
            size={14}
            className={cn('transition-transform duration-200', open && 'rotate-180')}
          />
        </div>
      </button>

      {open && (
        <div
          id={contentId}
          data-slot="ai-thought-chain-body"
          className="border-t border-line bg-subtle/40 px-3.5 py-2.5"
        >
          <ol className="space-y-2">
            {steps.map((step, idx) => {
              const stepDur = formatDuration(step.durationMs);
              const isLast = idx === steps.length - 1;
              return (
                <li
                  key={step.id}
                  data-slot="ai-thought-step"
                  data-status={step.status}
                  className="relative flex gap-2.5"
                >
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="absolute left-[9px] top-5 bottom-[-10px] w-px bg-line"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'relative z-10 mt-0.5 inline-flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full border bg-surface',
                      step.status === 'done' &&
                        'border-emerald-500/40 text-emerald-600 dark:text-emerald-400',
                      step.status === 'running' &&
                        'border-brand/50 text-brand-text',
                      step.status === 'error' &&
                        'border-red-500/40 text-red-600 dark:text-red-400',
                      step.status === 'pending' && 'border-line text-fg-dim',
                    )}
                  >
                    {step.status === 'done' ? (
                      <Check size={10} strokeWidth={3} />
                    ) : step.status === 'running' ? (
                      <LoaderCircle size={10} className="animate-spin" />
                    ) : step.status === 'error' ? (
                      <X size={10} strokeWidth={3} />
                    ) : step.kind === 'tool' ? (
                      <Wrench size={9} />
                    ) : (
                      <span className="h-1.5 w-1.5 rounded-full bg-fg-dim" />
                    )}
                  </span>

                  <div className="min-w-0 flex-1 pb-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          'truncate text-xs font-medium',
                          step.status === 'pending' ? 'text-fg-muted' : 'text-fg',
                        )}
                      >
                        {step.title}
                      </span>
                      {stepDur && (
                        <span className="shrink-0 font-mono text-[10px] text-fg-dim tabular-nums">
                          {stepDur}
                        </span>
                      )}
                    </div>
                    {step.detail && (
                      <p className="mt-0.5 text-[11px] leading-relaxed text-fg-muted">
                        {step.detail}
                      </p>
                    )}
                    {step.payload && (
                      <pre className="mt-1.5 overflow-x-auto rounded-lg border border-line bg-canvas px-2.5 py-1.5 font-mono text-[10.5px] leading-relaxed text-fg-secondary tk-scrollbar">
                        {step.payload}
                      </pre>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 2. AiDraftHighlight (Clear Provenance & Accept/Revert Wrapper for AI Edits)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface AiDraftHighlightProps {
  /** 是否处于 AI 草稿待确认态 */
  active: boolean;
  /** 来源说明（默认 "AI 建议"） */
  label?: string;
  /** 可选修改前原值摘要，便于对照审阅 */
  previousSummary?: string;
  onAccept?: () => void;
  onReject?: () => void;
  acceptLabel?: string;
  rejectLabel?: string;
  children: ReactNode;
  className?: string;
  testId?: string;
}

export function AiDraftHighlight({
  active,
  label = 'AI 建议',
  previousSummary,
  onAccept,
  onReject,
  acceptLabel = '采纳',
  rejectLabel = '撤回',
  children,
  className,
  testId,
}: AiDraftHighlightProps) {
  if (!active) {
    return (
      <div data-slot="ai-draft-highlight" data-state="confirmed" data-testid={testId} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div
      data-slot="ai-draft-highlight"
      data-state="ai-draft"
      data-testid={testId}
      className={cn(
        'rounded-xl border border-dashed border-brand/60 bg-brand-soft/25 p-2.5 transition-colors dark:border-brand/55 dark:bg-brand/10',
        className,
      )}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-md bg-brand-soft px-1.5 py-0.5 text-[10.5px] font-semibold text-brand-text dark:bg-brand/25">
            <Sparkles size={10} />
            {label}
          </span>
          {previousSummary && (
            <span className="truncate text-[11px] text-fg-muted line-through">
              {previousSummary}
            </span>
          )}
        </div>
        {(onAccept || onReject) && (
          <div className="flex shrink-0 items-center gap-1">
            {onReject && (
              <button
                type="button"
                data-slot="ai-draft-reject"
                onClick={onReject}
                className="inline-flex h-6 items-center gap-1 rounded-md border border-line bg-surface px-2 text-[11px] font-medium text-fg-secondary transition-colors hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35"
              >
                <RotateCcw size={10} />
                {rejectLabel}
              </button>
            )}
            {onAccept && (
              <button
                type="button"
                data-slot="ai-draft-accept"
                onClick={onAccept}
                className="inline-flex h-6 items-center gap-1 rounded-md px-2 text-[11px] font-semibold text-brand-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 tk-btn-primary"
              >
                <Check size={11} />
                {acceptLabel}
              </button>
            )}
          </div>
        )}
      </div>
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 3. AiGhostInput (Inline Tab-to-Accept Ghost Completion + Natural Language Bar)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface AiGhostInputProps {
  value: string;
  onChange: (value: string) => void;
  /** 跟随在输入文本后方的幽灵补全建议（按 Tab 采纳，Esc 忽略） */
  suggestion?: string;
  onAcceptSuggestion?: (merged: string) => void;
  onSubmit?: (value: string) => void;
  /** 点击右侧 AI 图标触发自定义生成/润色 */
  onAiTrigger?: (value: string) => void;
  aiLabel?: string;
  placeholder?: string;
  loading?: boolean;
  disabled?: boolean;
  size?: Size;
  className?: string;
  testId?: string;
}

const GHOST_SIZES: Record<Size, string> = {
  sm: 'h-tk-sm text-xs',
  md: 'h-tk-md text-[13px]',
  lg: 'h-tk-lg text-sm',
};

export function AiGhostInput({
  value,
  onChange,
  suggestion,
  onAcceptSuggestion,
  onSubmit,
  onAiTrigger,
  aiLabel = 'AI 补全',
  placeholder = '输入自然语言筛选条件或描述，按 Tab 采纳建议...',
  loading = false,
  disabled = false,
  size,
  className,
  testId,
}: AiGhostInputProps) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const [dismissedText, setDismissedText] = useState<string | null>(null);

  const normalizedSuggestion =
    suggestion && dismissedText !== suggestion ? suggestion : '';

  // Compute remaining suffix if suggestion starts with value, otherwise show as appended hint
  const ghostSuffix = (() => {
    if (!normalizedSuggestion) return '';
    if (!value) return normalizedSuggestion;
    if (normalizedSuggestion.toLowerCase().startsWith(value.toLowerCase())) {
      return normalizedSuggestion.slice(value.length);
    }
    return '';
  })();

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (isImeComposing(e)) return;
    if (e.key === 'Tab' && ghostSuffix) {
      e.preventDefault();
      const merged = value + ghostSuffix;
      onChange(merged);
      onAcceptSuggestion?.(merged);
      return;
    }
    if (e.key === 'Escape' && normalizedSuggestion) {
      e.preventDefault();
      setDismissedText(normalizedSuggestion);
      return;
    }
    if (e.key === 'Enter' && onSubmit) {
      e.preventDefault();
      onSubmit(value);
    }
  };

  return (
    <div
      data-slot="ai-ghost-input"
      data-state={loading ? 'loading' : ghostSuffix ? 'suggesting' : 'idle'}
      data-testid={testId}
      className={cn(
        'group flex w-full items-center gap-2 rounded-lg border border-transparent bg-muted px-2.5 transition-colors hover:bg-line/70 focus-within:border-brand focus-within:bg-surface dark:hover:bg-line-strong/45 dark:focus-within:bg-canvas',
        GHOST_SIZES[resolvedSize],
        disabled && 'cursor-not-allowed opacity-55',
        className,
      )}
    >
      <Sparkles
        size={14}
        className={cn(
          'shrink-0 transition-colors',
          loading ? 'text-brand animate-pulse' : 'text-brand/80',
        )}
        aria-hidden="true"
      />

      <div className="relative flex min-w-0 flex-1 items-center overflow-hidden">
        {ghostSuffix && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center whitespace-pre overflow-hidden"
          >
            <span className="invisible">{value}</span>
            <span className="truncate text-fg-dim">{ghostSuffix}</span>
          </div>
        )}
        <input
          type="text"
          value={value}
          disabled={disabled}
          placeholder={ghostSuffix ? '' : placeholder}
          onChange={(e) => {
            setDismissedText(null);
            onChange(e.target.value);
          }}
          onKeyDown={handleKeyDown}
          className="relative z-10 w-full bg-transparent text-fg outline-none placeholder:text-fg-dim"
        />
      </div>

      {ghostSuffix && (
        <button
          type="button"
          tabIndex={-1}
          onClick={() => {
            const merged = value + ghostSuffix;
            onChange(merged);
            onAcceptSuggestion?.(merged);
          }}
          className="shrink-0 rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-[10px] font-semibold text-fg-muted transition-colors hover:border-brand/40 hover:text-brand"
          title="按 Tab 采纳 AI 建议"
        >
          Tab
        </button>
      )}

      {onAiTrigger && (
        <button
          type="button"
          disabled={disabled || loading}
          aria-label={aiLabel}
          onClick={() => onAiTrigger(value)}
          className="inline-flex h-6 shrink-0 items-center gap-1 rounded-md bg-brand-soft px-2 text-[11px] font-semibold text-brand-text transition-colors hover:bg-brand hover:text-brand-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 disabled:opacity-45 dark:bg-brand/20 dark:hover:bg-brand dark:hover:text-brand-foreground"
        >
          {loading ? <LoaderCircle size={11} className="animate-spin" /> : <ArrowRight size={11} />}
          <span>{aiLabel}</span>
        </button>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 4. AiSelectionToolbar (Contextual Floating Action Bar via FloatingSurface)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface AiSelectionAction {
  id: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
  onSelect: () => void;
}

export interface AiSelectionToolbarProps {
  open: boolean;
  onClose: () => void;
  anchorRef: RefObject<HTMLElement | null>;
  actions: AiSelectionAction[];
  /** 可选快捷输入（如“让 AI 改写为更正式语气”） */
  onAsk?: (instruction: string) => void;
  askPlaceholder?: string;
  placement?: 'top' | 'bottom';
  className?: string;
  testId?: string;
}

export function AiSelectionToolbar({
  open,
  onClose,
  anchorRef,
  actions,
  onAsk,
  askPlaceholder = '输入指令让 AI 处理选区...',
  placement = 'top',
  className,
  testId,
}: AiSelectionToolbarProps) {
  const [askOpen, setAskOpen] = useState(false);
  const [instruction, setInstruction] = useState('');
  const floatingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      setAskOpen(false);
      setInstruction('');
    }
  }, [open]);

  const submitAsk = () => {
    const text = instruction.trim();
    if (!text || !onAsk) return;
    onAsk(text);
    setInstruction('');
    setAskOpen(false);
    onClose();
  };

  return (
    <FloatingSurface
      open={open}
      onClose={onClose}
      triggerRef={anchorRef}
      floatingRef={floatingRef}
      placement={placement}
      align="center"
      offset={8}
      popoverMode="auto"
      data-slot="ai-selection-toolbar"
      data-testid={testId}
      className={cn(
        'rounded-xl border border-line bg-elevated p-1.5 text-fg shadow-tk-md dark:shadow-tk-dark-md',
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-1">
        <span
          aria-hidden="true"
          className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-brand-soft text-brand-text dark:bg-brand/25"
        >
          <Sparkles size={13} />
        </span>

        {actions.map((action) => (
          <button
            key={action.id}
            type="button"
            disabled={action.disabled}
            onClick={() => {
              action.onSelect();
              onClose();
            }}
            className="inline-flex h-7 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-fg-secondary transition-colors hover:bg-subtle hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 disabled:cursor-not-allowed disabled:opacity-45"
          >
            {action.icon && <span className="shrink-0 opacity-80">{action.icon}</span>}
            <span>{action.label}</span>
          </button>
        ))}

        {onAsk && (
          <button
            type="button"
            onClick={() => setAskOpen((v) => !v)}
            className={cn(
              'inline-flex h-7 items-center gap-1 rounded-lg px-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
              askOpen
                ? 'bg-brand text-brand-foreground'
                : 'bg-brand-soft/80 text-brand-text hover:bg-brand hover:text-brand-foreground dark:bg-brand/20',
            )}
          >
            <span>自定义指令</span>
          </button>
        )}
      </div>

      {onAsk && askOpen && (
        <div className="mt-1.5 flex items-center gap-1.5 border-t border-line pt-1.5">
          <input
            type="text"
            autoFocus
            value={instruction}
            onChange={(e) => setInstruction(e.target.value)}
            onKeyDown={(e) => {
              if (isImeComposing(e)) return;
              if (e.key === 'Enter') {
                e.preventDefault();
                submitAsk();
              }
            }}
            placeholder={askPlaceholder}
            className="h-7 min-w-[200px] flex-1 rounded-lg border border-line bg-surface px-2.5 text-xs text-fg outline-none placeholder:text-fg-dim focus:border-brand"
          />
          <Button size="sm" variant="primary" disabled={!instruction.trim()} onClick={submitAsk}>
            执行
          </Button>
        </div>
      )}
    </FloatingSurface>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 5. AiApprovalBar (Human-in-the-Loop Batch Action Review & Undo Strip)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface AiApprovalBarProps {
  /** 可选受控待审批列表；缺省时自动订阅 AiWorkspaceProvider.pendingActions */
  items?: AiPendingAction[];
  /** 可选最近已执行记录（用于展示一键撤回按钮）；缺省时自动订阅 AiWorkspaceProvider */
  recentExecutions?: AiPendingAction[];
  onApprove?: (id: string) => void | Promise<void>;
  onReject?: (id: string) => void;
  onApproveAll?: () => void | Promise<void>;
  onRejectAll?: () => void;
  onUndo?: (id: string) => void | Promise<void>;
  className?: string;
  testId?: string;
}

export function AiApprovalBar({
  items: itemsProp,
  recentExecutions: recentProp,
  onApprove: onApproveProp,
  onReject: onRejectProp,
  onApproveAll: onApproveAllProp,
  onRejectAll: onRejectAllProp,
  onUndo: onUndoProp,
  className,
  testId,
}: AiApprovalBarProps) {
  const ws = useAiWorkspaceOptional();
  const items = itemsProp ?? ws?.pendingActions ?? [];
  const recent = recentProp ?? ws?.recentExecutions ?? [];
  const onApprove = onApproveProp ?? ws?.approveAction;
  const onReject = onRejectProp ?? ws?.rejectAction;
  const onApproveAll = onApproveAllProp ?? ws?.approveAll;
  const onRejectAll = onRejectAllProp ?? ws?.rejectAll;
  const onUndo = onUndoProp ?? ws?.undoExecution;

  const latestUndoable = recent.find((item) => item.status === 'applied' && Boolean(item.undo));

  if (items.length === 0 && !latestUndoable) return null;

  if (items.length === 0 && latestUndoable) {
    return (
      <div
        data-slot="ai-approval-bar"
        data-state="undoable"
        data-testid={testId}
        className={cn(
          'flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-xs',
          className,
        )}
      >
        <div className="flex min-w-0 items-center gap-2 text-fg-secondary">
          <CheckCircle2 size={14} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
          <span className="truncate font-medium text-fg">
            {latestUndoable.resultSummary ?? `已应用「${latestUndoable.title}」`}
          </span>
        </div>
        {onUndo && (
          <Button
            size="sm"
            variant="secondary"
            leadingIcon={<RotateCcw size={12} />}
            onClick={() => onUndo(latestUndoable.id)}
          >
            撤回更改
          </Button>
        )}
      </div>
    );
  }

  return (
    <section
      aria-label="AI 待审批变更"
      data-slot="ai-approval-bar"
      data-state="pending"
      data-testid={testId}
      className={cn(
        'overflow-hidden rounded-xl border border-line bg-surface text-fg',
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-subtle px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <ShieldCheck size={15} className="shrink-0 text-brand-text" />
          <span className="text-xs font-medium text-fg">AI 请求执行 {items.length} 项业务变更</span>
          <Badge size="sm" tone="brand">
            待确认
          </Badge>
        </div>
        <div className="flex items-center gap-1.5">
          {onRejectAll && (
            <Button size="sm" variant="ghost" onClick={onRejectAll}>
              全部拒绝
            </Button>
          )}
          {onApproveAll && (
            <Button size="sm" variant="primary" onClick={onApproveAll}>
              全部批准
            </Button>
          )}
        </div>
      </div>

      <ul className="divide-y divide-line">
        {items.map((item) => {
          const argPreview = Object.keys(item.args).length > 0 ? JSON.stringify(item.args) : null;
          return (
            <li
              key={item.id}
              data-slot="ai-approval-item"
              data-status={item.status}
              className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate text-xs font-semibold text-fg">{item.title}</span>
                  <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-fg-muted">
                    {item.actionName}
                  </span>
                </div>
                {item.description && (
                  <p className="mt-0.5 text-[11px] text-fg-muted">{item.description}</p>
                )}
                {argPreview && (
                  <p className="mt-1 truncate font-mono text-[10.5px] text-fg-dim">
                    {argPreview}
                  </p>
                )}
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                {onReject && (
                  <Button
                    size="sm"
                    variant="secondary"
                    disabled={item.status === 'running'}
                    onClick={() => onReject(item.id)}
                  >
                    拒绝
                  </Button>
                )}
                {onApprove && (
                  <Button
                    size="sm"
                    variant="primary"
                    loading={item.status === 'running'}
                    onClick={() => onApprove(item.id)}
                  >
                    批准
                  </Button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
