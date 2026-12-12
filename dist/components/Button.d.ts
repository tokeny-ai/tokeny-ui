import { type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import type { Size } from '../lib/types';
export type ButtonVariant = 'primary' | 'secondary' | 'soft' | 'ghost' | 'danger' | 'outline' | 'link';
export type ButtonShape = 'default' | 'pill' | 'square';
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: Size;
    shape?: ButtonShape;
    loading?: boolean;
    loadingText?: string;
    block?: boolean;
    leadingIcon?: ReactNode;
    trailingIcon?: ReactNode;
}
export declare const Button: import("react").ForwardRefExoticComponent<ButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    label: string;
    variant?: 'ghost' | 'secondary' | 'primary' | 'danger' | 'soft' | 'outline';
    size?: Size;
    shape?: ButtonShape;
    loading?: boolean;
}
export declare const IconButton: import("react").ForwardRefExoticComponent<IconButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
    attached?: boolean;
    size?: Size;
}
export declare function ButtonGroup({ attached, size, className, children, ...props }: ButtonGroupProps): import("react").JSX.Element;
