import { type ReactNode, type RefObject } from 'react';
import type { Size } from '../lib/types';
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
export declare function AiCopilotHeader({ title, sessions, activeSessionId, streaming, docked, hideDockToggle, showSettings, settingsOpen, needsSetup, headerExtra, onSwitchSession, onCreateSession, onRenameSession, onDeleteSession, onClearMessages, onToggleDock, onToggleSettings, onClose, className, }: AiCopilotHeaderProps): import("react").JSX.Element;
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
export declare function AiProposalCard({ title, baseRevision, impactSummary, changes, status, busy, onApply, onReject, onRegenerate, className, }: AiProposalCardProps): import("react").JSX.Element;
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
    providerOptions?: Array<{
        value: string;
        label: string;
    }>;
    className?: string;
}
export declare function AiSettingsDrawer({ value, onSave, onTestConnection, onClose, providerOptions, className, }: AiSettingsDrawerProps): import("react").JSX.Element;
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
/**
 * 统一 AI 一句话快速生成栏：
 * - 严格对齐全库 32 / 36 / 42px 三档高度阶梯，与同排 Button / Input / Select 像素级齐平
 * - 右侧内嵌动作按钮保持上/右/下严密等距（3px / 4px），消除空隙失衡
 */
export declare function AiPromptBar({ value, defaultValue, onChange, onSubmit, placeholder, actionLabel, leadingIcon, size, loading, disabled, clearable, inputRef, testId, inputTestId, submitTestId, className, }: AiPromptBarProps): import("react").JSX.Element;
