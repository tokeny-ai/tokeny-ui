import { type ReactNode } from 'react';
import type { Size } from '../lib/types';
export interface TabItem {
    value: string;
    label: ReactNode;
    icon?: ReactNode;
    badge?: ReactNode;
    disabled?: boolean;
    closable?: boolean;
    content?: ReactNode;
}
export interface TabsProps {
    items: TabItem[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (id: string) => void;
    variant?: 'line' | 'pills' | 'card';
    size?: Size;
    extra?: ReactNode;
    addable?: boolean;
    onAdd?: () => void;
    onClose?: (id: string) => void;
    className?: string;
}
/**
 * Tabs：实时测量当前选中 Tab 坐标，驱动平滑滑动指示条（line）或立体滑块（pills），
 * 新增 card 卡片模式、可关闭页签、可新增按钮与 extra 右侧扩展槽。
 */
export declare function Tabs({ items, value, defaultValue, onValueChange, variant, size, extra, addable, onAdd, onClose, className, }: TabsProps): import("react").JSX.Element;
export interface SegmentedOption {
    value: string;
    label?: ReactNode;
    icon?: ReactNode;
    badge?: ReactNode;
    title?: string;
    ariaLabel?: string;
    testId?: string;
    disabled?: boolean;
}
export interface SegmentedProps {
    options: SegmentedOption[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    size?: Size;
    block?: boolean;
    ariaLabel?: string;
    className?: string;
}
export declare function Segmented({ options, value, defaultValue, onValueChange, size, block, ariaLabel, className, }: SegmentedProps): import("react").JSX.Element;
export interface BreadcrumbItem {
    label: ReactNode;
    href?: string;
    icon?: ReactNode;
    onClick?: () => void;
}
export declare function Breadcrumb({ items, separator, maxItems, size, className, }: {
    items: BreadcrumbItem[];
    separator?: ReactNode;
    maxItems?: number;
    size?: Size;
    className?: string;
}): import("react").JSX.Element;
export interface StepItem {
    title: ReactNode;
    description?: ReactNode;
    status?: 'wait' | 'process' | 'finish' | 'error';
}
export interface StepsProps {
    items: StepItem[];
    current: number;
    size?: Size;
    orientation?: 'horizontal' | 'vertical';
    onStepClick?: (index: number) => void;
    className?: string;
}
export declare function Steps({ items, current, size, orientation, onStepClick, className, }: StepsProps): import("react").JSX.Element;
