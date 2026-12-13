import { type ReactNode } from 'react';
import type { Size, Tone } from '../lib/types';
import { type FloatingPlacement } from '../lib/useFloating';
export type DialogSize = Size | 'xl' | '2xl';
export interface DialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title?: ReactNode;
    description?: ReactNode;
    headerExtra?: ReactNode;
    hideHeader?: boolean;
    size?: DialogSize;
    tone?: 'default' | 'warning' | 'danger';
    closeOnBackdrop?: boolean;
    closeOnEsc?: boolean;
    /** 移动端/窄嵌入屏 (<600px) 自动变为 Android BottomSheet 底部滑出形态（默认 true） */
    mobileSheet?: boolean;
    footer?: ReactNode;
    children: ReactNode;
    className?: string;
    bodyClassName?: string;
    testId?: string;
}
export declare function Dialog({ open, onOpenChange, title, description, headerExtra, hideHeader, size, tone, closeOnBackdrop, closeOnEsc, mobileSheet, footer, children, className, bodyClassName, testId, }: DialogProps): import("react").JSX.Element | null;
export interface ConfirmDialogProps {
    open?: boolean;
    title: ReactNode;
    message: ReactNode;
    confirmLabel?: string;
    cancelLabel?: string;
    danger?: boolean;
    onConfirm: () => Promise<void> | void;
    onClose: () => void;
    testId?: string;
}
export declare function ConfirmDialog({ open, title, message, confirmLabel, cancelLabel, danger, onConfirm, onClose, testId, }: ConfirmDialogProps): import("react").JSX.Element;
export interface PromptDialogProps {
    open?: boolean;
    title: ReactNode;
    label: string;
    initialValue?: string;
    placeholder?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    maxLength?: number;
    onSubmit: (value: string) => Promise<void> | void;
    onClose: () => void;
    testId?: string;
}
export declare function PromptDialog({ open, title, label, initialValue, placeholder, confirmLabel, cancelLabel, maxLength, onSubmit, onClose, testId, }: PromptDialogProps): import("react").JSX.Element;
export interface DrawerProps {
    open: boolean;
    onClose?: () => void;
    onOpenChange?: (open: boolean) => void;
    title: ReactNode;
    description?: ReactNode;
    extra?: ReactNode;
    side?: 'left' | 'right' | 'top' | 'bottom';
    size?: Size;
    maskClosable?: boolean;
    /** 限制在最近的 relative 容器内滑出（默认 false，挂载至浏览器顶层视口）；适用于嵌入式分栏与自适应壳层 */
    contained?: boolean;
    footer?: ReactNode;
    bodyClassName?: string;
    testId?: string;
    children: ReactNode;
}
export declare function Drawer({ open, onClose, onOpenChange, title, description, extra, side, size, maskClosable, contained, footer, bodyClassName, testId, children, }: DrawerProps): import("react").JSX.Element | null;
export declare function Popover({ trigger, title, content, placement, align, showArrow, className, }: {
    trigger: ReactNode;
    title?: ReactNode;
    content: ReactNode;
    placement?: FloatingPlacement;
    align?: 'start' | 'center' | 'end';
    showArrow?: boolean;
    className?: string;
}): import("react").JSX.Element;
export interface DropdownMenuItem {
    id: string;
    label: ReactNode;
    description?: ReactNode;
    icon?: ReactNode;
    shortcut?: string;
    checked?: boolean;
    dividerBefore?: boolean;
    danger?: boolean;
    disabled?: boolean;
    testId?: string;
    onSelect?: () => void;
}
export declare function DropdownMenu({ trigger, items, align, }: {
    trigger: ReactNode;
    items: DropdownMenuItem[];
    align?: 'start' | 'end';
}): import("react").JSX.Element;
export declare function Tooltip({ label, shortcut, placement, children, }: {
    label: ReactNode;
    shortcut?: string;
    placement?: FloatingPlacement;
    children: ReactNode;
}): import("react").JSX.Element;
export interface PopconfirmProps {
    title: ReactNode;
    description?: ReactNode;
    confirmText?: string;
    cancelText?: string;
    tone?: 'danger' | 'warning' | 'brand';
    onConfirm?: () => void;
    onCancel?: () => void;
    placement?: FloatingPlacement;
    align?: 'start' | 'end' | 'center';
    children: ReactNode;
}
export declare function Popconfirm({ title, description, confirmText, cancelText, tone, onConfirm, onCancel, placement, align, children, }: PopconfirmProps): import("react").JSX.Element;
export interface ToastItem {
    id: string;
    title: string;
    description?: string;
    tone?: Tone;
    duration?: number;
    action?: {
        label: string;
        onClick: () => void;
    };
}
interface ToastContextValue {
    push: (item: Omit<ToastItem, 'id'>) => void;
    dismiss: (id: string) => void;
}
export declare function useToast(): ToastContextValue;
export interface ToastViewportProps {
    items: ToastItem[];
    onDismiss: (id: string) => void;
    onPause?: (id: string) => void;
    onResume?: (id: string) => void;
    /** Internal: suppress container aria-live when parent provider announces via ariaNotify */
    suppressLiveRegion?: boolean;
    className?: string;
}
/** 受控 Toast 队列渲染器（常驻无障碍通知区域 + 原生 popover="manual" Top-Layer） */
export declare function ToastViewport({ items, onDismiss, onPause, onResume, suppressLiveRegion, className, }: ToastViewportProps): import("react").JSX.Element | null;
export declare function ToastProvider({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export interface CommandItem {
    id: string;
    label: string;
    description?: string;
    group?: string;
    shortcut?: string;
    icon?: ReactNode;
    onSelect?: () => void;
}
export declare function CommandPalette({ open, onClose, items, placeholder, }: {
    open: boolean;
    onClose: () => void;
    items: CommandItem[];
    placeholder?: string;
}): import("react").JSX.Element | null;
export {};
