import { type ReactNode } from 'react';
export interface ContextMenuItem {
    key: string;
    label?: ReactNode;
    icon?: ReactNode;
    shortcut?: string;
    danger?: boolean;
    disabled?: boolean;
    checked?: boolean;
    divider?: boolean;
    groupTitle?: string;
    onSelect?: () => void;
}
export interface ContextMenuProps {
    open: boolean;
    x: number;
    y: number;
    items: ContextMenuItem[];
    onClose: () => void;
    minWidth?: number;
    className?: string;
}
/**
 * Coordinate-anchored context menu rendered in the native Popover Top Layer (with Portal fallback),
 * automatic viewport collision clamping, ARIA arrow-key navigation, and priority Escape capture.
 */
export declare function ContextMenu({ open, x, y, items, onClose, minWidth, className, }: ContextMenuProps): import("react").JSX.Element | null;
