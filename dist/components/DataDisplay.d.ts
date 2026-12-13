import { type HTMLAttributes, type ReactNode } from 'react';
import type { Size, Tone } from '../lib/types';
export type CardVariant = 'default' | 'elevated' | 'glass' | 'bordered';
export declare function Card({ className, interactive, variant, loading, children, ...props }: HTMLAttributes<HTMLDivElement> & {
    interactive?: boolean;
    variant?: CardVariant;
    loading?: boolean;
}): import("react").JSX.Element;
export declare function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>): import("react").JSX.Element;
export declare function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>): import("react").JSX.Element;
export declare function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>): import("react").JSX.Element;
export declare function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>): import("react").JSX.Element;
export declare function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>): import("react").JSX.Element;
export interface CollapseItemData {
    key: string;
    title: ReactNode;
    extra?: ReactNode;
    content: ReactNode;
}
export declare function Collapse({ items, defaultActiveKeys, accordion, className, }: {
    items: CollapseItemData[];
    defaultActiveKeys?: string[];
    accordion?: boolean;
    className?: string;
}): import("react").JSX.Element;
export interface TreeNode {
    key: string;
    title: ReactNode;
    icon?: ReactNode;
    extra?: ReactNode;
    children?: TreeNode[];
}
export interface TreeProps {
    data: TreeNode[];
    checkable?: boolean;
    searchable?: boolean;
    searchPlaceholder?: string;
    defaultExpandedKeys?: string[];
    selectedKey?: string;
    onSelect?: (node: TreeNode) => void;
    checkedKeys?: string[];
    onCheck?: (keys: string[]) => void;
    className?: string;
}
export declare function Tree({ data, checkable, searchable, searchPlaceholder, defaultExpandedKeys, selectedKey, onSelect, checkedKeys, onCheck, className, }: TreeProps): import("react").JSX.Element;
export interface UploadFileItem {
    uid: string;
    name: string;
    size: number;
    previewUrl?: string;
    isBlobUrl?: boolean;
}
export interface UploadProps {
    multiple?: boolean;
    accept?: string;
    maxSizeMB?: number;
    maxCount?: number;
    disabled?: boolean;
    listType?: 'text' | 'picture';
    hint?: ReactNode;
    onChange?: (files: UploadFileItem[]) => void;
    onError?: (reason: string) => void;
    className?: string;
}
export declare function Upload({ multiple, accept, maxSizeMB, maxCount, disabled, listType, hint, onChange, onError, className, }: UploadProps): import("react").JSX.Element;
export declare function Avatar({ name, src, size, status, className, }: {
    name: string;
    src?: string;
    size?: Size;
    status?: 'online' | 'busy' | 'offline';
    className?: string;
}): import("react").JSX.Element;
export declare function AvatarGroup({ people, max, size, }: {
    people: Array<{
        name: string;
        src?: string;
    }>;
    max?: number;
    size?: Size;
}): import("react").JSX.Element;
export declare function Statistic({ label, value, prefix, suffix, delta, deltaTone, icon, sparkline, className, }: {
    label: ReactNode;
    value: ReactNode;
    prefix?: ReactNode;
    suffix?: ReactNode;
    delta?: ReactNode;
    deltaTone?: 'success' | 'danger' | 'neutral';
    icon?: ReactNode;
    sparkline?: number[];
    className?: string;
}): import("react").JSX.Element;
export declare function Progress({ value, label, tone, size, variant, striped, indeterminate, ariaLabel, className, }: {
    value: number;
    label?: ReactNode;
    tone?: 'brand' | 'success' | 'warning' | 'danger';
    size?: Size;
    variant?: 'line' | 'circle';
    striped?: boolean;
    indeterminate?: boolean;
    ariaLabel?: string;
    className?: string;
}): import("react").JSX.Element;
export declare function Skeleton({ className, }: {
    className?: string;
}): import("react").JSX.Element;
export declare function EmptyState({ icon, title, description, action, className, }: {
    icon?: ReactNode;
    title: ReactNode;
    description?: ReactNode;
    action?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export declare function Alert({ tone, title, description, action, closable, onClose, banner, className, }: {
    tone?: Tone;
    title: ReactNode;
    description?: ReactNode;
    action?: ReactNode;
    closable?: boolean;
    onClose?: () => void;
    banner?: boolean;
    className?: string;
}): import("react").JSX.Element | null;
