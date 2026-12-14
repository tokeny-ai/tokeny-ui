import { type ReactNode } from 'react';
import type { ThemeMode } from '../lib/types';
import { type AiBlockCustomRenderer, type AiBlockNode } from './AiBlockRenderer';
import { type SelectOption } from './Select';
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
    points?: number | null;
    pointsPerCredit?: number;
    quotaExhausted?: boolean;
    onRecharge?: () => void;
    contextItems?: Array<{
        label: string;
        value: string;
    }>;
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
export declare function AiPanel({ theme, title, subtitle, status, points, pointsPerCredit, quotaExhausted, onRecharge, contextItems, model, modelOptions, onModelChange, messages, prompts, busy, onSend, onStop, onClear, onRegenerate, onFeedback, onConfirm, onReject, onBlockAction, blockCustomRenderers, className, }: AiPanelProps): import("react").JSX.Element;
