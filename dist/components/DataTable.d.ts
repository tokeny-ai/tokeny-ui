import { type ReactNode } from 'react';
import type { Size, Tone } from '../lib/types';
import { type PaginationVariant } from './Pagination';
export interface TableCellMarker {
    tone?: Tone;
    label?: ReactNode;
    icon?: ReactNode;
    dot?: boolean;
    variant?: 'soft' | 'solid' | 'outline';
}
export interface TableColumn<T> {
    key: string;
    header: ReactNode;
    width?: string | number;
    minWidth?: string | number;
    align?: 'left' | 'center' | 'right';
    sortable?: boolean;
    searchable?: boolean;
    ellipsis?: boolean;
    defaultHidden?: boolean;
    fixed?: 'left' | 'right';
    editable?: boolean;
    filters?: Array<{
        label: string;
        value: string;
    }>;
    onFilter?: (value: string, row: T) => boolean;
    headerClassName?: string;
    cellClassName?: string | ((row: T, index: number) => string | undefined);
    accessor?: (row: T) => unknown;
    marker?: (row: T, index: number) => TableCellMarker | undefined;
    render?: (row: T, index: number) => ReactNode;
}
export interface DataTablePaginationConfig {
    page?: number;
    pageSize?: number;
    total?: number;
    serverSide?: boolean;
    variant?: PaginationVariant;
    size?: Size;
    showTotal?: boolean;
    showQuickJumper?: boolean;
    pageSizeOptions?: number[];
    onChange?: (page: number, pageSize: number) => void;
}
export interface DataTableRowSelection<T> {
    selectedRowKeys?: Array<string | number>;
    onChange?: (keys: Array<string | number>, rows: T[]) => void;
}
export type TableDensity = 'compact' | 'default' | 'comfortable';
export interface DataTableProps<T extends {
    id?: string | number;
}> {
    columns: TableColumn<T>[];
    data: T[];
    rowKey?: (row: T, index: number) => string | number;
    size?: Size;
    loading?: boolean;
    searchable?: boolean;
    searchPlaceholder?: string;
    highlightSearch?: boolean;
    columnSettings?: boolean;
    densitySwitch?: boolean;
    density?: TableDensity;
    onDensityChange?: (density: TableDensity) => void;
    resizable?: boolean;
    exportable?: boolean | {
        filename?: string;
    };
    onExport?: (rows: T[], visibleColumns: TableColumn<T>[]) => void;
    fullscreenable?: boolean;
    onRefresh?: () => void;
    showIndex?: boolean;
    indexHeader?: ReactNode;
    striped?: boolean;
    bordered?: boolean;
    stickyHeader?: boolean;
    toolbar?: ReactNode;
    batchActions?: (selectedRows: T[], clear: () => void) => ReactNode;
    empty?: ReactNode;
    rowSelection?: DataTableRowSelection<T> | boolean;
    pagination?: DataTablePaginationConfig;
    actions?: (row: T, index: number) => ReactNode;
    actionsHeader?: ReactNode;
    actionsWidth?: number | string;
    stickyActions?: boolean;
    expandable?: {
        expandedRowRender: (row: T, index: number) => ReactNode;
        defaultExpandedRowKeys?: Array<string | number>;
    };
    summary?: (visibleRows: T[]) => ReactNode;
    onCellEdit?: (row: T, columnKey: string, value: string, index: number) => void;
    onRowClick?: (row: T) => void;
    onRowDoubleClick?: (row: T) => void;
    rowClassName?: (row: T, index: number) => string | undefined;
    className?: string;
}
export declare function DataTable<T extends {
    id?: string | number;
}>({ columns, data, rowKey, size, loading, searchable, searchPlaceholder, highlightSearch, columnSettings, densitySwitch, density, onDensityChange, resizable, exportable, onExport, fullscreenable, onRefresh, showIndex, indexHeader, striped, bordered, stickyHeader, toolbar, batchActions, empty, rowSelection, pagination, actions, actionsHeader, actionsWidth, stickyActions, expandable, summary, onCellEdit, onRowClick, onRowDoubleClick, rowClassName, className, }: DataTableProps<T>): import("react").JSX.Element;
