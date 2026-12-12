import { type ReactNode } from 'react';
import type { ThemeMode } from '../lib/types';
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
}
export interface AiPanelProps {
    theme?: ThemeMode;
    title?: string;
    subtitle?: string;
    status?: 'ready' | 'thinking' | 'offline';
    points?: number;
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
    className?: string;
}
export declare function AiPanel({ theme, title, subtitle, status, points, quotaExhausted, onRecharge, contextItems, model, modelOptions, onModelChange, messages, prompts, busy, onSend, onStop, onClear, onRegenerate, onFeedback, onConfirm, onReject, className, }: AiPanelProps): import("react").JSX.Element;
