import type { ReactNode } from 'react';
export interface FormFieldProps {
    label?: ReactNode;
    htmlFor?: string;
    required?: boolean;
    hint?: ReactNode;
    error?: ReactNode;
    messageId?: string;
    className?: string;
    children: ReactNode;
}
/**
 * 表单字段容器：使用 flex-col + 固定顶部标签基线。
 * 在多列 Grid/Flex 行中请配合 items-start（本组件自带 self-start），
 * 确保底部 hint / error 出现时只向下延伸，绝不向上挤压输入框位置。
 */
export declare function FormField({ label, htmlFor, required, hint, error, messageId, className, children, }: FormFieldProps): import("react").JSX.Element;
