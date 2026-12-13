import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  AlertCircle,
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  LoaderCircle,
  RefreshCw,
  Sparkles,
  Square,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import { cn } from '../lib/cn';
import { useAiWorkspaceOptional } from '../lib/aiWorkspace';
import type { ThemeMode } from '../lib/types';
import {
  announceToScreenReader,
  copyTextToClipboard,
  isImeComposing,
} from '../lib/webPlatform';
import {
  AiBlockRenderer,
  type AiBlockCustomRenderer,
  type AiBlockNode,
} from './AiBlockRenderer';
import { Badge } from './Badge';
import { Button, IconButton } from './Button';
import { Select, type SelectOption } from './Select';
import { CreditsPill } from './TokenyShell';

export interface AiToolStep {
  id: string;
  label: string;
  detail?: string;
  status: 'pending' | 'running' | 'done' | 'error';
}

export interface AiReference {
  id: string;
  label: string;
  onClick?: () => void;
}

export interface AiConfirmation {
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmed?: boolean;
}

export interface AiMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: ReactNode;
  timestamp?: string;
  steps?: AiToolStep[];
  references?: AiReference[];
  confirmation?: AiConfirmation;
  /** 可选生成式 UI 结构化块（通过 AiBlockRenderer 安全渲染原生业务卡片） */
  blocks?: AiBlockNode[];
}

export interface AiPanelProps {
  theme?: ThemeMode;
  title?: string;
  subtitle?: string;
  status?: 'ready' | 'thinking' | 'offline';
  points?: number;
  quotaExhausted?: boolean;
  onRecharge?: () => void;
  contextItems?: Array<{ label: string; value: string }>;
  model?: string;
  modelOptions?: SelectOption[];
  onModelChange?: (model: string) => void;
  messages?: AiMessage[];
  prompts?: string[];
  busy?: boolean;
  onSend?: (text: string) => void;
  onStop?: () => void;
  onClear?: () => void;
  onRegenerate?: (message: AiMessage) => void;
  onFeedback?: (message: AiMessage, rating: 'up' | 'down') => void;
  onConfirm?: (message: AiMessage) => void;
  onReject?: (message: AiMessage) => void;
  /** 生成式 UI 块内按钮/表格行点击回调 */
  onBlockAction?: (action: string, payload?: Record<string, unknown>, node?: AiBlockNode) => void;
  /** 扩展 AiBlockRenderer 自定义业务块渲染器 */
  blockCustomRenderers?: Record<string, AiBlockCustomRenderer>;
  className?: string;
}

const DEFAULT_MODELS: SelectOption[] = [
  { value: 'tokeny-pro', label: 'Tokeny Pro', description: '通用推理与结构化编辑' },
  { value: 'tokeny-fast', label: 'Tokeny Flash', description: '高速响应，适合高频问答' },
  { value: 'tokeny-reasoner', label: 'Tokeny Deep', description: '复杂架构与深度分析' },
];

export function AiPanel({
  theme,
  title = 'Tokeny AI',
  subtitle = 'Workspace intelligence',
  status = 'ready',
  points = 1280,
  quotaExhausted = false,
  onRecharge,
  contextItems = [],
  model,
  modelOptions = DEFAULT_MODELS,
  onModelChange,
  messages = [],
  prompts = [],
  busy = false,
  onSend,
  onStop,
  onClear,
  onRegenerate,
  onFeedback,
  onConfirm,
  onReject,
  onBlockAction,
  blockCustomRenderers,
  className,
}: AiPanelProps) {
  const workspace = useAiWorkspaceOptional();
  const [input, setInput] = useState('');
  const [innerModel, setInnerModel] = useState(modelOptions[0]?.value ?? 'tokeny-pro');
  const [copyState, setCopyState] = useState<{ id: string; status: 'copied' | 'failed' } | null>(null);
  const [feedbackMap, setFeedbackMap] = useState<Record<string, 'up' | 'down'>>({});
  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false,
  );
  const copyTimerRef = useRef<number | null>(null);
  const resolvedModel = model ?? innerModel;

  useEffect(() => {
    if (theme !== 'system' || typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    setSystemDark(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [theme]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const isDarkTheme = theme === 'dark' || (theme === 'system' && systemDark);

  const handleCopyMessage = async (msg: AiMessage) => {
    const text = typeof msg.content === 'string' ? msg.content : '';
    const ok = await copyTextToClipboard(text);
    setCopyState({ id: msg.id, status: ok ? 'copied' : 'failed' });
    announceToScreenReader(ok ? '已复制回复内容' : '复制失败，请手动复制');
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setCopyState((cur) => (cur?.id === msg.id ? null : cur));
    }, 1600);
  };

  const submit = () => {
    const trimmed = input.trim();
    if (!trimmed || busy || quotaExhausted) return;
    onSend?.(trimmed);
    setInput('');
  };

  const mergedContextItems = (() => {
    const wsItems = workspace?.contexts ?? [];
    if (wsItems.length === 0) return contextItems;
    const seen = new Set(contextItems.map((c) => c.label));
    return [
      ...contextItems,
      ...wsItems
        .filter((item) => !seen.has(item.label))
        .map((item) => ({ label: item.label, value: item.value })),
    ];
  })();

  return (
    <section
      data-slot="ai-panel"
      data-theme={theme}
      className={cn(
        isDarkTheme && 'dark',
        'flex h-full min-h-[540px] flex-col overflow-hidden rounded-xl border border-line bg-surface text-fg',
        className,
      )}
    >
      {/* Header */}
      <header className="flex shrink-0 items-center justify-between gap-2 border-b border-line px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand text-brand-foreground">
            <Sparkles size={15} />
          </span>
          <div className="min-w-0">
            <div className="truncate text-[13px] font-bold leading-tight text-fg">{title}</div>
            <div className="truncate text-[11px] text-fg-muted">{subtitle}</div>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <Badge
            size="sm"
            dot
            tone={status === 'ready' ? 'success' : status === 'thinking' ? 'brand' : 'neutral'}
          >
            {status === 'ready' ? 'READY' : status === 'thinking' ? '思考中' : '离线'}
          </Badge>
          {onClear && messages.length > 0 && (
            <IconButton label="清空对话" size="sm" onClick={onClear}>
              <Trash2 size={14} />
            </IconButton>
          )}
        </div>
      </header>

      {/* Context + Credits */}
      {(mergedContextItems.length > 0 || points !== undefined) && (
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-line bg-subtle/75 px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-4 overflow-x-auto tk-scrollbar-none">
            {mergedContextItems.map((item) => (
              <div key={item.label} className="min-w-0 shrink-0">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-fg-dim">
                  {item.label}
                </div>
                <div className="truncate text-xs font-semibold text-fg-secondary">{item.value}</div>
              </div>
            ))}
          </div>
          <CreditsPill points={points} onClick={onRecharge} />
        </div>
      )}

      {/* Model bar */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-line px-4 py-2">
        <span className="text-xs font-semibold text-fg-muted">模型</span>
        <div className="w-48">
          <Select
            size="sm"
            value={resolvedModel}
            options={modelOptions}
            onValueChange={(next) => {
              if (!next) return;
              if (model === undefined) setInnerModel(next);
              onModelChange?.(next);
            }}
          />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4 tk-scrollbar">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center py-8 text-center">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft text-brand dark:bg-brand/20">
              <Sparkles size={20} />
            </div>
            <div className="text-sm font-bold text-fg">有什么可以帮您？</div>
            <p className="mt-1 max-w-[260px] text-xs leading-relaxed text-fg-muted">
              描述你想完成的任务，AI 会结合当前工作区上下文给出建议并执行操作。
            </p>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={cn('flex flex-col gap-1.5', msg.role === 'user' ? 'items-end' : 'items-start')}
            >
              <div className="flex items-center gap-2 text-[11px] text-fg-dim">
                <span className="font-semibold">
                  {msg.role === 'user' ? '你' : msg.role === 'assistant' ? 'Tokeny AI' : '系统'}
                </span>
                {msg.timestamp && <time className="tabular-nums">{msg.timestamp}</time>}
              </div>

              <div
                className={cn(
                  'max-w-[92%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed',
                  msg.role === 'user'
                    ? 'rounded-br-md tk-btn-primary text-brand-foreground'
                    : 'rounded-bl-md border border-line bg-subtle text-fg',
                )}
              >
                {msg.content}
              </div>

              {msg.role === 'assistant' && (
                <div className="flex items-center gap-1 text-fg-dim">
                  {typeof msg.content === 'string' && msg.content.length > 0 && (
                    <button
                      type="button"
                      title="复制回复"
                      aria-label={
                        copyState?.id === msg.id
                          ? copyState.status === 'copied'
                            ? '已复制回复'
                            : '复制失败'
                          : '复制回复'
                      }
                      onClick={() => void handleCopyMessage(msg)}
                      className="inline-flex h-6 items-center gap-1 rounded-md px-1.5 text-[11px] transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35"
                    >
                      {copyState?.id === msg.id && copyState.status === 'copied' ? (
                        <Check size={11} aria-hidden="true" className="text-emerald-500" />
                      ) : copyState?.id === msg.id && copyState.status === 'failed' ? (
                        <X size={11} aria-hidden="true" className="text-red-500" />
                      ) : (
                        <Copy size={11} aria-hidden="true" />
                      )}
                      <span>
                        {copyState?.id === msg.id
                          ? copyState.status === 'copied'
                            ? '已复制'
                            : '复制失败'
                          : '复制'}
                      </span>
                    </button>
                  )}
                  {onRegenerate && (
                    <button
                      type="button"
                      title="重新生成"
                      aria-label="重新生成"
                      onClick={() => onRegenerate(msg)}
                      className="inline-flex h-6 w-6 items-center justify-center rounded-md transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35"
                    >
                      <RefreshCw size={11} aria-hidden="true" />
                    </button>
                  )}
                  <button
                    type="button"
                    title="有帮助"
                    aria-label="标记为有帮助"
                    aria-pressed={feedbackMap[msg.id] === 'up'}
                    onClick={() => {
                      setFeedbackMap((m) => ({ ...m, [msg.id]: 'up' }));
                      onFeedback?.(msg, 'up');
                    }}
                    className={cn(
                      'inline-flex h-6 w-6 items-center justify-center rounded-md transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
                      feedbackMap[msg.id] === 'up' && 'text-emerald-500',
                    )}
                  >
                    <ThumbsUp size={11} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    title="待改进"
                    aria-label="标记为待改进"
                    aria-pressed={feedbackMap[msg.id] === 'down'}
                    onClick={() => {
                      setFeedbackMap((m) => ({ ...m, [msg.id]: 'down' }));
                      onFeedback?.(msg, 'down');
                    }}
                    className={cn(
                      'inline-flex h-6 w-6 items-center justify-center rounded-md transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
                      feedbackMap[msg.id] === 'down' && 'text-red-500',
                    )}
                  >
                    <ThumbsDown size={11} aria-hidden="true" />
                  </button>
                </div>
              )}

              {msg.blocks && msg.blocks.length > 0 && (
                <div className="w-full">
                  <AiBlockRenderer
                    blocks={msg.blocks}
                    customRenderers={blockCustomRenderers}
                    onAction={onBlockAction}
                  />
                </div>
              )}

              {msg.steps && msg.steps.length > 0 && (
                <div className="w-full space-y-1.5 rounded-xl border border-line bg-surface p-2.5 text-xs">
                  {msg.steps.map((step) => (
                    <div key={step.id} className="flex items-center gap-2 text-fg-secondary">
                      {step.status === 'running' ? (
                        <LoaderCircle size={13} className="shrink-0 animate-spin text-brand" />
                      ) : step.status === 'done' ? (
                        <Check size={13} className="shrink-0 text-emerald-500" />
                      ) : step.status === 'error' ? (
                        <AlertCircle size={13} className="shrink-0 text-red-500" />
                      ) : (
                        <span className="h-2 w-2 shrink-0 rounded-full bg-fg-dim" />
                      )}
                      <span className="font-medium">{step.label}</span>
                      {step.detail && <span className="truncate text-[11px] text-fg-dim">{step.detail}</span>}
                    </div>
                  ))}
                </div>
              )}

              {msg.references && msg.references.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {msg.references.map((ref) => (
                    <button
                      key={ref.id}
                      type="button"
                      onClick={ref.onClick}
                      className="inline-flex items-center gap-1 rounded-lg border border-brand-border bg-brand-soft/60 px-2.5 py-1 text-[11.5px] font-semibold text-brand-text transition hover:bg-brand-soft dark:border-brand/35 dark:bg-brand/15"
                    >
                      <ExternalLink size={11} />
                      <span>{ref.label}</span>
                    </button>
                  ))}
                </div>
              )}

              {msg.confirmation && (
                <div className="w-full rounded-xl border border-brand-border bg-brand-soft/40 p-3 dark:border-brand/35 dark:bg-brand/10">
                  <div className="text-xs font-bold text-fg">{msg.confirmation.title}</div>
                  {msg.confirmation.description && (
                    <p className="mt-0.5 text-[11.5px] text-fg-muted">{msg.confirmation.description}</p>
                  )}
                  <div className="mt-2.5 flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="primary"
                      disabled={msg.confirmation.confirmed}
                      onClick={() => onConfirm?.(msg)}
                    >
                      {msg.confirmation.confirmed ? '已应用' : (msg.confirmation.confirmLabel ?? '确认执行')}
                    </Button>
                    {!msg.confirmation.confirmed && (
                      <Button size="sm" variant="ghost" onClick={() => onReject?.(msg)}>
                        {msg.confirmation.cancelLabel ?? '取消'}
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Quota exhausted 402 bar */}
      {quotaExhausted && (
        <div className="mx-4 mb-2 flex items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:border-amber-500/35 dark:bg-amber-500/15 dark:text-amber-200">
          <span className="flex items-center gap-1.5 font-medium">
            <Zap size={14} className="shrink-0" />
            AI 积分不足，请充值后继续
          </span>
          <Button size="sm" variant="primary" onClick={onRecharge}>
            立即充值
          </Button>
        </div>
      )}

      {/* Quick Prompts */}
      {prompts.length > 0 && (
        <div className="flex shrink-0 flex-wrap gap-1.5 px-4 pb-2.5">
          {prompts.map((p) => (
            <button
              key={p}
              type="button"
              disabled={busy || quotaExhausted}
              onClick={() => onSend?.(p)}
              className="rounded-lg border border-line bg-subtle px-2.5 py-1 text-[11.5px] font-medium text-fg-secondary transition hover:border-brand/50 hover:bg-brand-soft/50 hover:text-fg disabled:opacity-45"
            >
              {p}
            </button>
          ))}
        </div>
      )}

      {/* Composer */}
      <footer className="shrink-0 border-t border-line p-3">
        <div className="rounded-xl border border-line-strong bg-subtle/60 p-2.5 transition focus-within:border-brand focus-within:bg-surface focus-within:ring-2 focus-within:ring-brand/20">
          <textarea
            rows={2}
            aria-label="消息输入框"
            value={input}
            disabled={quotaExhausted}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (isImeComposing(event)) return;
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                submit();
              }
            }}
            placeholder="输入你的问题..."
            className="w-full resize-none bg-transparent text-[13px] leading-relaxed text-fg outline-none placeholder:text-fg-dim"
          />
          <div className="mt-1.5 flex items-center justify-between gap-2">
            <span className="text-[11px] text-fg-dim">Enter 发送 · Shift + Enter 换行</span>
            {busy ? (
              <Button size="sm" variant="secondary" leadingIcon={<Square size={12} />} onClick={onStop}>
                停止
              </Button>
            ) : (
              <IconButton
                label="发送消息"
                size="sm"
                variant="primary"
                disabled={!input.trim() || quotaExhausted}
                onClick={submit}
              >
                <ArrowUp size={15} />
              </IconButton>
            )}
          </div>
        </div>
      </footer>
    </section>
  );
}
