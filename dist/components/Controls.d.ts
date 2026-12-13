import { type ReactNode } from 'react';
import type { Size } from '../lib/types';
export interface SwitchProps {
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: (checked: boolean) => void;
    label?: ReactNode;
    description?: ReactNode;
    checkedChildren?: ReactNode;
    uncheckedChildren?: ReactNode;
    loading?: boolean;
    size?: Size;
    disabled?: boolean;
    ariaLabel?: string;
    testId?: string;
    className?: string;
}
export declare function Switch({ checked, defaultChecked, onChange, label, description, checkedChildren, uncheckedChildren, loading, size, disabled, ariaLabel, testId, className, }: SwitchProps): import("react").JSX.Element;
export interface CheckboxProps {
    checked?: boolean;
    defaultChecked?: boolean;
    indeterminate?: boolean;
    onChange?: (checked: boolean) => void;
    label?: ReactNode;
    description?: ReactNode;
    size?: Size;
    disabled?: boolean;
    className?: string;
    ariaLabel?: string;
    testId?: string;
}
export declare function Checkbox({ checked, defaultChecked, indeterminate, onChange, label, description, size, disabled, className, ariaLabel, testId, }: CheckboxProps): import("react").JSX.Element;
export interface CheckboxGroupOption {
    value: string;
    label: ReactNode;
    description?: ReactNode;
    disabled?: boolean;
}
export interface CheckboxGroupProps {
    options: CheckboxGroupOption[];
    value?: string[];
    defaultValue?: string[];
    onChange?: (values: string[]) => void;
    orientation?: 'vertical' | 'horizontal';
    showSelectAll?: boolean;
    selectAllLabel?: ReactNode;
    size?: Size;
    className?: string;
}
export declare function CheckboxGroup({ options, value, defaultValue, onChange, orientation, showSelectAll, selectAllLabel, size, className, }: CheckboxGroupProps): import("react").JSX.Element;
export interface RadioOption {
    value: string;
    label: ReactNode;
    description?: ReactNode;
    disabled?: boolean;
}
export interface RadioGroupProps {
    options: RadioOption[];
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    orientation?: 'vertical' | 'horizontal';
    variant?: 'default' | 'cards';
    size?: Size;
    className?: string;
}
export declare function RadioGroup({ options, value, defaultValue, onChange, orientation, variant, size, className, }: RadioGroupProps): import("react").JSX.Element;
export interface SliderMark {
    value: number;
    label: ReactNode;
}
export interface SliderProps {
    label?: ReactNode;
    value?: number;
    defaultValue?: number;
    /** 区间模式 */
    range?: boolean;
    rangeValue?: [number, number];
    defaultRangeValue?: [number, number];
    onRangeChange?: (range: [number, number]) => void;
    min?: number;
    max?: number;
    step?: number;
    unit?: string;
    marks?: SliderMark[];
    disabled?: boolean;
    onChange?: (value: number) => void;
    className?: string;
}
export declare function Slider({ label, value, defaultValue, range, rangeValue, defaultRangeValue, onRangeChange, min, max, step, unit, marks, disabled, onChange, className, }: SliderProps): import("react").JSX.Element;
