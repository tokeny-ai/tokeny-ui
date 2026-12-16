import { useRef, useState, type ReactNode, type RefObject } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Eraser,
  Eye,
  EyeOff,
  GitPullRequestArrow,
  KeyRound,
  LoaderCircle,
  MessageSquare,
  PanelRight,
  Pencil,
  PictureInPicture2,
  Plus,
  RefreshCw,
  Settings2,
  Sparkles,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import { cn } from '../lib/cn';
import type { Size } from '../lib/types';
import { isImeComposing } from '../lib/webPlatform';
import { Button } from './Button';
import { FloatingSurface } from './FloatingSurface';
import { Select } from './Select';
import { useTokenyTheme } from './ThemeProvider';
import { useWindowSizeClass } from '../lib/useWindowSizeClass';

/* ─────────────────────────────────────────────────────────────────────────────
 * 1. AiCopilotHeader (Multi-session switcher, rename, dock/float toggle, BYOK dot)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface AiCopilotSession {
  id: string;
  title: string;
  updatedAt?: string;
  messageCount?: number;
}

export interface AiCopilotHeaderProps {
  title?: string;
  sessions: AiCopilotSession[];
  activeSessionId: string;
  streaming?: boolean;
  docked?: boolean;
  /** 隐藏「停靠右侧 / 浮窗」切换按钮；缺省在移动端（compact）自动隐藏 */
  hideDockToggle?: boolean;
  showSettings?: boolean;
  settingsOpen?: boolean;
  needsSetup?: boolean;
  /** 可选头部右侧扩展插槽（如紧凑型 CreditsPill 积分胶囊） */
  headerExtra?: ReactNode;
  onSwitchSession: (id: string) => void;
  onCreateSession: () => void;
  onRenameSession?: (id: string, nextTitle: string) => void;
  onDeleteSession?: (id: string) => void;
  onClearMessages?: () => void;
  onToggleDock?: () => void;
  onToggleSettings?: () => void;
  onClose?: () => void;
  className?: string;
}

export function AiCopilotHeader({
  title = 'Tokeny AI',
  sessions,
  activeSessionId,
  streaming = false,
  docked = true,
  hideDockToggle,
  showSettings = false,
  settingsOpen = false,
  needsSetup = false,
  headerExtra,
  onSwitchSession,
  onCreateSession,
  onRenameSession,
  onDeleteSession,
  onClearMessages,
  onToggleDock,
  onToggleSettings,
  onClose,
  className,
}: AiCopilotHeaderProps) {
  const { isCompact } = useWindowSizeClass();
  const [historyOpen, setHistoryOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const showDockToggle = Boolean(onToggleDock) && !(hideDockToggle ?? isCompact);

  const closeHistory = () => {
    setHistoryOpen(false);
    setEditingId(null);
  };

  const active = sessions.find((s) => s.id === activeSessionId) ?? sessions[0];
  const commitRename = (id: string) => {
    const trimmed = draft.trim();
    if (trimmed && onRenameSession) onRenameSession(id, trimmed);
    setEditingId(null);
  };

  const iconBtn =
    'inline-flex h-7 w-7 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-subtle hover:text-fg disabled:cursor-not-allowed disabled:opacity-40';

  return (
    <div
      ref={rootRef}
      className={cn(
        'relative flex h-11 shrink-0 items-center justify-between gap-2 border-b border-line bg-surface px-3',
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-1.5">
        <span className="relative inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand text-white">
          <Sparkles className="h-3.5 w-3.5" />
          {streaming && (
            <span className="absolute -right-0.5 -top-0.5 flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-85" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
          )}
        </span>
        <button
          type="button"
          data-testid="agent-active-session-trigger"
          aria-haspopup="listbox"
          aria-expanded={historyOpen}
          onClick={() => setHistoryOpen((v) => !v)}
          className="flex min-w-0 items-center gap-1 rounded-lg px-1.5 py-1 text-left transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35"
        >
          <span className="truncate text-[13px] font-semibold text-fg">
            {active?.title || title}
          </span>
          <ChevronDown
            className={cn(
              'h-3.5 w-3.5 shrink-0 text-fg-muted transition-transform',
              historyOpen && 'rotate-180',
            )}
          />
        </button>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        {headerExtra}
        <button
          type="button"
          data-testid="agent-new-session-btn"
          title="新建对话"
          aria-label="新建对话"
          disabled={streaming}
          onClick={() => {
            setHistoryOpen(false);
            onCreateSession();
          }}
          className={iconBtn}
        >
          <Plus className="h-3.5 w-3.5" />
        </button>

        {onClearMessages && (
          <button
            type="button"
            title="清空当前对话"
            aria-label="清空当前对话"
            disabled={streaming}
            onClick={onClearMessages}
            className={iconBtn}
          >
            <Eraser className="h-3.5 w-3.5" />
          </button>
        )}

        {showSettings && onToggleSettings && (
          <button
            type="button"
            title="模型与 API Key 设置"
            aria-label="模型设置"
            onClick={onToggleSettings}
            className={cn(
              iconBtn,
              'relative',
              settingsOpen && 'bg-brand-soft text-brand',
            )}
          >
            <Settings2 className="h-3.5 w-3.5" />
            {needsSetup && (
              <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-amber-500" />
            )}
          </button>
        )}

        {showDockToggle && (
          <button
            type="button"
            title={docked ? '切换为浮窗' : '停靠到右侧'}
            aria-label={docked ? '切换为浮窗' : '停靠到右侧'}
            onClick={onToggleDock}
            className={iconBtn}
          >
            {docked ? <PictureInPicture2 className="h-3.5 w-3.5" /> : <PanelRight className="h-3.5 w-3.5" />}
          </button>
        )}

        {onClose && (
          <button type="button" title="关闭面板" aria-label="关闭面板" onClick={onClose} className={iconBtn}>
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <FloatingSurface
        open={historyOpen}
        onClose={closeHistory}
        triggerRef={rootRef}
        placement="bottom"
        align="start"
        offset={4}
        matchWidth
        minWidth={240}
        estimatedHeight={260}
        popoverMode="auto"
        className="rounded-xl border border-line bg-elevated p-1.5 text-fg shadow-tk-lg dark:shadow-tk-dark-md"
      >
        <div className="flex items-center justify-between px-2 py-1 text-[10.5px] font-semibold text-fg-muted">
          <span>历史会话（{sessions.length}）</span>
          <button
            type="button"
            onClick={() => {
              closeHistory();
              onCreateSession();
            }}
            className="text-brand hover:underline"
          >
            + 新建
          </button>
        </div>
        <div className="max-h-56 space-y-0.5 overflow-y-auto tk-scrollbar">
          {sessions.map((s) => {
            const isActive = s.id === activeSessionId;
            const isEditing = editingId === s.id;
            return (
              <div
                key={s.id}
                onClick={() => {
                  if (isEditing) return;
                  onSwitchSession(s.id);
                  closeHistory();
                }}
                className={cn(
                  'group flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] transition-colors',
                  isActive ? 'bg-brand-soft text-brand' : 'text-fg hover:bg-subtle',
                )}
              >
                <MessageSquare className="h-3.5 w-3.5 shrink-0 opacity-70" />
                <div className="min-w-0 flex-1">
                  {isEditing ? (
                    <input
                      autoFocus
                      aria-label="编辑会话名称"
                      value={draft}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => setDraft(e.target.value)}
                      onBlur={() => commitRename(s.id)}
                      onKeyDown={(e) => {
                        if (isImeComposing(e)) return;
                        if (e.key === 'Enter') commitRename(s.id);
                        if (e.key === 'Escape') setEditingId(null);
                      }}
                      className="h-6 w-full rounded border border-brand bg-surface px-1.5 text-[12px] text-fg outline-none"
                    />
                  ) : (
                    <>
                      <div className="truncate font-medium">{s.title}</div>
                      {s.updatedAt && (
                        <div className="flex items-center gap-1 text-[10.5px] text-fg-muted">
                          <Clock className="h-2.5 w-2.5" />
                          <span>{s.updatedAt}</span>
                        </div>
                      )}
                    </>
                  )}
                </div>
                {!isEditing && (
                  <div className="flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100">
                    {onRenameSession && (
                      <button
                        type="button"
                        aria-label="重命名会话"
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingId(s.id);
                          setDraft(s.title);
                        }}
                        className="inline-flex h-6 w-6 items-center justify-center rounded hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35"
                      >
                        <Pencil className="h-3 w-3" />
                      </button>
                    )}
                    {onDeleteSession && sessions.length > 1 && (
                      <button
                        type="button"
                        aria-label="删除会话"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteSession(s.id);
                        }}
                        className="inline-flex h-6 w-6 items-center justify-center rounded text-red-600 hover:bg-red-500/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/35 dark:text-red-400"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </FloatingSurface>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 2. AiProposalCard (Structured diff / change-set approval card)
 * ───────────────────────────────────────────────────────────────────────────── */

export type AiProposalStatus = 'pending' | 'applied' | 'rejected' | 'expired';

export interface AiProposalChange {
  op: 'add' | 'update' | 'delete' | 'link' | 'milestone';
  summary: string;
}

export interface AiProposalCardProps {
  title?: string;
  baseRevision?: string;
  impactSummary?: string;
  changes: AiProposalChange[];
  status: AiProposalStatus;
  busy?: 'apply' | 'reject' | null;
  onApply?: () => void;
  onReject?: () => void;
  onRegenerate?: () => void;
  className?: string;
}

const OP_BADGE: Record<AiProposalChange['op'], { label: string; cls: string }> = {
  add: { label: '新增', cls: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400' },
  update: { label: '调整', cls: 'bg-brand-soft text-brand' },
  delete: { label: '删除', cls: 'bg-red-500/12 text-red-600 dark:text-red-400' },
  link: { label: '依赖', cls: 'bg-sky-500/12 text-sky-600 dark:text-sky-400' },
  milestone: { label: '里程碑', cls: 'bg-amber-500/12 text-amber-600 dark:text-amber-400' },
};

export function AiProposalCard({
  title = 'AI 变更提案',
  baseRevision,
  impactSummary,
  changes,
  status,
  busy = null,
  onApply,
  onReject,
  onRegenerate,
  className,
}: AiProposalCardProps) {
  return (
    <div
      className={cn(
        'space-y-2.5 rounded-2xl border p-3.5 text-[12px] transition-colors',
        status === 'pending'
          ? 'border-brand/35 bg-brand-soft/25'
          : 'border-line bg-subtle/50',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-semibold text-fg">
          <GitPullRequestArrow className="h-3.5 w-3.5 text-brand" />
          <span>{title}</span>
        </span>
        {baseRevision && (
          <span className="font-mono text-[10.5px] text-fg-muted">{baseRevision}</span>
        )}
      </div>

      {impactSummary && (
        <p className="text-[12px] leading-relaxed text-fg-secondary">{impactSummary}</p>
      )}

      <ul className="max-h-40 space-y-1.5 overflow-y-auto rounded-xl border border-line bg-surface p-2.5">
        {changes.map((c, idx) => {
          const badge = OP_BADGE[c.op];
          return (
            <li key={`${c.op}-${idx}`} className="flex items-start gap-2 leading-snug text-fg">
              <span className={cn('mt-px shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold', badge.cls)}>
                {badge.label}
              </span>
              <span className="min-w-0 flex-1 break-words text-fg-secondary">{c.summary}</span>
            </li>
          );
        })}
      </ul>

      <div className="flex items-center justify-between gap-2 pt-0.5">
        {status === 'pending' && (
          <>
            <span className="text-[11px] text-fg-muted">确认后将原子写入当前文档</span>
            <div className="flex items-center gap-1.5">
              {onReject && (
                <Button size="sm" variant="secondary" loading={busy === 'reject'} disabled={busy !== null} onClick={onReject}>
                  放弃
                </Button>
              )}
              {onApply && (
                <Button size="sm" variant="primary" loading={busy === 'apply'} disabled={busy !== null} onClick={onApply}>
                  应用变更
                </Button>
              )}
            </div>
          </>
        )}

        {status === 'applied' && (
          <span className="inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" />
            已应用到当前工作区
          </span>
        )}

        {status === 'rejected' && (
          <span className="inline-flex items-center gap-1 font-medium text-fg-muted">
            <XCircle className="h-3.5 w-3.5" />
            已放弃此提案
          </span>
        )}

        {status === 'expired' && (
          <>
            <span className="text-[11.5px] font-medium text-amber-600 dark:text-amber-400">
              文档版本已变更，该提案已过期
            </span>
            {onRegenerate && (
              <Button
                size="sm"
                variant="soft"
                leadingIcon={<RefreshCw className="h-3 w-3" />}
                onClick={onRegenerate}
              >
                基于最新版重算
              </Button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 3. AiSettingsDrawer (BYOK provider / baseUrl / apiKey / model config panel)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface AiByokConfig {
  provider: string;
  baseUrl: string;
  apiKey: string;
  model: string;
}

export interface AiSettingsDrawerProps {
  value: AiByokConfig;
  onSave: (config: AiByokConfig) => Promise<void> | void;
  onTestConnection?: (config: AiByokConfig) => Promise<boolean>;
  onClose?: () => void;
  providerOptions?: Array<{ value: string; label: string }>;
  className?: string;
}

const DEFAULT_PROVIDERS = [
  { value: 'openai', label: 'OpenAI 兼容接口' },
  { value: 'deepseek', label: 'DeepSeek' },
  { value: 'anthropic', label: 'Anthropic Claude' },
  { value: 'ollama', label: '本地 Ollama' },
];

export function AiSettingsDrawer({
  value,
  onSave,
  onTestConnection,
  onClose,
  providerOptions = DEFAULT_PROVIDERS,
  className,
}: AiSettingsDrawerProps) {
  const [draft, setDraft] = useState<AiByokConfig>(value);
  const [showKey, setShowKey] = useState(false);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<'idle' | 'ok' | 'fail'>('idle');

  const handleTest = async () => {
    if (!onTestConnection || testing) return;
    setTesting(true);
    setTestResult('idle');
    try {
      const ok = await onTestConnection(draft);
      setTestResult(ok ? 'ok' : 'fail');
    } catch {
      setTestResult('fail');
    } finally {
      setTesting(false);
    }
  };

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    try {
      await onSave(draft);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSave}
      className={cn(
        'space-y-3.5 rounded-xl border border-line bg-surface p-4',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b border-line pb-2.5">
        <div className="flex items-center gap-2">
          <KeyRound className="h-4 w-4 text-brand" />
          <span className="text-[13.5px] font-semibold text-fg">自定义模型配置 (BYOK)</span>
        </div>
        {onClose && (
          <button
            type="button"
            aria-label="关闭设置"
            onClick={onClose}
            className="inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-muted hover:bg-subtle hover:text-fg"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="space-y-2.5">
        <label className="block space-y-1">
          <span className="text-[12px] font-medium text-fg-secondary">模型服务商</span>
          <Select
            value={draft.provider}
            onValueChange={(v) => v && setDraft((d) => ({ ...d, provider: v }))}
            options={providerOptions}
            size="sm"
          />

        </label>

        <label className="block space-y-1">
          <span className="text-[12px] font-medium text-fg-secondary">API Base URL</span>
          <input
            type="url"
            value={draft.baseUrl}
            onChange={(e) => setDraft((d) => ({ ...d, baseUrl: e.target.value }))}
            placeholder="https://api.openai.com/v1"
            className="h-8 w-full rounded-lg border border-line bg-canvas px-2.5 font-mono text-[12px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-[12px] font-medium text-fg-secondary">API Key（仅保存在本地环境）</span>
          <div className="relative">
            <input
              type={showKey ? 'text' : 'password'}
              autoComplete="off"
              spellCheck={false}
              value={draft.apiKey}
              onChange={(e) => setDraft((d) => ({ ...d, apiKey: e.target.value }))}
              placeholder="sk-..."
              className="h-8 w-full rounded-lg border border-line bg-canvas pl-2.5 pr-8 font-mono text-[12px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
            />
            <button
              type="button"
              aria-label={showKey ? '隐藏 API Key' : '显示 API Key'}
              aria-pressed={showKey}
              onClick={() => setShowKey((v) => !v)}
              className="absolute right-1 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded text-fg-muted transition hover:bg-subtle hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35"
            >
              {showKey ? <EyeOff className="h-3.5 w-3.5" aria-hidden="true" /> : <Eye className="h-3.5 w-3.5" aria-hidden="true" />}
            </button>
          </div>
        </label>

        <label className="block space-y-1">
          <span className="text-[12px] font-medium text-fg-secondary">默认模型名称</span>
          <input
            type="text"
            value={draft.model}
            onChange={(e) => setDraft((d) => ({ ...d, model: e.target.value }))}
            placeholder="gpt-4o-mini / deepseek-chat / qwen2.5"
            className="h-8 w-full rounded-lg border border-line bg-canvas px-2.5 font-mono text-[12px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
          />
        </label>
      </div>

      {testResult !== 'idle' && (
        <div
          className={cn(
            'flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12px]',
            testResult === 'ok'
              ? 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400'
              : 'bg-red-500/12 text-red-600 dark:text-red-400',
          )}
        >
          {testResult === 'ok' ? <Check className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
          <span>{testResult === 'ok' ? '接口连通性测试通过' : '连接失败，请核对 Base URL 或 Key'}</span>
        </div>
      )}

      <div className="flex items-center justify-between gap-2 pt-1">
        {onTestConnection ? (
          <Button
            type="button"
            size="sm"
            variant="secondary"
            loading={testing}
            onClick={() => void handleTest()}
          >
            测试连通性
          </Button>
        ) : (
          <span />
        )}
        <div className="flex items-center gap-1.5">
          {onClose && (
            <Button type="button" size="sm" variant="ghost" onClick={onClose}>
              取消
            </Button>
          )}
          <Button type="submit" size="sm" variant="primary" loading={saving}>
            保存配置
          </Button>
        </div>
      </div>
    </form>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 4. AiPromptBar (Single-line AI quick-create prompt bar with flush action button)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface AiPromptBarProps {
  /** 受控输入值 */
  value?: string;
  /** 非受控默认值 */
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  actionLabel?: ReactNode;
  leadingIcon?: ReactNode;
  size?: Size;
  loading?: boolean;
  disabled?: boolean;
  clearable?: boolean;
  inputRef?: RefObject<HTMLInputElement | null>;
  testId?: string;
  inputTestId?: string;
  submitTestId?: string;
  className?: string;
}

const PROMPT_BAR_SIZES: Record<
  Size,
  { shell: string; icon: string; input: string; button: string; clear: string }
> = {
  sm: {
    shell: 'h-8 rounded-[9px] p-[3px] pl-2.5 gap-1.5',
    icon: 'h-3.5 w-3.5',
    input: 'text-xs',
    button: 'h-[24px] rounded-[6px] px-2.5 text-[11.5px] gap-1',
    clear: 'h-5 w-5',
  },
  md: {
    shell: 'h-9 rounded-[10px] p-[3px] pl-3 gap-2',
    icon: 'h-4 w-4',
    input: 'text-[13px]',
    button: 'h-[28px] rounded-[7px] px-3 text-xs gap-1.5',
    clear: 'h-5 w-5',
  },
  lg: {
    shell: 'h-[42px] rounded-xl p-[4px] pl-3.5 gap-2',
    icon: 'h-4 w-4',
    input: 'text-sm',
    button: 'h-[32px] rounded-[8px] px-3.5 text-[13px] gap-1.5',
    clear: 'h-6 w-6',
  },
};

/**
 * 统一 AI 一句话快速生成栏：
 * - 严格对齐全库 32 / 36 / 42px 三档高度阶梯，与同排 Button / Input / Select 像素级齐平
 * - 右侧内嵌动作按钮保持上/右/下严密等距（3px / 4px），消除空隙失衡
 */
export function AiPromptBar({
  value,
  defaultValue = '',
  onChange,
  onSubmit,
  placeholder = '一句话描述需求，回车由 AI 生成...',
  actionLabel = 'AI 生成',
  leadingIcon,
  size,
  loading = false,
  disabled = false,
  clearable = true,
  inputRef,
  testId,
  inputTestId,
  submitTestId,
  className,
}: AiPromptBarProps) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const sz = PROMPT_BAR_SIZES[resolvedSize];

  const [innerValue, setInnerValue] = useState(defaultValue);
  const currentValue = value !== undefined ? value : innerValue;

  const updateValue = (next: string) => {
    if (value === undefined) setInnerValue(next);
    onChange?.(next);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (disabled || loading) return;
    onSubmit?.(currentValue);
  };

  return (
    <form
      data-testid={testId}
      onSubmit={handleFormSubmit}
      className={cn(
        'group flex w-full min-w-0 max-w-full items-center overflow-hidden border border-brand-border/80 bg-subtle shadow-tk-inset transition-all duration-150',
        'hover:border-brand/60 focus-within:border-brand focus-within:bg-surface focus-within:ring-[3px] focus-within:ring-brand/15',
        disabled && 'cursor-not-allowed opacity-60',
        sz.shell,
        className,
      )}
    >
      <span className="inline-flex shrink-0 items-center text-brand">
        {leadingIcon ?? <Sparkles className={sz.icon} />}
      </span>

      <input
        ref={inputRef}
        type="text"
        aria-label={placeholder}
        data-testid={inputTestId}
        value={currentValue}
        disabled={disabled || loading}
        onChange={(e) => updateValue(e.target.value)}
        placeholder={placeholder}
        className={cn(
          'h-full min-w-0 flex-1 border-0 bg-transparent text-fg outline-none placeholder:text-fg-dim disabled:cursor-not-allowed',
          sz.input,
        )}
      />

      {clearable && currentValue.length > 0 && !disabled && !loading && (
        <button
          type="button"
          aria-label="清空输入"
          onClick={() => updateValue('')}
          className={cn(
            'inline-flex shrink-0 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
            sz.clear,
          )}
        >
          <X className="h-3 w-3" />
        </button>
      )}

      <button
        type="submit"
        data-testid={submitTestId}
        disabled={disabled || loading}
        className={cn(
          'inline-flex shrink-0 items-center justify-center whitespace-nowrap font-semibold text-brand-foreground transition-colors tk-btn-primary',
          'disabled:cursor-not-allowed disabled:opacity-55',
          sz.button,
        )}
      >
        {loading ? (
          <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <span>{actionLabel}</span>
        )}
      </button>
    </form>
  );
}
