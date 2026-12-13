import { type ReactNode, type RefObject } from 'react';
import type { Size } from '../lib/types';
import { type AiPendingAction } from '../lib/aiWorkspace';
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
export declare function AiThoughtChain({ title, status, steps, durationMs, defaultOpen, className, testId, }: AiThoughtChainProps): import("react").JSX.Element;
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
export declare function AiDraftHighlight({ active, label, previousSummary, onAccept, onReject, acceptLabel, rejectLabel, children, className, testId, }: AiDraftHighlightProps): import("react").JSX.Element;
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
export declare function AiGhostInput({ value, onChange, suggestion, onAcceptSuggestion, onSubmit, onAiTrigger, aiLabel, placeholder, loading, disabled, size, className, testId, }: AiGhostInputProps): import("react").JSX.Element;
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
export declare function AiSelectionToolbar({ open, onClose, anchorRef, actions, onAsk, askPlaceholder, placement, className, testId, }: AiSelectionToolbarProps): import("react").JSX.Element;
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
export declare function AiApprovalBar({ items: itemsProp, recentExecutions: recentProp, onApprove: onApproveProp, onReject: onRejectProp, onApproveAll: onApproveAllProp, onRejectAll: onRejectAllProp, onUndo: onUndoProp, className, testId, }: AiApprovalBarProps): import("react").JSX.Element | null;
