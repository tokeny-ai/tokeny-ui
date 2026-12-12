import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import type { Size, Tone } from '../lib/types';
export type BadgeVariant = 'soft' | 'solid' | 'outline' | 'glass';
export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    tone?: Tone;
    variant?: BadgeVariant;
    size?: Size;
    dot?: boolean;
    pulse?: boolean;
    icon?: ReactNode;
    closable?: boolean;
    onClose?: () => void;
}
export declare function Badge({ tone, variant, size, dot, pulse, icon, closable, onClose, className, children, ...props }: BadgeProps): import("react").JSX.Element;
export declare function Tag({ className, ...props }: BadgeProps): import("react").JSX.Element;
export interface CheckableTagProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
    checked: boolean;
    onChange?: (checked: boolean) => void;
    size?: Size;
    showCheckIcon?: boolean;
}
export declare function CheckableTag({ checked, onChange, size, showCheckIcon, className, children, ...props }: CheckableTagProps): import("react").JSX.Element;
export interface CountBadgeProps {
    count?: number;
    maxCount?: number;
    dot?: boolean;
    showZero?: boolean;
    tone?: Tone;
    children?: ReactNode;
    className?: string;
}
export declare function CountBadge({ count, maxCount, dot, showZero, tone, children, className, }: CountBadgeProps): import("react").JSX.Element | null;
