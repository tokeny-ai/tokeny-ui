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
 * Coordinate-anchored context menu rendered in a Portal with automatic viewport collision clamping
 * and priority Escape-stack capture so closing it never disturbs canvas selection or outer dialogs.
 */
export declare function ContextMenu({ open, x, y, items, onClose, minWidth, className, }: ContextMenuProps): import("react").ReactPortal | null;
