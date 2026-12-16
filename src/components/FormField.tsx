import type { ReactNode } from 'react';
import { cn } from '../lib/cn';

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
export function FormField({
  label,
  htmlFor,
  required = false,
  hint,
  error,
  messageId,
  className,
  children,
}: FormFieldProps) {
  const message = error ?? hint;
  return (
    <div className={cn('flex min-w-0 flex-col self-start', className)}>
      {label !== undefined && label !== null && (
        <label
          htmlFor={htmlFor}
          className="mb-1.5 flex min-h-[18px] items-center gap-1 text-[13px] font-normal text-fg-secondary"
        >
          <span>{label}</span>
          {required && <span className="text-red-500" aria-hidden="true">*</span>}
        </label>
      )}
      {children}
      {message && (
        <p
          id={messageId}
          className={cn(
            'mt-1.5 text-[11.5px] leading-4',
            error ? 'text-red-600 dark:text-red-400' : 'text-fg-muted',
          )}
        >
          {message}
        </p>
      )}
    </div>
  );
}
