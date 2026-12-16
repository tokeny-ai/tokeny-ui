import { type ReactNode } from 'react';
import type { ThemeMode } from '../lib/types';
import { type AiBlockCustomRenderer, type AiBlockNode } from './AiBlockRenderer';
import { type AiCopilotSession } from './AiCopilotBlocks';
import type { SelectOption } from './Select';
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
    contextItems?: Array<{
        label: string;
        value: string;
    }>;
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
export declare function AiPanel({ theme, title, subtitle, status, emptyTitle, emptyDescription, starterPrompts, points, pointsPerCredit, quotaExhausted, onRecharge, contextItems, onClearContext, sessions, activeSessionId, onSwitchSession, onCreateSession, onRenameSession, onDeleteSession, docked, hideDockToggle, onToggleDock, onClose, showSettings, settingsOpen, needsSetup, onToggleSettings, settingsContent, model, modelOptions, onModelChange, onManageModels, messages, prompts, tools, allowImageUpload, maxImages, queuedMessages, onRemoveQueuedMessage, placeholder, busy, liveHeadline, onSend, onStop, onClear, onRegenerate, onBranch, onUndoMessage, onFeedback, onConfirm, onReject, onBlockAction, blockCustomRenderers, className, }: AiPanelProps): import("react").JSX.Element;
