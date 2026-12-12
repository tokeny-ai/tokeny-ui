import { type ReactNode } from 'react';
import type { Size } from '../lib/types';
export type PaginationVariant = 'pages' | 'simple' | 'compact' | 'pills';
export interface PaginationProps {
    page: number;
    pageCount: number;
    onPageChange: (page: number) => void;
    variant?: PaginationVariant;
    size?: Size;
    showTotal?: boolean;
    total?: number;
    totalRender?: (total: number, range: [number, number]) => ReactNode;
    pageSize?: number;
    pageSizeOptions?: number[];
    onPageSizeChange?: (pageSize: number) => void;
    showQuickJumper?: boolean;
    showFirstLast?: boolean;
    disabled?: boolean;
    align?: 'start' | 'center' | 'end' | 'between';
    className?: string;
}
export declare function Pagination({ page, pageCount, onPageChange, variant, size, showTotal, total, totalRender, pageSize, pageSizeOptions, onPageSizeChange, showQuickJumper, showFirstLast, disabled, align, className, }: PaginationProps): import("react").JSX.Element;
