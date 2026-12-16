import {
  Fragment,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  AlertTriangle,
  ArrowUp,
  Brain,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Copy,
  Eraser,
  ExternalLink,
  GitBranch,
  ImagePlus,
  KeyRound,
  Layers,
  LoaderCircle,
  PanelRight,
  PictureInPicture2,
  Plus,
  RefreshCw,
  RotateCcw,
  Settings2,
  ShieldCheck,
  Sparkles,
  Square,
  ThumbsDown,
  ThumbsUp,
  Wand2,
  Wrench,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { cn } from '../lib/cn';
import { useAiWorkspaceOptional } from '../lib/aiWorkspace';
import type { ThemeMode } from '../lib/types';
import { useWindowSizeClass } from '../lib/useWindowSizeClass';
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
import { AiCopilotHeader, type AiCopilotSession } from './AiCopilotBlocks';
import { Button } from './Button';
import { FloatingSurface } from './FloatingSurface';
import type { SelectOption } from './Select';
import { CreditsPill } from './TokenyShell';

export interface AiToolStep {
  id: string;
  label: string;
  detail?: string;
  status: 'pending' | 'running' | 'done' | 'warning' | 'error';
  /** 步骤语义类型：思考链 / 工具调用 / 质量自检 / 自动修复 / 常规步骤 */
  kind?: 'thinking' | 'tool' | 'verify' | 'repair' | 'step';
  /** 耗时（毫秒） */
  durationMs?: number;
  /** 思考中实时计时锚点（时间戳 ms） */
  startedAt?: number;
  /** 可展开详情文本（如思考链内容或工具输出） */
  bodyText?: string;
  /** 可展开标签列表（如变更实体/节点名） */
  chips?: string[];
  /** 体检告警或问题条目 */
  issues?: string[];
  /** 增量统计 */
  addedCount?: number;
  updatedCount?: number;
  /** 质量评分（0–100） */
  score?: number;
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

export interface AiMessageUsage {
  model?: string;
  totalTokens?: number;
  latencyMs?: number;
}

export interface AiMessageStats {
  added?: number;
  updated?: number;
  removed?: number;
}

export interface AiAttachmentImage {
  id: string;
  name?: string;
  url: string;
}

export interface AiMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: ReactNode;
  timestamp?: string;
  /** 流式输出态（渲染无气泡动态光标与实时活动流） */
  streaming?: boolean;
  /** 诚实错误态（渲染红框错误卡 + 重试 / 模型检查操作） */
  status?: 'streaming' | 'done' | 'error';
  errorCode?: string;
  /** 用户消息附带的图片缩略图 */
  images?: AiAttachmentImage[];
  steps?: AiToolStep[];
  references?: AiReference[];
  confirmation?: AiConfirmation;
  /** 可选生成式 UI 结构化块（通过 AiBlockRenderer 安全渲染原生业务卡片） */
  blocks?: AiBlockNode[];
  /** 可选执行变更统计（如 +4 新增 / ~2 修正） */
  stats?: AiMessageStats;
  /** 可选耗时与 Token 元信息 */
  usage?: AiMessageUsage;
  /** 是否支持撤销本次变更 */
  undoable?: boolean;
  undone?: boolean;
}

export interface AiStarterPrompt {
  title: string;
  description?: string;
  prompt: string;
  icon?: ReactNode;
}

export interface AiPanelToolItem {
  id: string;
  label: string;
  icon?: ReactNode;
  danger?: boolean;
  disabled?: boolean;
  onClick: () => void;
}

export interface AiQueuedMessage {
  id: string;
  text: string;
  imageCount?: number;
}

export interface AiPanelProps {
  theme?: ThemeMode;
  title?: string;
  subtitle?: string;
  status?: 'ready' | 'thinking' | 'offline';
  /** 空会话欢迎标题 */
  emptyTitle?: string;
  /** 空会话欢迎说明 */
  emptyDescription?: string;
  /** 空会话推荐场景卡片（绘界标准空态体验） */
  starterPrompts?: AiStarterPrompt[];
  points?: number | null;
  pointsPerCredit?: number;
  quotaExhausted?: boolean;
  onRecharge?: () => void;
  contextItems?: Array<{ label: string; value: string }>;
  onClearContext?: () => void;
  /** 多会话列表（传入后启用绘界标准 44px 多会话头部下拉、重命名、新建与删除） */
  sessions?: AiCopilotSession[];
  activeSessionId?: string;
  onSwitchSession?: (id: string) => void;
  onCreateSession?: () => void;
  onRenameSession?: (id: string, nextTitle: string) => void;
  onDeleteSession?: (id: string) => void;
  /** 停靠右侧 / 浮窗切换状态与回调（与 AiAssistantShell 无缝配合） */
  docked?: boolean;
  hideDockToggle?: boolean;
  onToggleDock?: () => void;
  onClose?: () => void;
  /** 顶部模型/BYOK 设置按钮与折叠面板插槽 */
  showSettings?: boolean;
  settingsOpen?: boolean;
  needsSetup?: boolean;
  onToggleSettings?: () => void;
  settingsContent?: ReactNode;
  model?: string;
  modelOptions?: SelectOption[];
  onModelChange?: (model: string) => void;
  /** 模型下拉底部的管理/新增入口 */
  onManageModels?: () => void;
  messages?: AiMessage[];
  /** 快捷提示词胶囊（会话非空时显示在输入框上方上下文栏；空态且未提供 starterPrompts 时显示为推荐卡片） */
  prompts?: string[];
  /** 输入框左下角「工具」菜单项（如一键美化排版、体检、导出文档等） */
  tools?: AiPanelToolItem[];
  /** 启用图片粘贴/拖拽/上传附件（默认 false） */
  allowImageUpload?: boolean;
  maxImages?: number;
  /** 运行中排队追问消息列表 */
  queuedMessages?: AiQueuedMessage[];
  onRemoveQueuedMessage?: (id: string) => void;
  placeholder?: string;
  busy?: boolean;
  liveHeadline?: string;
  onSend?: (text: string, attachments?: AiAttachmentImage[]) => void;
  onStop?: () => void;
  onClear?: () => void;
  onRegenerate?: (message: AiMessage) => void;
  onBranch?: (message: AiMessage) => void;
  onUndoMessage?: (message: AiMessage) => void;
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

/* ---------- Light Inline Markdown Prose (matches DiagramForge AgentProse) ---------- */

function renderInlineMarkdown(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*([^*\n]+)\*\*|`([^`\n]+)`/g;
  let last = 0;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = `${keyBase}_${m.index}`;
    out.push(
      m[1] !== undefined ? (
        <strong key={key} className="font-semibold text-fg">
          {m[1]}
        </strong>
      ) : (
        <code
          key={key}
          className="rounded bg-muted px-1 py-px font-mono text-[11.5px] text-fg-secondary"
        >
          {m[2]}
        </code>
      ),
    );
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const BULLET_LINE_RE = /^\s*[-*]\s+(.*)$/;

function AiProse({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <>
      {lines.map((line, i) => {
        const key = `l${i}`;
        const nl = i < lines.length - 1 && !BULLET_LINE_RE.test(lines[i + 1]) ? '\n' : '';
        const heading = /^#{1,6}\s+(.*)$/.exec(line);
        if (heading) {
          return (
            <span key={key} className="font-semibold text-fg">
              {renderInlineMarkdown(heading[1], key)}
              {nl}
            </span>
          );
        }
        const bullet = BULLET_LINE_RE.exec(line);
        if (bullet) {
          return (
            <span key={key} className="block pl-3.5 -indent-2.5">
              <span className="text-fg-dim">• </span>
              {renderInlineMarkdown(bullet[1], key)}
            </span>
          );
        }
        return (
          <Fragment key={key}>
            {renderInlineMarkdown(line, key)}
            {nl}
          </Fragment>
        );
      })}
    </>
  );
}

function formatDuration(ms?: number): string {
  if (typeof ms !== 'number' || !Number.isFinite(ms) || ms <= 0) return '';
  return ms >= 1000 ? `${(ms / 1000).toFixed(1)}s` : `${Math.round(ms)}ms`;
}

function formatUsageSummary(usage?: AiMessageUsage): string {
  if (!usage) return '';
  const parts: string[] = [];
  if (usage.model) parts.push(usage.model);
  if (typeof usage.totalTokens === 'number' && usage.totalTokens > 0) {
    parts.push(`${usage.totalTokens.toLocaleString()} tok`);
  }
  const dur = formatDuration(usage.latencyMs);
  if (dur) parts.push(dur);
  return parts.join(' · ');
}

function LiveThinkingClock({ startedAt }: { startedAt?: number }) {
  const anchorRef = useRef<number>(startedAt ?? Date.now());
  const [now, setNow] = useState<number>(() => Date.now());

  useEffect(() => {
    if (startedAt) anchorRef.current = startedAt;
  }, [startedAt]);

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(id);
  }, []);

  const elapsedSec = Math.max(0, Math.floor((now - anchorRef.current) / 1000));
  return <span className="tabular-nums">{elapsedSec}s</span>;
}

function AiProcessRow({ step }: { step: AiToolStep }) {
  const isThinking = step.kind === 'thinking';
  const hasExpandable = Boolean(
    (isThinking && (step.bodyText?.trim() || step.status === 'running')) ||
      step.bodyText?.trim() ||
      (step.chips && step.chips.length > 0) ||
      (step.issues && step.issues.length > 0),
  );
  const [open, setOpen] = useState(() => step.status === 'warning');

  const renderIcon = () => {
    if (step.status === 'running') {
      return <LoaderCircle size={12} className="shrink-0 animate-spin text-brand-text" />;
    }
    if (isThinking) {
      return <Brain size={12} className="shrink-0 text-brand-text" />;
    }
    if (step.kind === 'verify') {
      return step.status === 'warning' || step.status === 'error' ? (
        <AlertTriangle size={12} className="shrink-0 text-amber-500" />
      ) : (
        <ShieldCheck size={12} className="shrink-0 text-emerald-500" />
      );
    }
    if (step.kind === 'repair') {
      return <Wrench size={12} className="shrink-0 text-amber-500" />;
    }
    if (step.status === 'error') {
      return <AlertCircle size={12} className="shrink-0 text-red-500" />;
    }
    if (step.status === 'done') {
      return <Check size={12} className="shrink-0 text-emerald-500" />;
    }
    return <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-fg-dim" />;
  };

  return (
    <div className="text-[11.5px]">
      <div
        role={hasExpandable ? 'button' : undefined}
        tabIndex={hasExpandable ? 0 : undefined}
        onClick={() => hasExpandable && setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (hasExpandable && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            setOpen((v) => !v);
          }
        }}
        className={cn(
          '-mx-1.5 flex min-h-[24px] items-center gap-1.5 rounded-md px-1.5 py-0.5 transition-colors',
          hasExpandable && 'cursor-pointer hover:bg-muted/80',
        )}
      >
        {renderIcon()}
        <span className="min-w-0 flex-1 truncate text-fg-secondary">
          {isThinking ? (
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span>{step.status === 'running' ? '思考中' : step.label || '已思考'}</span>
              <span className="font-mono text-[10.5px] font-normal text-fg-muted">
                {step.status === 'running' ? (
                  <LiveThinkingClock startedAt={step.startedAt} />
                ) : (
                  formatDuration(step.durationMs)
                )}
              </span>
            </span>
          ) : (
            <>
              <span className="font-medium">{step.label}</span>
              {step.detail && <span className="ml-1.5 text-[11px] text-fg-muted">{step.detail}</span>}
            </>
          )}
        </span>

        {typeof step.addedCount === 'number' && step.addedCount > 0 && (
          <span className="shrink-0 rounded bg-emerald-500/12 px-1.5 py-px font-mono text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
            +{step.addedCount}
          </span>
        )}
        {typeof step.updatedCount === 'number' && step.updatedCount > 0 && (
          <span className="shrink-0 rounded bg-sky-500/12 px-1.5 py-px font-mono text-[10px] font-medium text-sky-600 dark:text-sky-400">
            ~{step.updatedCount}
          </span>
        )}
        {typeof step.score === 'number' && (
          <span
            className={cn(
              'shrink-0 rounded px-1.5 py-px font-mono text-[10px] font-medium',
              step.status === 'warning' || step.score < 85
                ? 'bg-amber-500/12 text-amber-600 dark:text-amber-400'
                : 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400',
            )}
          >
            {step.score}/100
          </span>
        )}
        {!isThinking && step.durationMs && step.status !== 'running' ? (
          <span className="shrink-0 font-mono text-[10px] text-fg-dim">
            {formatDuration(step.durationMs)}
          </span>
        ) : null}
        {hasExpandable && (
          <ChevronRight
            size={12}
            className={cn('shrink-0 text-fg-dim transition-transform duration-150', open && 'rotate-90')}
          />
        )}
      </div>

      {hasExpandable && open && (
        <div className="mb-1.5 mt-1 select-text space-y-1.5 rounded-lg border border-line bg-subtle px-2.5 py-2 text-[11px] text-fg-secondary">
          {step.bodyText ? (
            <p className="max-h-[200px] overflow-y-auto whitespace-pre-wrap break-words leading-relaxed text-fg-muted tk-scrollbar">
              {step.bodyText}
            </p>
          ) : isThinking && step.status === 'running' ? (
            <p className="text-fg-dim">正在等待模型输出思考链...</p>
          ) : null}
          {step.chips && step.chips.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {step.chips.slice(0, 16).map((chip, idx) => (
                <span
                  key={`${chip}-${idx}`}
                  className="inline-flex items-center rounded border border-line bg-surface px-1.5 py-0.5 text-[10.5px] text-fg-secondary"
                >
                  {chip}
                </span>
              ))}
            </div>
          )}
          {step.issues && step.issues.length > 0 && (
            <ul className="space-y-1 text-[10.5px] text-amber-700 dark:text-amber-300">
              {step.issues.map((iss, idx) => (
                <li key={idx} className="flex items-start gap-1 leading-snug">
                  <span className="mt-0.5 shrink-0 text-amber-500">•</span>
                  <span>{iss}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

function AiActivityGroup({
  steps,
  streaming,
  liveHeadline,
  totalDurationMs,
}: {
  steps: AiToolStep[];
  streaming?: boolean;
  liveHeadline?: string;
  totalDurationMs?: number;
}) {
  const [expanded, setExpanded] = useState(true);

  if (steps.length === 0 && !streaming) return null;

  const runningStep = steps.find((s) => s.status === 'running');
  const latestVerify = [...steps].reverse().find((s) => s.kind === 'verify');
  const summaryText = streaming
    ? runningStep?.label || liveHeadline || '正在思考与调用工作区工具...'
    : `已执行 ${steps.length} 个步骤${
        typeof latestVerify?.score === 'number' ? ` · 自检 ${latestVerify.score} 分` : ''
      }${totalDurationMs ? ` · ${formatDuration(totalDurationMs)}` : ''}`;

  return (
    <div data-testid="ai-activity-steps" className="mb-1.5 select-none">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="inline-flex max-w-full items-center gap-1.5 rounded-md py-0.5 pr-2 text-left text-[11.5px] font-medium text-fg-muted transition-colors hover:text-fg"
      >
        {streaming ? (
          <LoaderCircle size={13} className="shrink-0 animate-spin text-brand-text" />
        ) : (
          <CheckCircle2 size={13} className="shrink-0 text-emerald-500" />
        )}
        <span className="truncate">{summaryText}</span>
        {expanded ? (
          <ChevronDown size={12} className="shrink-0 text-fg-dim" />
        ) : (
          <ChevronRight size={12} className="shrink-0 text-fg-dim" />
        )}
      </button>

      {expanded && steps.length > 0 && (
        <div className="mt-1 space-y-0.5 border-l border-line pl-2.5">
          {steps.map((step) => (
            <AiProcessRow key={step.id} step={step} />
          ))}
        </div>
      )}
    </div>
  );
}

export function AiPanel({
  theme,
  title = 'Tokeny AI',
  subtitle,
  status = 'ready',
  emptyTitle = '描述你的需求，让 AI 协助完成',
  emptyDescription = '智能体会结合当前工作区上下文分步规划、调用工具并返回可交互结果。',
  starterPrompts,
  points = null,
  pointsPerCredit = 100,
  quotaExhausted = false,
  onRecharge,
  contextItems = [],
  onClearContext,
  sessions,
  activeSessionId,
  onSwitchSession,
  onCreateSession,
  onRenameSession,
  onDeleteSession,
  docked = true,
  hideDockToggle,
  onToggleDock,
  onClose,
  showSettings = false,
  settingsOpen = false,
  needsSetup = false,
  onToggleSettings,
  settingsContent,
  model,
  modelOptions = DEFAULT_MODELS,
  onModelChange,
  onManageModels,
  messages = [],
  prompts = [],
  tools = [],
  allowImageUpload = false,
  maxImages = 4,
  queuedMessages = [],
  onRemoveQueuedMessage,
  placeholder,
  busy = false,
  liveHeadline,
  onSend,
  onStop,
  onClear,
  onRegenerate,
  onBranch,
  onUndoMessage,
  onFeedback,
  onConfirm,
  onReject,
  onBlockAction,
  blockCustomRenderers,
  className,
}: AiPanelProps) {
  const workspace = useAiWorkspaceOptional();
  const { isCompact } = useWindowSizeClass();

  const [input, setInput] = useState('');
  const [innerModel, setInnerModel] = useState(modelOptions[0]?.value ?? 'tokeny-pro');
  const [copyState, setCopyState] = useState<{ id: string; status: 'copied' | 'failed' } | null>(null);
  const [feedbackMap, setFeedbackMap] = useState<Record<string, 'up' | 'down'>>({});
  const [attachments, setAttachments] = useState<AiAttachmentImage[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);
  const [modelMenuOpen, setModelMenuOpen] = useState(false);
  const [toolsMenuOpen, setToolsMenuOpen] = useState(false);
  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false,
  );

  const copyTimerRef = useRef<number | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const prevMsgCountRef = useRef<number>(messages.length);
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const modelTriggerRef = useRef<HTMLButtonElement | null>(null);
  const toolsTriggerRef = useRef<HTMLButtonElement | null>(null);

  const resolvedModel = model ?? innerModel;
  const activeModelOption = useMemo(
    () => modelOptions.find((m) => m.value === resolvedModel) ?? modelOptions[0],
    [modelOptions, resolvedModel],
  );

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

  // Auto-scroll message stream when new messages arrive or streaming begins (without cutting off initial top turn)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    if (messages.length > prevMsgCountRef.current || busy) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
    prevMsgCountRef.current = messages.length;
  }, [messages.length, busy]);

  // Close zoomed image lightbox on Escape
  useEffect(() => {
    if (!previewImageUrl) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        setPreviewImageUrl(null);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [previewImageUrl]);

  const isDarkTheme = theme === 'dark' || (theme === 'system' && systemDark);
  const isThinking = busy || status === 'thinking';

  const handleCopyMessage = async (msg: AiMessage) => {
    const text = typeof msg.content === 'string' ? msg.content : '';
    if (!text) return;
    const ok = await copyTextToClipboard(text);
    setCopyState({ id: msg.id, status: ok ? 'copied' : 'failed' });
    announceToScreenReader(ok ? '已复制回复内容' : '复制失败，请手动复制');
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setCopyState((cur) => (cur?.id === msg.id ? null : cur));
    }, 1600);
  };

  const addImageFiles = (files: File[]) => {
    if (!allowImageUpload || files.length === 0) return;
    const allowed = files.filter((f) => f.type.startsWith('image/'));
    if (allowed.length === 0) return;
    allowed.slice(0, Math.max(0, maxImages - attachments.length)).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setAttachments((prev) => {
            if (prev.length >= maxImages) return prev;
            return [
              ...prev,
              {
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                name: file.name,
                url: reader.result as string,
              },
            ];
          });
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const submit = (overrideText?: string) => {
    const text = (overrideText ?? input).trim();
    if ((!text && attachments.length === 0) || quotaExhausted) return;
    if (busy && !onRemoveQueuedMessage && !overrideText) return;
    const outgoingImages = attachments.length > 0 ? [...attachments] : undefined;
    onSend?.(text, outgoingImages);
    if (overrideText === undefined) {
      setInput('');
      setAttachments([]);
    }
  };

  const mergedContextItems = useMemo(() => {
    const wsItems = workspace?.contexts ?? [];
    if (wsItems.length === 0) return contextItems;
    const seen = new Set(contextItems.map((c) => c.label));
    return [
      ...contextItems,
      ...wsItems
        .filter((item) => !seen.has(item.label))
        .map((item) => ({ label: item.label, value: item.value })),
    ];
  }, [contextItems, workspace?.contexts]);

  const effectiveStarterPrompts = useMemo<AiStarterPrompt[]>(() => {
    if (starterPrompts && starterPrompts.length > 0) return starterPrompts;
    return prompts.slice(0, 4).map((p) => ({ title: p, prompt: p }));
  }, [prompts, starterPrompts]);

  const hasMultiSession = Boolean(sessions && sessions.length > 0 && onSwitchSession && onCreateSession);
  const showDockButton = Boolean(onToggleDock) && !(hideDockToggle ?? isCompact);

  const headerIconBtn =
    'inline-flex h-7 w-7 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-muted hover:text-fg disabled:cursor-not-allowed disabled:opacity-40';

  const findPrecedingUserMessage = (idx: number): AiMessage | undefined => {
    for (let i = idx - 1; i >= 0; i--) {
      if (messages[i].role === 'user') return messages[i];
    }
    return undefined;
  };

  const creditsChip =
    typeof points === 'number' ? (
      <CreditsPill
        points={points}
        pointsPerCredit={pointsPerCredit}
        onClick={onRecharge}
        className="h-6 px-2 text-[11px]"
      />
    ) : undefined;

  return (
    <section
      data-slot="ai-panel"
      data-theme={theme}
      className={cn(
        isDarkTheme && 'dark',
        'flex h-full min-h-[460px] flex-col overflow-hidden bg-surface text-fg',
        className,
      )}
    >
      {/* 1. Sleek 44px DiagramForge-Standard Copilot Header */}
      {hasMultiSession && sessions ? (
        <AiCopilotHeader
          title={title}
          sessions={sessions}
          activeSessionId={activeSessionId ?? sessions[0].id}
          streaming={isThinking}
          docked={docked}
          hideDockToggle={hideDockToggle}
          showSettings={showSettings}
          settingsOpen={settingsOpen}
          needsSetup={needsSetup}
          onSwitchSession={onSwitchSession!}
          onCreateSession={onCreateSession!}
          onRenameSession={onRenameSession}
          onDeleteSession={onDeleteSession}
          onClearMessages={onClear && messages.length > 0 ? onClear : undefined}
          onToggleDock={onToggleDock}
          onToggleSettings={onToggleSettings}
          onClose={onClose}
        />
      ) : (
        <header className="flex h-11 shrink-0 items-center justify-between gap-2 border-b border-line bg-surface px-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="relative inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand text-brand-foreground">
              <Sparkles size={13} />
              {isThinking && (
                <span className="absolute -right-0.5 -top-0.5 flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-85" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
              )}
            </span>
            <div className="flex min-w-0 items-baseline gap-1.5">
              <span className="truncate text-[13px] font-medium text-fg">{title}</span>
              {subtitle && <span className="hidden truncate text-[11px] text-fg-dim sm:inline">{subtitle}</span>}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-0.5">
            {onCreateSession && (
              <button
                type="button"
                title="新建对话"
                aria-label="新建对话"
                disabled={busy}
                onClick={onCreateSession}
                className={headerIconBtn}
              >
                <Plus size={14} />
              </button>
            )}
            {onClear && messages.length > 0 && (
              <button
                type="button"
                title="清空当前对话"
                aria-label="清空当前对话"
                disabled={busy}
                onClick={onClear}
                className={headerIconBtn}
              >
                <Eraser size={14} />
              </button>
            )}
            {showSettings && onToggleSettings && (
              <button
                type="button"
                title="模型与 API 设置"
                aria-label="模型与 API 设置"
                onClick={onToggleSettings}
                className={cn(headerIconBtn, 'relative', settingsOpen && 'bg-brand-soft text-brand-text')}
              >
                <Settings2 size={14} />
                {needsSetup && (
                  <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-amber-500" />
                )}
              </button>
            )}
            {showDockButton && (
              <button
                type="button"
                data-testid="ai-dock-toggle-btn"
                title={docked ? '切换为浮窗' : '停靠到右侧'}
                aria-label={docked ? '切换为浮窗' : '停靠到右侧'}
                onClick={onToggleDock}
                className={headerIconBtn}
              >
                {docked ? <PictureInPicture2 size={14} /> : <PanelRight size={14} />}
              </button>
            )}
            {onClose && (
              <button
                type="button"
                data-testid="ai-panel-close-btn"
                title="关闭面板"
                aria-label="关闭面板"
                onClick={onClose}
                className={headerIconBtn}
              >
                <X size={14} />
              </button>
            )}
          </div>
        </header>
      )}

      {/* Optional Collapsible Settings Pane */}
      {settingsOpen && settingsContent && (
        <div className="max-h-[48%] shrink-0 overflow-y-auto border-b border-line bg-subtle/60 p-3 tk-scrollbar">
          {settingsContent}
        </div>
      )}

      {/* 2. Borderless Conversation Stream (DiagramForge Standard) */}
      <div
        ref={scrollRef}
        data-testid="ai-chat-thread"
        className="flex-1 space-y-4 overflow-y-auto px-3.5 py-3.5 tk-scrollbar"
      >
        {messages.length === 0 ? (
          <div className="space-y-3.5 pt-2">
            <div className="space-y-1 px-0.5">
              <div className="flex items-center gap-1.5 text-[13.5px] font-medium text-fg">
                <Sparkles size={15} className="shrink-0 text-brand-text" />
                <span>{emptyTitle}</span>
              </div>
              <p className="text-[12px] leading-relaxed text-fg-muted">{emptyDescription}</p>
            </div>

            {effectiveStarterPrompts.length > 0 && (
              <div className="space-y-1.5">
                {effectiveStarterPrompts.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    disabled={busy || quotaExhausted}
                    onClick={() => submit(item.prompt)}
                    className="group flex w-full items-start gap-2.5 rounded-xl border border-line bg-subtle/45 p-2.5 text-left transition-colors hover:border-brand/50 hover:bg-brand-soft/35 disabled:opacity-45"
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-text dark:bg-brand/15">
                      {item.icon ?? <Layers size={13} />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[12.5px] font-medium text-fg transition-colors group-hover:text-brand-text">
                        {item.title}
                      </div>
                      {item.description && (
                        <div className="mt-0.5 truncate text-[11px] text-fg-muted">{item.description}</div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          messages.map((msg, idx) => {
            if (msg.role === 'user') {
              const rawText = typeof msg.content === 'string' ? msg.content : '';
              return (
                <div key={msg.id} className="group flex flex-col items-end">
                  {msg.images && msg.images.length > 0 && (
                    <div className="mb-1.5 flex max-w-[88%] flex-wrap justify-end gap-1.5">
                      {msg.images.map((img, i) => (
                        <button
                          key={img.id || i}
                          type="button"
                          title="查看大图"
                          onClick={() => setPreviewImageUrl(img.url)}
                          className="h-12 w-12 cursor-zoom-in overflow-hidden rounded-lg border border-line bg-surface"
                        >
                          <img src={img.url} alt={img.name ?? `附图 ${i + 1}`} className="h-full w-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="max-w-[88%] whitespace-pre-wrap break-words rounded-2xl rounded-tr-sm bg-brand px-3.5 py-2 text-[13px] leading-relaxed text-brand-foreground">
                    {msg.content}
                  </div>

                  <div className="mt-1 flex items-center gap-2 px-1 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100">
                    {rawText && (
                      <button
                        type="button"
                        title="复制消息"
                        onClick={() => void handleCopyMessage(msg)}
                        className="inline-flex items-center gap-0.5 text-[10.5px] text-fg-dim transition-colors hover:text-fg"
                      >
                        {copyState?.id === msg.id && copyState.status === 'copied' ? (
                          <Check size={10} className="text-emerald-500" />
                        ) : (
                          <Copy size={10} />
                        )}
                        <span>{copyState?.id === msg.id && copyState.status === 'copied' ? '已复制' : '复制'}</span>
                      </button>
                    )}
                    {rawText && onSend && (
                      <button
                        type="button"
                        title="重新发送"
                        onClick={() => onSend(rawText, msg.images)}
                        className="inline-flex items-center gap-0.5 text-[10.5px] text-fg-dim transition-colors hover:text-fg"
                      >
                        <RefreshCw size={10} />
                        <span>重试</span>
                      </button>
                    )}
                    {onBranch && (
                      <button
                        type="button"
                        title="从此处分支新会话"
                        onClick={() => onBranch(msg)}
                        className="inline-flex items-center gap-0.5 text-[10.5px] text-fg-dim transition-colors hover:text-brand-text"
                      >
                        <GitBranch size={10} />
                        <span>分支</span>
                      </button>
                    )}
                    {msg.timestamp && (
                      <time className="font-mono text-[10px] tabular-nums text-fg-dim">{msg.timestamp}</time>
                    )}
                  </div>
                </div>
              );
            }

            // Borderless Assistant Stream ("AI 无气泡")
            const isStreamingMsg = Boolean(msg.streaming || msg.status === 'streaming');
            const isErrorMsg = msg.status === 'error';
            const prevUser = findPrecedingUserMessage(idx);
            const usageStr = formatUsageSummary(msg.usage);

            return (
              <div key={msg.id} className="group space-y-2 py-0.5">
                {/* Collapsible Thinking / Tool Steps */}
                {((msg.steps && msg.steps.length > 0) || isStreamingMsg) && (
                  <AiActivityGroup
                    steps={msg.steps ?? []}
                    streaming={isStreamingMsg}
                    liveHeadline={liveHeadline}
                    totalDurationMs={msg.usage?.latencyMs}
                  />
                )}

                {/* Honest Error Card */}
                {isErrorMsg ? (
                  <div className="space-y-2 rounded-xl border border-red-500/25 bg-red-500/[0.08] px-3 py-2.5 text-[12px] text-red-700 dark:text-red-300">
                    <div className="flex items-start gap-1.5">
                      <XCircle size={14} className="mt-0.5 shrink-0 text-red-500" />
                      <div className="min-w-0 flex-1 leading-relaxed">{msg.content}</div>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 pl-5">
                      {prevUser && typeof prevUser.content === 'string' && onSend && (
                        <Button
                          size="sm"
                          variant="danger"
                          leadingIcon={<RefreshCw size={12} />}
                          onClick={() => onSend(prevUser.content as string, prevUser.images)}
                        >
                          重试请求
                        </Button>
                      )}
                      {showSettings && onToggleSettings && (
                        <Button
                          size="sm"
                          variant="secondary"
                          leadingIcon={<KeyRound size={12} />}
                          onClick={onToggleSettings}
                        >
                          检查模型配置
                        </Button>
                      )}
                      {msg.errorCode && (
                        <span className="ml-auto font-mono text-[10px] opacity-75">{msg.errorCode}</span>
                      )}
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Borderless Prose */}
                    {(msg.content !== undefined && msg.content !== '' && msg.content !== null) || isStreamingMsg ? (
                      <div className="whitespace-pre-wrap break-words text-[13px] leading-[1.68] text-fg">
                        {typeof msg.content === 'string' ? <AiProse text={msg.content} /> : msg.content}
                        {isStreamingMsg && (
                          <span className="ml-0.5 inline-block h-[13px] w-[2px] translate-y-[2px] animate-pulse rounded-full bg-brand" />
                        )}
                      </div>
                    ) : null}

                    {/* Generative UI Blocks */}
                    {msg.blocks && msg.blocks.length > 0 && (
                      <div className="w-full pt-0.5">
                        <AiBlockRenderer
                          blocks={msg.blocks}
                          customRenderers={blockCustomRenderers}
                          onAction={onBlockAction}
                        />
                      </div>
                    )}

                    {/* Clickable Reference Chips */}
                    {msg.references && msg.references.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {msg.references.map((refItem) => (
                          <button
                            key={refItem.id}
                            type="button"
                            onClick={refItem.onClick}
                            className="inline-flex items-center gap-1 rounded-md bg-brand-soft px-2 py-0.5 text-[11px] font-medium text-brand-text transition-colors hover:bg-brand/15 dark:bg-brand/15"
                          >
                            <ExternalLink size={10} />
                            <span>{refItem.label}</span>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Inline Action Confirmation Card */}
                    {msg.confirmation && (
                      <div className="w-full rounded-xl border border-line bg-subtle/70 p-3">
                        <div className="text-xs font-medium text-fg">{msg.confirmation.title}</div>
                        {msg.confirmation.description && (
                          <div className="mt-1 text-[11.5px] leading-relaxed text-fg-muted">
                            {msg.confirmation.description}
                          </div>
                        )}
                        {msg.confirmation.confirmed ? (
                          <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                            <Check size={12} />
                            已确认执行
                          </div>
                        ) : (
                          <div className="mt-2.5 flex items-center gap-2">
                            <Button size="sm" variant="primary" onClick={() => onConfirm?.(msg)}>
                              {msg.confirmation.confirmLabel ?? '确认执行'}
                            </Button>
                            <Button size="sm" variant="secondary" onClick={() => onReject?.(msg)}>
                              {msg.confirmation.cancelLabel ?? '取消'}
                            </Button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Subtle Diff Chips, Usage Meta & Hover Actions */}
                    {!isStreamingMsg && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {msg.stats?.added ? (
                            <span className="inline-flex items-center rounded bg-emerald-500/12 px-1.5 py-0.5 font-mono text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                              +{msg.stats.added} 新增
                            </span>
                          ) : null}
                          {msg.stats?.updated ? (
                            <span className="inline-flex items-center rounded bg-sky-500/12 px-1.5 py-0.5 font-mono text-[10px] font-medium text-sky-600 dark:text-sky-400">
                              ~{msg.stats.updated} 修改
                            </span>
                          ) : null}
                          {msg.stats?.removed ? (
                            <span className="inline-flex items-center rounded bg-red-500/12 px-1.5 py-0.5 font-mono text-[10px] font-medium text-red-600 dark:text-red-400">
                              -{msg.stats.removed} 清理
                            </span>
                          ) : null}
                          {msg.undoable && !msg.undone && onUndoMessage && (
                            <button
                              type="button"
                              onClick={() => onUndoMessage(msg)}
                              className="inline-flex items-center gap-1 rounded-md border border-line bg-surface px-2 py-0.5 text-[10.5px] font-medium text-fg-secondary transition-colors hover:border-line-strong hover:text-fg"
                            >
                              <RotateCcw size={10} />
                              <span>撤销变更</span>
                            </button>
                          )}
                          {msg.undone && (
                            <span className="text-[10.5px] text-fg-dim">已撤销变更</span>
                          )}
                        </div>

                        <div className="flex items-center gap-1 text-[10.5px] text-fg-dim">
                          {usageStr && (
                            <span className="mr-1 font-mono text-[10px] tabular-nums">{usageStr}</span>
                          )}
                          <div className="flex items-center gap-0.5 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100">
                            {typeof msg.content === 'string' && msg.content.length > 0 && (
                              <button
                                type="button"
                                title="复制回复"
                                aria-label="复制回复"
                                onClick={() => void handleCopyMessage(msg)}
                                className="inline-flex h-6 items-center gap-1 rounded-md px-1.5 transition-colors hover:bg-muted hover:text-fg"
                              >
                                {copyState?.id === msg.id && copyState.status === 'copied' ? (
                                  <Check size={11} className="text-emerald-500" />
                                ) : (
                                  <Copy size={11} />
                                )}
                              </button>
                            )}
                            {onRegenerate && (
                              <button
                                type="button"
                                title="重新生成"
                                aria-label="重新生成"
                                onClick={() => onRegenerate(msg)}
                                className="inline-flex h-6 w-6 items-center justify-center rounded-md transition-colors hover:bg-muted hover:text-fg"
                              >
                                <RefreshCw size={11} />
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
                                'inline-flex h-6 w-6 items-center justify-center rounded-md transition-colors hover:bg-muted hover:text-fg',
                                feedbackMap[msg.id] === 'up' && 'text-emerald-500',
                              )}
                            >
                              <ThumbsUp size={11} />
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
                                'inline-flex h-6 w-6 items-center justify-center rounded-md transition-colors hover:bg-muted hover:text-fg',
                                feedbackMap[msg.id] === 'down' && 'text-red-500',
                              )}
                            >
                              <ThumbsDown size={11} />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* 3. Sleek All-in-One DiagramForge Bottom Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="shrink-0 border-t border-line bg-surface p-2.5"
      >
        {quotaExhausted ? (
          <div className="flex items-center justify-between gap-3 rounded-xl bg-amber-500/[0.1] px-3 py-2.5 text-xs text-amber-700 dark:text-amber-300">
            <span className="flex items-center gap-1.5 font-medium">
              <Zap size={13} className="shrink-0" />
              积分余额不足，充值后继续使用 AI 助手
            </span>
            {onRecharge && (
              <Button size="sm" variant="primary" onClick={onRecharge}>
                去充值
              </Button>
            )}
          </div>
        ) : (
          <div
            onDragOver={(e: DragEvent<HTMLDivElement>) => {
              if (!allowImageUpload || !e.dataTransfer.types.includes('Files')) return;
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={(e: DragEvent<HTMLDivElement>) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragActive(false);
            }}
            onDrop={(e: DragEvent<HTMLDivElement>) => {
              if (!allowImageUpload || !e.dataTransfer.types.includes('Files')) return;
              e.preventDefault();
              setDragActive(false);
              addImageFiles(Array.from(e.dataTransfer.files));
            }}
            className={cn(
              'rounded-2xl border p-2.5 transition-colors focus-within:border-brand focus-within:bg-surface',
              dragActive ? 'border-brand bg-brand-soft/35' : 'border-line bg-subtle',
            )}
          >
            {/* Context & Inline Quick Actions Strip (compact inside composer) */}
            {(mergedContextItems.length > 0 || (prompts.length > 0 && messages.length > 0)) && (
              <div className="mb-2 space-y-1.5 border-b border-line pb-2">
                {mergedContextItems.length > 0 && (
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <div className="flex min-w-0 items-center gap-1.5 overflow-x-auto tk-scrollbar-none">
                      <Zap size={11} className="shrink-0 text-brand-text" />
                      {mergedContextItems.map((ctxItem, i) => (
                        <span
                          key={`${ctxItem.label}-${i}`}
                          className="inline-flex shrink-0 items-center gap-1 rounded bg-surface px-1.5 py-0.5 text-[10.5px] text-fg-secondary"
                        >
                          <span className="text-fg-dim">{ctxItem.label}</span>
                          <span className="font-medium text-fg">{ctxItem.value}</span>
                        </span>
                      ))}
                    </div>
                    {onClearContext && (
                      <button
                        type="button"
                        onClick={onClearContext}
                        className="shrink-0 text-[10.5px] text-fg-muted hover:text-fg"
                      >
                        清除
                      </button>
                    )}
                  </div>
                )}

                {prompts.length > 0 && messages.length > 0 && (
                  <div className="flex items-center gap-1 overflow-x-auto tk-scrollbar-none">
                    {prompts.map((p) => (
                      <button
                        key={p}
                        type="button"
                        disabled={busy}
                        onClick={() => submit(p)}
                        className="shrink-0 rounded-md bg-surface px-2 py-0.5 text-[11px] text-fg-secondary transition-colors hover:bg-muted hover:text-brand-text disabled:opacity-45"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Queued Follow-Up Strip */}
            {queuedMessages.length > 0 && (
              <div className="mb-2 space-y-1 border-b border-line pb-2">
                {queuedMessages.map((q) => (
                  <div
                    key={q.id}
                    className="flex items-center gap-1.5 rounded-lg bg-surface px-2 py-1 text-[11px] text-fg-secondary"
                  >
                    <span className="shrink-0 font-medium text-brand-text">排队中</span>
                    <span className="min-w-0 flex-1 truncate">{q.text}</span>
                    {onRemoveQueuedMessage && (
                      <button
                        type="button"
                        aria-label="移除排队消息"
                        onClick={() => onRemoveQueuedMessage(q.id)}
                        className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded text-fg-dim hover:bg-muted hover:text-fg"
                      >
                        <X size={11} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Image Attachment Thumbnails */}
            {attachments.length > 0 && (
              <div className="mb-2 flex flex-wrap gap-1.5">
                {attachments.map((img) => (
                  <div
                    key={img.id}
                    className="relative h-12 w-12 overflow-hidden rounded-lg border border-line bg-surface"
                  >
                    <img src={img.url} alt={img.name ?? '待发送图片'} className="h-full w-full object-cover" />
                    <button
                      type="button"
                      aria-label="移除图片"
                      onClick={() => setAttachments((cur) => cur.filter((a) => a.id !== img.id))}
                      className="absolute right-0.5 top-0.5 inline-flex h-4 w-4 items-center justify-center rounded bg-surface/90 text-fg-muted hover:text-fg"
                    >
                      <X size={10} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Main Textarea */}
            <textarea
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onPaste={(e) => {
                if (!allowImageUpload) return;
                const files = Array.from(e.clipboardData.files).filter((f) => f.type.startsWith('image/'));
                if (files.length === 0) return;
                e.preventDefault();
                addImageFiles(files);
              }}
              onKeyDown={(e) => {
                if (!isImeComposing(e) && e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  submit();
                }
              }}
              placeholder={
                placeholder ??
                (busy
                  ? 'AI 正在生成中…'
                  : '输入指令，AI 会结合当前工作区上下文处理（Enter 发送，Shift + Enter 换行）')
              }
              className="w-full resize-none border-0 bg-transparent text-[12.5px] leading-relaxed text-fg outline-none placeholder:text-fg-dim"
            />

            {/* Bottom Composer Action Bar: Model Pill + Image + Tools | Send/Stop */}
            <div className="mt-1.5 flex items-center justify-between gap-1.5">
              <div className="flex min-w-0 flex-1 items-center gap-1">
                {/* Compact Model Selector Pill */}
                {modelOptions.length > 0 && (
                  <>
                    <button
                      ref={modelTriggerRef}
                      type="button"
                      data-testid="ai-model-selector"
                      aria-haspopup="listbox"
                      aria-expanded={modelMenuOpen}
                      onClick={() => setModelMenuOpen((v) => !v)}
                      className="inline-flex h-6 max-w-[168px] items-center gap-1.5 rounded-lg bg-surface px-2 text-[11px] font-medium text-fg-secondary transition-colors hover:bg-muted hover:text-fg"
                    >
                      <span
                        className={cn(
                          'h-1.5 w-1.5 shrink-0 rounded-full',
                          needsSetup ? 'bg-amber-500' : 'bg-emerald-500',
                        )}
                      />
                      <span className="truncate">{activeModelOption?.label ?? resolvedModel}</span>
                      <ChevronDown
                        size={11}
                        className={cn('shrink-0 text-fg-dim transition-transform', modelMenuOpen && 'rotate-180')}
                      />
                    </button>

                    <FloatingSurface
                      open={modelMenuOpen}
                      onClose={() => setModelMenuOpen(false)}
                      triggerRef={modelTriggerRef}
                      placement="top"
                      align="start"
                      offset={6}
                      minWidth={228}
                      estimatedHeight={200}
                      popoverMode="auto"
                      className="rounded-xl border border-line bg-elevated p-1.5 text-fg shadow-tk-lg dark:shadow-tk-dark-md"
                    >
                      <div className="px-2 py-1 text-[10.5px] font-medium text-fg-dim">切换大模型</div>
                      <div className="space-y-0.5">
                        {modelOptions.map((opt) => {
                          const selected = opt.value === resolvedModel;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => {
                                if (model === undefined) setInnerModel(opt.value);
                                onModelChange?.(opt.value);
                                setModelMenuOpen(false);
                              }}
                              className={cn(
                                'flex w-full items-start justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition-colors',
                                selected
                                  ? 'bg-brand-soft/60 text-brand-text dark:bg-brand/15'
                                  : 'text-fg hover:bg-muted',
                              )}
                            >
                              <div className="min-w-0">
                                <div className="truncate text-xs font-medium">{opt.label}</div>
                                {opt.description && (
                                  <div className="truncate text-[10.5px] text-fg-muted">{opt.description}</div>
                                )}
                              </div>
                              {selected && <Check size={12} className="mt-0.5 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                      {onManageModels && (
                        <div className="mt-1 border-t border-line pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              setModelMenuOpen(false);
                              onManageModels();
                            }}
                            className="flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-medium text-brand-text hover:bg-brand-soft/45"
                          >
                            <Plus size={12} />
                            <span>管理 / 接入自定义模型</span>
                          </button>
                        </div>
                      )}
                    </FloatingSurface>
                  </>
                )}

                {/* Image Upload Button */}
                {allowImageUpload && (
                  <>
                    <button
                      type="button"
                      title="添加图片（截图、草图或白板照片）"
                      aria-label="添加图片"
                      onClick={() => imageInputRef.current?.click()}
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-muted hover:text-fg"
                    >
                      <ImagePlus size={14} />
                    </button>
                    <input
                      ref={imageInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      multiple
                      className="hidden"
                      onChange={(e: ChangeEvent<HTMLInputElement>) => {
                        addImageFiles(Array.from(e.target.files ?? []));
                        e.target.value = '';
                      }}
                    />
                  </>
                )}

                {/* Compact Tools Popover Menu */}
                {tools.length > 0 && (
                  <>
                    <button
                      ref={toolsTriggerRef}
                      type="button"
                      data-testid="ai-tools-trigger"
                      aria-haspopup="menu"
                      aria-expanded={toolsMenuOpen}
                      onClick={() => setToolsMenuOpen((v) => !v)}
                      className={cn(
                        'inline-flex h-6 shrink-0 items-center gap-1 rounded-lg px-1.5 text-[11px] font-medium transition-colors',
                        toolsMenuOpen
                          ? 'bg-brand-soft text-brand-text'
                          : 'text-fg-muted hover:bg-muted hover:text-fg',
                      )}
                    >
                      <Wand2 size={12} />
                      <span>工具</span>
                    </button>

                    <FloatingSurface
                      open={toolsMenuOpen}
                      onClose={() => setToolsMenuOpen(false)}
                      triggerRef={toolsTriggerRef}
                      placement="top"
                      align="start"
                      offset={6}
                      minWidth={208}
                      estimatedHeight={180}
                      popoverMode="auto"
                      className="rounded-xl border border-line bg-elevated p-1 text-fg shadow-tk-lg dark:shadow-tk-dark-md"
                    >
                      {tools.map((tool) => (
                        <button
                          key={tool.id}
                          type="button"
                          disabled={tool.disabled}
                          onClick={() => {
                            setToolsMenuOpen(false);
                            tool.onClick();
                          }}
                          className={cn(
                            'flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[12px] transition-colors disabled:opacity-45',
                            tool.danger
                              ? 'text-red-600 hover:bg-red-500/10 dark:text-red-400'
                              : 'text-fg-secondary hover:bg-muted hover:text-fg',
                          )}
                        >
                          {tool.icon && <span className="inline-flex shrink-0">{tool.icon}</span>}
                          <span className="truncate">{tool.label}</span>
                        </button>
                      ))}
                    </FloatingSurface>
                  </>
                )}
              </div>

              {/* Right Credits Pill + Circular Send / Stop Action */}
              <div className="flex shrink-0 items-center gap-1.5">
                {creditsChip}
                {busy ? (
                  <button
                    type="button"
                    data-testid="ai-stop-btn"
                    aria-label="停止生成"
                    title="停止生成"
                    onClick={onStop}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F53F3F] text-white transition-colors hover:bg-[#F76560] dark:bg-[#CB2634]"
                  >
                    <Square size={10} className="fill-current" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    data-testid="ai-send-btn"
                    aria-label="发送消息"
                    title="发送 (Enter)"
                    disabled={!input.trim() && attachments.length === 0}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground transition-colors hover:bg-brand-hover disabled:bg-muted disabled:text-fg-dim"
                  >
                    <ArrowUp size={14} strokeWidth={2.4} />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </form>

      {/* Portaled Image Lightbox Preview */}
      {previewImageUrl &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-label="图片预览"
            onClick={() => setPreviewImageUrl(null)}
            className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/70 p-6"
          >
            <img
              src={previewImageUrl}
              alt="图片预览"
              className="max-h-full max-w-full rounded-xl bg-surface shadow-tk-lg"
            />
          </div>,
          document.body,
        )}
    </section>
  );
}
