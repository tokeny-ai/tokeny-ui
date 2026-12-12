import { type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react';
import type { Size } from '../lib/types';
export type InputStatus = 'default' | 'warning' | 'success' | 'error';
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
    label?: ReactNode;
    required?: boolean;
    size?: Size;
    hint?: ReactNode;
    error?: ReactNode;
    status?: InputStatus;
    leadingIcon?: ReactNode;
    trailingIcon?: ReactNode;
    addonBefore?: ReactNode;
    addonAfter?: ReactNode;
    clearable?: boolean;
    passwordToggle?: boolean;
    showCount?: boolean;
    onClear?: () => void;
    wrapperClassName?: string;
}
export declare const Input: import("react").ForwardRefExoticComponent<InputProps & import("react").RefAttributes<HTMLInputElement>>;
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: ReactNode;
    required?: boolean;
    size?: Size;
    hint?: ReactNode;
    error?: ReactNode;
    autoSize?: boolean | {
        minRows?: number;
        maxRows?: number;
    };
    showCount?: boolean;
    clearable?: boolean;
    onClear?: () => void;
    wrapperClassName?: string;
}
export declare const Textarea: import("react").ForwardRefExoticComponent<TextareaProps & import("react").RefAttributes<HTMLTextAreaElement>>;
export interface NumberInputProps {
    label?: ReactNode;
    value?: number;
    defaultValue?: number;
    min?: number;
    max?: number;
    step?: number;
    precision?: number;
    size?: Size;
    disabled?: boolean;
    hint?: ReactNode;
    error?: ReactNode;
    prefix?: ReactNode;
    suffix?: ReactNode;
    onChange?: (value: number) => void;
    className?: string;
}
export declare function NumberInput({ label, value, defaultValue, min, max, step, precision, size, disabled, hint, error, prefix, suffix, onChange, className, }: NumberInputProps): import("react").JSX.Element;
