import { type ReactNode } from 'react';
import type { Size } from '../lib/types';
export interface ColorPickerProps {
    label?: ReactNode;
    value?: string;
    defaultValue?: string;
    onChange?: (hex: string) => void;
    swatches?: string[];
    showInput?: boolean;
    size?: Size;
    disabled?: boolean;
    hint?: ReactNode;
    error?: ReactNode;
    className?: string;
}
export declare function ColorPicker({ label, value, defaultValue, onChange, swatches, showInput, size, disabled, hint, error, className, }: ColorPickerProps): import("react").JSX.Element;
export interface TagInputProps {
    label?: ReactNode;
    value?: string[];
    defaultValue?: string[];
    onChange?: (tags: string[]) => void;
    placeholder?: string;
    maxTags?: number;
    allowDuplicates?: boolean;
    disabled?: boolean;
    size?: Size;
    hint?: ReactNode;
    error?: ReactNode;
    className?: string;
}
export declare function TagInput({ label, value, defaultValue, onChange, placeholder, maxTags, allowDuplicates, disabled, size, hint, error, className, }: TagInputProps): import("react").JSX.Element;
export interface RateProps {
    value?: number;
    defaultValue?: number;
    count?: number;
    allowHalf?: boolean;
    readonly?: boolean;
    size?: Size;
    tooltips?: string[];
    onChange?: (value: number) => void;
    className?: string;
}
export declare function Rate({ value, defaultValue, count, allowHalf, readonly, size, tooltips, onChange, className, }: RateProps): import("react").JSX.Element;
export interface OtpInputProps {
    length?: number;
    value?: string;
    defaultValue?: string;
    onChange?: (code: string) => void;
    onComplete?: (code: string) => void;
    masked?: boolean;
    error?: boolean;
    disabled?: boolean;
    size?: Size;
    className?: string;
}
export declare function OtpInput({ length, value, defaultValue, onChange, onComplete, masked, error, disabled, size, className, }: OtpInputProps): import("react").JSX.Element;
