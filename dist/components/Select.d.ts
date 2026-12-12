import { type ReactNode } from 'react';
import type { Size } from '../lib/types';
export interface SelectOption {
    value: string;
    label: ReactNode;
    description?: ReactNode;
    icon?: ReactNode;
    badges?: readonly string[];
    disabled?: boolean;
}
export interface SelectGroup {
    label: ReactNode;
    options: SelectOption[];
}
export interface SelectProps {
    id?: string;
    label?: ReactNode;
    required?: boolean;
    hint?: ReactNode;
    error?: ReactNode;
    options?: SelectOption[];
    groups?: SelectGroup[];
    /** 单选受控值 */
    value?: string | null;
    defaultValue?: string | null;
    onValueChange?: (value: string | null, option?: SelectOption) => void;
    /** 多选模式 */
    multiple?: boolean;
    values?: string[];
    defaultValues?: string[];
    onValuesChange?: (values: string[], options: SelectOption[]) => void;
    maxTagCount?: number;
    /** 交互增强 */
    placeholder?: string;
    searchable?: boolean;
    clearable?: boolean;
    creatable?: boolean;
    onCreateOption?: (label: string) => void;
    loading?: boolean;
    /** 菜单顶部说明标题 */
    menuTitle?: ReactNode;
    /** 菜单底部操作区，支持直接传入节点或接收 close 回调 */
    footer?: ReactNode | ((close: () => void) => ReactNode);
    disabled?: boolean;
    /** 支持 xs(26px 紧凑工具栏) 与标准 sm/md/lg */
    size?: 'xs' | Size;
    variant?: 'default' | 'ghost' | 'pill';
    leadingIcon?: ReactNode;
    align?: 'start' | 'end';
    minMenuWidth?: number;
    emptyText?: string;
    name?: string;
    title?: string;
    'aria-label'?: string;
    'data-testid'?: string;
    className?: string;
    wrapperClassName?: string;
}
/**
 * Portal 下拉选择器：
 * - 支持单选与 multiple 多选（Tag 展示 + maxTagCount 折叠 + 勾选复选框）
 * - 支持 searchable 过滤、creatable 新建选项、loading 态、footer 底部操作槽
 * - 弹层挂载在 document.body (z-[9999])，在 Dialog / Drawer / Table 内永不被裁切
 */
export declare const Select: import("react").ForwardRefExoticComponent<SelectProps & import("react").RefAttributes<HTMLButtonElement>>;
