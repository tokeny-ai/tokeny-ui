import { type ReactNode } from 'react';
import type { Tone } from '../lib/types';
export interface DescriptionItem {
    key: string;
    label: ReactNode;
    value: ReactNode;
    span?: 1 | 2 | 3;
}
export interface DescriptionsProps {
    title?: ReactNode;
    extra?: ReactNode;
    items: DescriptionItem[];
    columns?: 1 | 2 | 3;
    bordered?: boolean;
    className?: string;
}
export declare function Descriptions({ title, extra, items, columns, bordered, className, }: DescriptionsProps): import("react").JSX.Element;
export interface TimelineItem {
    id: string;
    title: ReactNode;
    description?: ReactNode;
    time?: ReactNode;
    tone?: Tone;
    icon?: ReactNode;
    active?: boolean;
    extra?: ReactNode;
}
export declare function Timeline({ items, className, }: {
    items: TimelineItem[];
    className?: string;
}): import("react").JSX.Element;
export type ResultStatus = 'success' | 'error' | 'warning' | 'info' | '403' | '404' | 'credits';
export interface ResultProps {
    status?: ResultStatus;
    title: ReactNode;
    subtitle?: ReactNode;
    icon?: ReactNode;
    extra?: ReactNode;
    children?: ReactNode;
    className?: string;
}
export declare function Result({ status, title, subtitle, icon, extra, children, className, }: ResultProps): import("react").JSX.Element;
export interface BannerProps {
    tone?: 'brand' | 'info' | 'warning' | 'danger' | 'success';
    icon?: ReactNode;
    children: ReactNode;
    action?: ReactNode;
    closable?: boolean;
    onClose?: () => void;
    className?: string;
}
export declare function Banner({ tone, icon, children, action, closable, onClose, className, }: BannerProps): import("react").JSX.Element | null;
export interface ImagePreviewItem {
    src: string;
    alt?: string;
    caption?: string;
}
export interface ImagePreviewProps {
    open: boolean;
    onClose: () => void;
    images: ImagePreviewItem[];
    initialIndex?: number;
}
export declare function ImagePreview({ open, onClose, images, initialIndex, }: ImagePreviewProps): import("react").JSX.Element | null;
