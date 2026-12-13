import {
  Fragment,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Columns3,
  Download,
  Filter,
  Maximize2,
  Minimize2,
  Pencil,
  RefreshCw,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { cn } from '../lib/cn';
import type { Size, Tone } from '../lib/types';
import { readPortalTheme } from '../lib/useFloating';
import { announceToScreenReader, handleRovingKeyDown, isImeComposing } from '../lib/webPlatform';
import { Badge } from './Badge';
import { Checkbox } from './Controls';
import { FloatingSurface } from './FloatingSurface';
import { Pagination, type PaginationVariant } from './Pagination';
import { useTokenyTheme } from './ThemeProvider';

const ZH_COLLATOR = new Intl.Collator('zh-CN', { numeric: true, sensitivity: 'base' });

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
  filters?: Array<{ label: string; value: string }>;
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

export interface DataTableProps<T extends { id?: string | number }> {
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
  exportable?: boolean | { filename?: string };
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

const DENSITY_CELL: Record<TableDensity, { th: string; td: string }> = {
  compact: { th: 'h-9 py-1.5 px-3', td: 'py-2 px-3' },
  default: { th: 'h-10 py-2 px-3.5', td: 'py-3 px-3.5' },
  comfortable: { th: 'h-11 py-2.5 px-4', td: 'py-4 px-4' },
};

const TOOLBAR_CONTROL_HEIGHT: Record<Size, string> = {
  sm: 'h-8 rounded-lg text-xs',
  md: 'h-9 rounded-[9px] text-[13px]',
  lg: 'h-[42px] rounded-[11px] text-sm',
};

function highlightMatch(text: string, query: string): ReactNode {
  const q = query.trim();
  if (!q) return text;
  const lower = text.toLowerCase();
  const idx = lower.indexOf(q.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="rounded bg-brand/15 px-0.5 font-semibold text-brand-text dark:bg-brand/30">
        {text.slice(idx, idx + q.length)}
      </mark>
      {text.slice(idx + q.length)}
    </>
  );
}

function escapeCsvCell(raw: unknown): string {
  const str = String(raw ?? '');
  if (/[",\r\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
  return str;
}

export function DataTable<T extends { id?: string | number }>({
  columns,
  data,
  rowKey,
  size,
  loading = false,
  searchable = true,
  searchPlaceholder = '搜索当前表格...',
  highlightSearch = true,
  columnSettings = false,
  densitySwitch = false,
  density,
  onDensityChange,
  resizable = false,
  exportable = false,
  onExport,
  fullscreenable = false,
  onRefresh,
  showIndex = false,
  indexHeader = '#',
  striped = false,
  bordered = false,
  stickyHeader = false,
  toolbar,
  batchActions,
  empty,
  rowSelection,
  pagination,
  actions,
  actionsHeader = '操作',
  actionsWidth = 156,
  stickyActions = false,
  expandable,
  summary,
  onCellEdit,
  onRowClick,
  onRowDoubleClick,
  rowClassName,
  className,
}: DataTableProps<T>) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;

  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [innerDensity, setInnerDensity] = useState<TableDensity>('default');
  const [hiddenCols, setHiddenCols] = useState<string[]>(() =>
    columns.filter((c) => c.defaultHidden).map((c) => c.key),
  );
  const [colOrder, setColOrder] = useState<string[]>(() => columns.map((c) => c.key));
  const [colWidths, setColWidths] = useState<Record<string, number>>({});
  const [resizingKey, setResizingKey] = useState<string | null>(null);

  const [expandedKeys, setExpandedKeys] = useState<Array<string | number>>(
    () => expandable?.defaultExpandedRowKeys ?? [],
  );
  const [colFilters, setColFilters] = useState<Record<string, string[]>>({});
  const [filterColKey, setFilterColKey] = useState<string | null>(null);
  const filterTriggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const activeFilterTriggerRef = useRef<HTMLButtonElement | null>(null);
  const densityListRef = useRef<HTMLDivElement | null>(null);

  const [innerSelected, setInnerSelected] = useState<Array<string | number>>([]);
  const [innerPage, setInnerPage] = useState(1);
  const [innerPageSize, setInnerPageSize] = useState(pagination?.pageSize ?? 10);
  const [colMenuOpen, setColMenuOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const [editingCell, setEditingCell] = useState<{
    rowKey: string | number;
    colKey: string;
    value: string;
    row: T;
    index: number;
  } | null>(null);

  // 同步外部新增列到顺序列表
  useEffect(() => {
    setColOrder((prev) => {
      const existing = prev.filter((k) => columns.some((c) => c.key === k));
      const added = columns.map((c) => c.key).filter((k) => !existing.includes(k));
      if (added.length === 0 && existing.length === prev.length) return prev;
      return [...existing, ...added];
    });
  }, [columns]);

  // Esc 退出全屏
  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreen]);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const colTriggerRef = useRef<HTMLButtonElement | null>(null);
  activeFilterTriggerRef.current = filterColKey ? (filterTriggerRefs.current[filterColKey] ?? null) : null;

  const activeDensity = density ?? innerDensity;
  const setDensity = (next: TableDensity) => {
    if (density === undefined) setInnerDensity(next);
    onDensityChange?.(next);
  };

  const orderedColumns = useMemo(() => {
    const map = new Map(columns.map((c) => [c.key, c]));
    return colOrder.map((k) => map.get(k)).filter((c): c is TableColumn<T> => Boolean(c));
  }, [colOrder, columns]);

  const visibleColumns = useMemo(
    () => orderedColumns.filter((col) => !hiddenCols.includes(col.key)),
    [orderedColumns, hiddenCols],
  );

  const selectionEnabled = Boolean(rowSelection);
  const controlledSelection = typeof rowSelection === 'object' ? rowSelection.selectedRowKeys : undefined;
  const selectedKeys = controlledSelection ?? innerSelected;

  const keyFor = (row: T, index: number) => rowKey?.(row, index) ?? row.id ?? index;
  const valueFor = (row: T, col: TableColumn<T>) =>
    col.accessor ? col.accessor(row) : (row as Record<string, unknown>)[col.key];

  const activeFilterChips = useMemo(() => {
    const chips: Array<{ colKey: string; colLabel: ReactNode; value: string; valueLabel: string }> = [];
    for (const [colKey, vals] of Object.entries(colFilters)) {
      if (!vals || vals.length === 0) continue;
      const col = columns.find((c) => c.key === colKey);
      if (!col) continue;
      for (const v of vals) {
        const found = col.filters?.find((f) => f.value === v);
        chips.push({
          colKey,
          colLabel: col.header,
          value: v,
          valueLabel: found?.label ?? v,
        });
      }
    }
    return chips;
  }, [colFilters, columns]);

  const processed = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = data.map((row, index) => ({ row, index }));
    if (q) {
      list = list.filter(({ row }) =>
        columns
          .filter((col) => col.searchable !== false)
          .some((col) => String(valueFor(row, col) ?? '').toLowerCase().includes(q)),
      );
    }

    const activeFilterEntries = Object.entries(colFilters).filter(([, vals]) => vals && vals.length > 0);
    if (activeFilterEntries.length > 0) {
      list = list.filter(({ row }) =>
        activeFilterEntries.every(([colKey, filterVals]) => {
          const col = columns.find((c) => c.key === colKey);
          if (!col || filterVals.length === 0) return true;
          return filterVals.some((fv) =>
            col.onFilter ? col.onFilter(fv, row) : String(valueFor(row, col) ?? '') === fv,
          );
        }),
      );
    }

    if (!sortKey) return list;
    const sortCol = columns.find((col) => col.key === sortKey);
    if (!sortCol) return list;

    return list.toSorted((a, b) => {
      const av = valueFor(a.row, sortCol);
      const bv = valueFor(b.row, sortCol);
      const cmp =
        typeof av === 'number' && typeof bv === 'number'
          ? av - bv
          : ZH_COLLATOR.compare(String(av ?? ''), String(bv ?? ''));
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [colFilters, columns, data, query, sortDir, sortKey]);

  const pageSize = pagination?.pageSize ?? innerPageSize;
  const total = pagination?.serverSide ? (pagination.total ?? data.length) : processed.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(pagination?.page ?? innerPage, pageCount);

  const visibleRows = pagination
    ? pagination.serverSide
      ? processed
      : processed.slice((currentPage - 1) * pageSize, currentPage * pageSize)
    : processed;

  const visibleKeys = visibleRows.map(({ row, index }) => keyFor(row, index));
  const allSelected = selectionEnabled && visibleKeys.length > 0 && visibleKeys.every((k) => selectedKeys.includes(k));
  const someSelected = selectionEnabled && !allSelected && visibleKeys.some((k) => selectedKeys.includes(k));

  const selectedRows = useMemo(
    () => data.filter((row, index) => selectedKeys.includes(keyFor(row, index))),
    [data, selectedKeys],
  );

  const updateSelection = (keys: Array<string | number>) => {
    if (typeof rowSelection === 'object') {
      if (rowSelection.selectedRowKeys === undefined) setInnerSelected(keys);
      rowSelection.onChange?.(keys, data.filter((row, index) => keys.includes(keyFor(row, index))));
    } else {
      setInnerSelected(keys);
    }
  };

  const toggleSort = (col: TableColumn<T>) => {
    if (!col.sortable) return;
    const label = typeof col.header === 'string' || typeof col.header === 'number' ? String(col.header) : col.key;
    if (sortKey !== col.key) {
      setSortKey(col.key);
      setSortDir('asc');
      announceToScreenReader(`已按 ${label} 升序排列`);
    } else if (sortDir === 'asc') {
      setSortDir('desc');
      announceToScreenReader(`已按 ${label} 降序排列`);
    } else {
      setSortKey(null);
      announceToScreenReader(`已取消 ${label} 排序`);
    }
  };

  const toggleColFilterValue = (colKey: string, val: string) => {
    setColFilters((prev) => {
      const current = prev[colKey] ?? [];
      const next = current.includes(val) ? current.filter((v) => v !== val) : [...current, val];
      return { ...prev, [colKey]: next };
    });
    setInnerPage(1);
  };

  const moveColumn = (colKey: string, dir: -1 | 1) => {
    setColOrder((prev) => {
      const idx = prev.indexOf(colKey);
      const target = idx + dir;
      if (idx === -1 || target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  };

  const resetColumns = () => {
    setHiddenCols(columns.filter((c) => c.defaultHidden).map((c) => c.key));
    setColOrder(columns.map((c) => c.key));
    setColWidths({});
  };

  const startResize = (colKey: string, e: ReactMouseEvent<HTMLSpanElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const th = e.currentTarget.closest('th');
    const startX = e.clientX;
    const startW = th ? th.getBoundingClientRect().width : 160;
    setResizingKey(colKey);

    const onMove = (ev: MouseEvent) => {
      const nextW = Math.max(88, Math.round(startW + (ev.clientX - startX)));
      setColWidths((prev) => ({ ...prev, [colKey]: nextW }));
    };
    const onUp = () => {
      setResizingKey(null);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  const triggerExport = () => {
    const exportRows = processed.map((item) => item.row);
    if (onExport) {
      onExport(exportRows, visibleColumns);
      return;
    }
    const headers = visibleColumns.map((col) =>
      escapeCsvCell(typeof col.header === 'string' || typeof col.header === 'number' ? col.header : col.key),
    );
    const lines = [
      headers.join(','),
      ...exportRows.map((row) =>
        visibleColumns.map((col) => escapeCsvCell(valueFor(row, col))).join(','),
      ),
    ];
    const csv = `\uFEFF${lines.join('\r\n')}`;
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download =
      typeof exportable === 'object' && exportable.filename
        ? exportable.filename
        : 'tokeny-table-export.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const commitInlineEdit = () => {
    if (!editingCell) return;
    onCellEdit?.(editingCell.row, editingCell.colKey, editingCell.value, editingCell.index);
    setEditingCell(null);
  };

  const pad = DENSITY_CELL[activeDensity];
  const ctlH = TOOLBAR_CONTROL_HEIGHT[resolvedSize];
  const activeFilterCol = filterColKey ? columns.find((c) => c.key === filterColKey) : undefined;

  const colSpan =
    visibleColumns.length +
    (selectionEnabled ? 1 : 0) +
    (expandable ? 1 : 0) +
    (showIndex ? 1 : 0) +
    (actions ? 1 : 0);

  const toggleExpand = (k: string | number) => {
    setExpandedKeys((prev) => (prev.includes(k) ? prev.filter((item) => item !== k) : [...prev, k]));
  };

  const hasToolbar =
    searchable ||
    toolbar ||
    densitySwitch ||
    columnSettings ||
    exportable ||
    fullscreenable ||
    onRefresh;

  const fullTheme = fullscreen ? readPortalTheme(rootRef.current) : { isDark: false, themeStyle: {} };
  const tableContent = (
    <div
      ref={fullscreen ? undefined : rootRef}
      data-theme={fullscreen ? (fullTheme.isDark ? 'dark' : 'light') : undefined}
      style={fullscreen ? fullTheme.themeStyle : undefined}
      className={cn(
        'flex min-w-0 flex-col gap-3',
        fullscreen && cn(fullTheme.isDark && 'dark', 'fixed inset-0 z-[9990] bg-canvas p-5 text-fg shadow-tk-lg'),
        className,
      )}
    >
      {hasToolbar && (
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            {searchable && (
              <div
                className={cn(
                  'flex w-full min-w-[210px] max-w-xs items-center gap-2 border border-line-strong bg-surface px-3 shadow-tk-inset transition focus-within:border-brand focus-within:ring-[3px] focus-within:ring-brand/15 sm:w-64',
                  ctlH,
                )}
              >
                <Search size={14} className="shrink-0 text-fg-dim" />
                <input
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setInnerPage(1);
                  }}
                  placeholder={searchPlaceholder}
                  className="h-full w-full min-w-0 bg-transparent text-fg outline-none placeholder:text-fg-dim"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="清空搜索"
                    onClick={() => setQuery('')}
                    className="inline-flex h-6 w-6 items-center justify-center rounded text-fg-dim hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
                  >
                    <X size={12} />
                  </button>
                )}
              </div>
            )}

            {selectionEnabled && selectedKeys.length > 0 && (
              <div
                className={cn(
                  'inline-flex items-center gap-2 border border-brand-border bg-brand-soft/65 px-2.5 font-medium text-brand-text dark:border-brand/35 dark:bg-brand/15',
                  ctlH,
                )}
              >
                <span className="font-mono font-semibold tabular-nums">已选 {selectedKeys.length} 项</span>
                {batchActions?.(selectedRows, () => updateSelection([]))}
                <button
                  type="button"
                  onClick={() => updateSelection([])}
                  className="ml-0.5 text-xs opacity-75 hover:underline hover:opacity-100"
                >
                  取消
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {densitySwitch && (
              <div
                ref={densityListRef}
                role="tablist"
                aria-label="表格密度"
                onKeyDown={(e) => {
                  if (!densityListRef.current) return;
                  handleRovingKeyDown(e, densityListRef.current, 'button[role="tab"]:not(:disabled)', {
                    orientation: 'horizontal',
                    onSelectFocused: (el) => {
                      const nextVal = el.dataset.density as TableDensity | undefined;
                      if (nextVal) setDensity(nextVal);
                    },
                  });
                }}
                className={cn(
                  'inline-flex items-center border border-line bg-muted/85 p-[3px] shadow-tk-inset',
                  resolvedSize === 'sm'
                    ? 'h-8 rounded-lg'
                    : resolvedSize === 'lg'
                      ? 'h-[42px] rounded-xl'
                      : 'h-9 rounded-[10px]',
                )}
              >
                {(
                  [
                    ['compact', '紧凑'],
                    ['default', '标准'],
                    ['comfortable', '舒适'],
                  ] as const
                ).map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    role="tab"
                    aria-selected={activeDensity === val}
                    tabIndex={activeDensity === val ? 0 : -1}
                    data-density={val}
                    onClick={() => setDensity(val)}
                    className={cn(
                      'inline-flex items-center justify-center font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
                      resolvedSize === 'sm'
                        ? 'h-6 rounded-[6px] px-2 text-xs'
                        : resolvedSize === 'lg'
                          ? 'h-[34px] rounded-[9px] px-3 text-sm'
                          : 'h-7 rounded-[7px] px-2.5 text-xs',
                      activeDensity === val
                        ? 'bg-surface text-fg'
                        : 'text-fg-muted hover:text-fg',
                    )}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            )}

            {columnSettings && (
              <>
                <button
                  ref={colTriggerRef}
                  type="button"
                  aria-haspopup="dialog"
                  aria-expanded={colMenuOpen}
                  onClick={() => setColMenuOpen((o) => !o)}
                  className={cn(
                    'inline-flex items-center gap-1.5 border border-line-strong bg-surface px-3 font-semibold text-fg-secondary transition hover:border-fg-dim hover:bg-subtle hover:text-fg',
                    ctlH,
                  )}
                >
                  <Columns3 size={14} />
                  <span>列设置</span>
                </button>
                <FloatingSurface
                  open={colMenuOpen}
                  onClose={() => setColMenuOpen(false)}
                  triggerRef={colTriggerRef}
                  popoverMode="auto"
                  align="end"
                  minWidth={224}
                  estimatedHeight={280}
                >
                  {({ placement }) => (
                    <div
                      className={cn(
                        'w-60 rounded-xl border border-line bg-elevated p-2 text-fg shadow-tk-md dark:shadow-tk-dark-md',
                        placement === 'top' ? 'origin-bottom animate-tk-menu-in-up' : 'origin-top animate-tk-menu-in',
                      )}
                    >
                      <div className="mb-1.5 flex items-center justify-between px-2 py-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-fg-dim">
                          列显示与排序
                        </span>
                        <button
                          type="button"
                          onClick={resetColumns}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand hover:underline"
                        >
                          <RotateCcw size={11} />
                          重置
                        </button>
                      </div>
                      <div className="max-h-64 space-y-0.5 overflow-y-auto tk-scrollbar">
                        {orderedColumns.map((col, idx) => {
                          const visible = !hiddenCols.includes(col.key);
                          return (
                            <div
                              key={col.key}
                              className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 hover:bg-muted"
                            >
                              <Checkbox
                                size="sm"
                                checked={visible}
                                label={col.header}
                                onChange={(checked) => {
                                  if (!checked && visibleColumns.length <= 1) return;
                                  setHiddenCols((prev) =>
                                    checked
                                      ? prev.filter((k) => k !== col.key)
                                      : [...prev, col.key],
                                  );
                                }}
                              />
                              <span className="inline-flex shrink-0 items-center gap-0.5">
                                <button
                                  type="button"
                                  disabled={idx === 0}
                                  aria-label={`上移 ${String(col.header)}`}
                                  onClick={() => moveColumn(col.key, -1)}
                                  className="inline-flex h-6 w-6 items-center justify-center rounded text-fg-dim hover:bg-surface hover:text-fg disabled:opacity-30"
                                >
                                  <ArrowUp size={11} />
                                </button>
                                <button
                                  type="button"
                                  disabled={idx === orderedColumns.length - 1}
                                  aria-label={`下移 ${String(col.header)}`}
                                  onClick={() => moveColumn(col.key, 1)}
                                  className="inline-flex h-6 w-6 items-center justify-center rounded text-fg-dim hover:bg-surface hover:text-fg disabled:opacity-30"
                                >
                                  <ArrowDown size={11} />
                                </button>
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </FloatingSurface>
              </>
            )}

            {exportable && (
              <button
                type="button"
                onClick={triggerExport}
                className={cn(
                  'inline-flex items-center gap-1.5 border border-line-strong bg-surface px-3 font-semibold text-fg-secondary transition hover:border-fg-dim hover:bg-subtle hover:text-fg',
                  ctlH,
                )}
              >
                <Download size={14} />
                <span>导出 CSV</span>
              </button>
            )}

            {onRefresh && (
              <button
                type="button"
                aria-label="刷新表格"
                title="刷新数据"
                onClick={onRefresh}
                className={cn(
                  'inline-flex items-center justify-center border border-line-strong bg-surface px-2.5 text-fg-secondary transition hover:border-fg-dim hover:bg-subtle hover:text-fg',
                  ctlH,
                )}
              >
                <RefreshCw size={14} className={cn(loading && 'animate-spin text-brand')} />
              </button>
            )}

            {fullscreenable && (
              <button
                type="button"
                aria-label={fullscreen ? '退出全屏' : '全屏查看表格'}
                title={fullscreen ? '退出全屏 (Esc)' : '全屏查看'}
                onClick={() => setFullscreen((f) => !f)}
                className={cn(
                  'inline-flex items-center justify-center border border-line-strong bg-surface px-2.5 text-fg-secondary transition hover:border-fg-dim hover:bg-subtle hover:text-fg',
                  ctlH,
                )}
              >
                {fullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              </button>
            )}

            {toolbar}
          </div>
        </div>
      )}

      {/* 已激活筛选条件胶囊条 */}
      {activeFilterChips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-subtle/60 px-3 py-2 text-xs animate-tk-fade-in">
          <span className="inline-flex items-center gap-1 font-semibold text-fg-muted">
            <Filter size={12} className="text-brand" />
            已筛选：
          </span>
          {activeFilterChips.map((chip) => (
            <span
              key={`${chip.colKey}-${chip.value}`}
              className="inline-flex items-center gap-1 rounded-full border border-brand-border bg-brand-soft/80 px-2.5 py-0.5 text-[11px] font-semibold text-brand-text dark:border-brand/35 dark:bg-brand/20"
            >
              <span className="opacity-75">{chip.colLabel}:</span>
              <span>{chip.valueLabel}</span>
              <button
                type="button"
                aria-label={`移除筛选 ${chip.valueLabel}`}
                onClick={() => toggleColFilterValue(chip.colKey, chip.value)}
                className="ml-0.5 inline-flex h-3.5 w-3.5 items-center justify-center rounded-full hover:bg-brand/20"
              >
                <X size={10} />
              </button>
            </span>
          ))}
          <button
            type="button"
            onClick={() => {
              setColFilters({});
              setInnerPage(1);
            }}
            className="ml-auto text-[11px] font-semibold text-fg-muted transition hover:text-brand"
          >
            清空全部筛选
          </button>
        </div>
      )}

      <div
        tabIndex={0}
        role="region"
        aria-label="数据表格"
        className={cn(
          'w-full overflow-x-auto rounded-xl border border-line bg-surface outline-none focus-visible:ring-2 focus-visible:ring-brand/25 tk-scrollbar',
          fullscreen ? 'min-h-0 flex-1 overflow-y-auto' : stickyHeader && 'max-h-[480px] overflow-y-auto',
          resizingKey && 'select-none',
        )}
      >
        <table className="w-full min-w-[680px] border-collapse text-left text-[13px]">
          <thead>
            <tr
              className={cn(
                'border-b border-line bg-subtle text-xs font-semibold text-fg-muted',
                (stickyHeader || fullscreen) && 'sticky top-0 z-20',
              )}
            >
              {expandable && (
                <th scope="col" className={cn('w-10 text-center', pad.th, bordered && 'border-r border-line')}>
                  <span className="sr-only">展开</span>
                </th>
              )}
              {selectionEnabled && (
                <th scope="col" className={cn('w-11 text-center', pad.th, bordered && 'border-r border-line')}>
                  <div className="flex items-center justify-center">
                    <Checkbox
                      size="sm"
                      ariaLabel="全选当前页"
                      checked={allSelected}
                      indeterminate={someSelected}
                      onChange={() =>
                        updateSelection(
                          allSelected
                            ? selectedKeys.filter((k) => !visibleKeys.includes(k))
                            : [...new Set([...selectedKeys, ...visibleKeys])],
                        )
                      }
                    />
                  </div>
                </th>
              )}
              {showIndex && (
                <th
                  scope="col"
                  className={cn(
                    'w-12 text-center font-mono text-[11px] text-fg-dim',
                    pad.th,
                    bordered && 'border-r border-line',
                  )}
                >
                  {indexHeader}
                </th>
              )}

              {visibleColumns.map((col) => {
                const activeVals = colFilters[col.key] ?? [];
                const widthStyle = colWidths[col.key] ?? col.width;
                const ariaSort =
                  col.sortable && sortKey === col.key
                    ? sortDir === 'asc'
                      ? 'ascending'
                      : 'descending'
                    : undefined;
                return (
                  <th
                    key={col.key}
                    scope="col"
                    aria-sort={ariaSort}
                    style={{ width: widthStyle, minWidth: col.minWidth ?? (resizable ? 88 : undefined) }}
                    className={cn(
                      'group/th relative whitespace-nowrap font-semibold',
                      pad.th,
                      col.align === 'center' && 'text-center',
                      col.align === 'right' && 'text-right',
                      col.fixed === 'left' &&
                        'sticky left-0 z-20 bg-subtle shadow-[4px_0_8px_-4px_rgba(15,23,42,0.12)]',
                      col.fixed === 'right' &&
                        'sticky right-0 z-20 bg-subtle shadow-[-4px_0_8px_-4px_rgba(15,23,42,0.12)]',
                      bordered && 'border-r border-line last:border-r-0',
                      col.headerClassName,
                    )}
                  >
                    <div
                      className={cn(
                        'inline-flex items-center gap-1.5',
                        col.align === 'right' && 'justify-end',
                        col.align === 'center' && 'justify-center',
                      )}
                    >
                      {col.sortable ? (
                        <button
                          type="button"
                          aria-description="点击切换排序"
                          onClick={() => toggleSort(col)}
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded font-semibold transition hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
                            sortKey === col.key && 'text-brand',
                          )}
                        >
                          <span>{col.header}</span>
                          {sortKey === col.key ? (
                            sortDir === 'asc' ? (
                              <ChevronUp size={13} aria-hidden="true" />
                            ) : (
                              <ChevronDown size={13} aria-hidden="true" />
                            )
                          ) : (
                            <ArrowUpDown size={12} aria-hidden="true" className="opacity-55" />
                          )}
                        </button>
                      ) : (
                        <span>{col.header}</span>
                      )}

                      {col.filters && col.filters.length > 0 && (
                        <button
                          ref={(el) => {
                            filterTriggerRefs.current[col.key] = el;
                          }}
                          type="button"
                          aria-label={`筛选 ${String(col.header)}`}
                          aria-haspopup="dialog"
                          aria-expanded={filterColKey === col.key}
                          onClick={() =>
                            setFilterColKey((prev) => (prev === col.key ? null : col.key))
                          }
                          className={cn(
                            'inline-flex h-6 min-w-[24px] items-center justify-center gap-0.5 rounded px-1 transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
                            activeVals.length > 0
                              ? 'bg-brand-soft text-brand-text dark:bg-brand/25'
                              : 'text-fg-dim hover:text-fg',
                          )}
                        >
                          <Filter size={11} />
                          {activeVals.length > 0 && (
                            <span className="font-mono text-[10px] font-bold">{activeVals.length}</span>
                          )}
                        </button>
                      )}
                    </div>

                    {resizable && (
                      <span
                        role="separator"
                        aria-orientation="vertical"
                        title="拖拽调整列宽，双击恢复默认"
                        onMouseDown={(e) => startResize(col.key, e)}
                        onDoubleClick={() =>
                          setColWidths((prev) => {
                            const next = { ...prev };
                            delete next[col.key];
                            return next;
                          })
                        }
                        className={cn(
                          'absolute right-0 top-1.5 bottom-1.5 w-1.5 cursor-col-resize rounded-full transition-colors',
                          resizingKey === col.key
                            ? 'bg-brand'
                            : 'bg-transparent group-hover/th:bg-line-strong hover:!bg-brand',
                        )}
                      />
                    )}
                  </th>
                );
              })}

              {actions && (
                <th
                  scope="col"
                  style={{ width: actionsWidth, minWidth: actionsWidth }}
                  className={cn(
                    'whitespace-nowrap text-right font-semibold',
                    pad.th,
                    stickyActions &&
                      'sticky right-0 z-20 bg-subtle shadow-[-4px_0_8px_-4px_rgba(15,23,42,0.12)]',
                    bordered && 'border-l border-line',
                  )}
                >
                  {actionsHeader}
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-line">
            {loading ? (
              Array.from({ length: Math.min(pageSize, 5) }, (_, idx) => (
                <tr key={`skeleton-${idx}`}>
                  {expandable && (
                    <td className={pad.td}>
                      <div className="mx-auto h-4 w-4 animate-pulse rounded bg-muted" />
                    </td>
                  )}
                  {selectionEnabled && (
                    <td className={pad.td}>
                      <div className="mx-auto h-4 w-4 animate-pulse rounded bg-muted" />
                    </td>
                  )}
                  {showIndex && (
                    <td className={pad.td}>
                      <div className="mx-auto h-3.5 w-5 animate-pulse rounded bg-muted" />
                    </td>
                  )}
                  {visibleColumns.map((col) => (
                    <td key={col.key} className={pad.td}>
                      <div className="h-3.5 w-3/4 animate-pulse rounded bg-muted" />
                    </td>
                  ))}
                  {actions && (
                    <td className={pad.td}>
                      <div className="ml-auto h-3.5 w-20 animate-pulse rounded bg-muted" />
                    </td>
                  )}
                </tr>
              ))
            ) : visibleRows.length === 0 ? (
              <tr>
                <td colSpan={colSpan} className="py-14 text-center text-sm text-fg-muted">
                  {empty ??
                    (query || activeFilterChips.length > 0
                      ? '没有匹配当前筛选条件的数据'
                      : '暂无数据')}
                </td>
              </tr>
            ) : (
              visibleRows.map(({ row, index: sourceIndex }, rowIdx) => {
                const key = keyFor(row, sourceIndex);
                const selected = selectedKeys.includes(key);
                const expanded = expandedKeys.includes(key);
                const rowBg = selected
                  ? 'bg-brand-soft/45 dark:bg-brand/10'
                  : striped && rowIdx % 2 === 1
                    ? 'bg-subtle/60 hover:bg-muted/60'
                    : 'hover:bg-subtle';
                const stickyBg = selected
                  ? 'bg-surface'
                  : striped && rowIdx % 2 === 1
                    ? 'bg-subtle'
                    : 'bg-surface';

                return (
                  <Fragment key={key}>
                    <tr
                      onClick={() => onRowClick?.(row)}
                      onDoubleClick={() => onRowDoubleClick?.(row)}
                      className={cn(
                        'group/row transition-colors',
                        onRowClick && 'cursor-pointer',
                        rowBg,
                        rowClassName?.(row, sourceIndex),
                      )}
                    >
                      {expandable && (
                        <td
                          className={cn('w-10 text-center', pad.td, bordered && 'border-r border-line')}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            aria-expanded={expanded}
                            aria-label={expanded ? '收起行详情' : '展开行详情'}
                            onClick={() => toggleExpand(key)}
                            className="inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg"
                          >
                            <ChevronRight
                              size={14}
                              className={cn('transition-transform duration-150', expanded && 'rotate-90 text-brand')}
                            />
                          </button>
                        </td>
                      )}
                      {selectionEnabled && (
                        <td
                          className={cn('w-11 text-center', pad.td, bordered && 'border-r border-line')}
                          onClick={(event) => event.stopPropagation()}
                        >
                          <div className="flex items-center justify-center">
                            <Checkbox
                              size="sm"
                              ariaLabel={`选择第 ${rowIdx + 1} 行`}
                              checked={selected}
                              onChange={() =>
                                updateSelection(
                                  selected
                                    ? selectedKeys.filter((k) => k !== key)
                                    : [...selectedKeys, key],
                                )
                              }
                            />
                          </div>
                        </td>
                      )}
                      {showIndex && (
                        <td
                          className={cn(
                            'w-12 text-center font-mono text-xs tabular-nums text-fg-dim',
                            pad.td,
                            bordered && 'border-r border-line',
                          )}
                        >
                          {(currentPage - 1) * pageSize + rowIdx + 1}
                        </td>
                      )}

                      {visibleColumns.map((col) => {
                        const isEditing =
                          editingCell?.rowKey === key && editingCell?.colKey === col.key;
                        const marker = col.marker?.(row, sourceIndex);
                        const rawText = String(valueFor(row, col) ?? '');
                        const rendered = col.render
                          ? col.render(row, sourceIndex)
                          : marker
                            ? null
                            : highlightSearch && query
                              ? highlightMatch(rawText, query)
                              : rawText;

                        return (
                          <td
                            key={col.key}
                            onDoubleClick={(e) => {
                              if (!col.editable || !onCellEdit) return;
                              e.stopPropagation();
                              setEditingCell({
                                rowKey: key,
                                colKey: col.key,
                                value: rawText,
                                row,
                                index: sourceIndex,
                              });
                            }}
                            className={cn(
                              'group/cell text-fg',
                              pad.td,
                              col.align === 'center' && 'text-center',
                              col.align === 'right' && 'text-right',
                              col.ellipsis && 'max-w-[240px] truncate',
                              col.fixed === 'left' &&
                                cn('sticky left-0 z-10 shadow-[4px_0_8px_-4px_rgba(15,23,42,0.12)]', stickyBg),
                              col.fixed === 'right' &&
                                cn('sticky right-0 z-10 shadow-[-4px_0_8px_-4px_rgba(15,23,42,0.12)]', stickyBg),
                              bordered && 'border-r border-line last:border-r-0',
                              typeof col.cellClassName === 'function'
                                ? col.cellClassName(row, sourceIndex)
                                : col.cellClassName,
                            )}
                          >
                            {isEditing ? (
                              <div
                                className="flex items-center gap-1"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <input
                                  autoFocus
                                  value={editingCell.value}
                                  onChange={(e) =>
                                    setEditingCell((prev) =>
                                      prev ? { ...prev, value: e.target.value } : null,
                                    )
                                  }
                                  onKeyDown={(e) => {
                                    if (isImeComposing(e)) return;
                                    if (e.key === 'Enter') commitInlineEdit();
                                    else if (e.key === 'Escape') setEditingCell(null);
                                  }}
                                  onBlur={commitInlineEdit}
                                  className="h-7 min-w-[96px] flex-1 rounded-md border border-brand bg-surface px-2 text-xs text-fg outline-none ring-2 ring-brand/15"
                                />
                                <button
                                  type="button"
                                  aria-label="保存单元格"
                                  onMouseDown={(e) => e.preventDefault()}
                                  onClick={commitInlineEdit}
                                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand text-brand-foreground"
                                >
                                  <Check size={12} />
                                </button>
                              </div>
                            ) : (
                              <div
                                className={cn(
                                  'flex items-center gap-2',
                                  col.align === 'right' && 'justify-end',
                                  col.align === 'center' && 'justify-center',
                                )}
                              >
                                {marker && (
                                  <Badge
                                    size="sm"
                                    tone={marker.tone ?? 'neutral'}
                                    variant={marker.variant ?? 'soft'}
                                    dot={marker.dot}
                                    icon={marker.icon}
                                  >
                                    {marker.label}
                                  </Badge>
                                )}
                                {rendered !== null && rendered !== undefined && (
                                  <span className={cn(col.ellipsis && 'truncate')}>{rendered}</span>
                                )}
                                {col.editable && onCellEdit && (
                                  <button
                                    type="button"
                                    aria-label={`编辑 ${String(col.header)}`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setEditingCell({
                                        rowKey: key,
                                        colKey: col.key,
                                        value: rawText,
                                        row,
                                        index: sourceIndex,
                                      });
                                    }}
                                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-fg-dim opacity-0 transition hover:bg-muted hover:text-brand focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 group-hover/cell:opacity-100"
                                  >
                                    <Pencil size={11} />
                                  </button>
                                )}
                              </div>
                            )}
                          </td>
                        );
                      })}

                      {actions && (
                        <td
                          style={{ width: actionsWidth, minWidth: actionsWidth }}
                          onClick={(event) => event.stopPropagation()}
                          className={cn(
                            'whitespace-nowrap text-right',
                            pad.td,
                            stickyActions &&
                              cn(
                                'sticky right-0 z-10 shadow-[-4px_0_8px_-4px_rgba(15,23,42,0.12)]',
                                stickyBg,
                              ),
                            bordered && 'border-l border-line',
                          )}
                        >
                          <div className="inline-flex items-center justify-end gap-2">
                            {actions(row, sourceIndex)}
                          </div>
                        </td>
                      )}
                    </tr>
                    {expandable && expanded && (
                      <tr className="bg-subtle/40">
                        <td colSpan={colSpan} className="px-6 py-3.5 text-xs text-fg-secondary">
                          <div className="animate-tk-row-expand">
                            {expandable.expandedRowRender(row, sourceIndex)}
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })
            )}
          </tbody>

          {summary && visibleRows.length > 0 && (
            <tfoot>
              <tr className="border-t-2 border-line bg-subtle/70 text-xs font-semibold text-fg">
                <td colSpan={colSpan} className={pad.td}>
                  {summary(visibleRows.map((v) => v.row))}
                </td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {/* Top-Layer 零裁切列头多选筛选弹窗 */}
      <FloatingSurface
        key={filterColKey ?? 'closed'}
        open={Boolean(filterColKey && activeFilterCol?.filters)}
        onClose={() => setFilterColKey(null)}
        triggerRef={activeFilterTriggerRef}
        popoverMode="auto"
        align="start"
        minWidth={184}
        estimatedHeight={220}
      >
        {({ placement }) =>
          filterColKey && activeFilterCol?.filters ? (
            <div
              className={cn(
                'min-w-[184px] rounded-xl border border-line bg-elevated p-2 text-fg shadow-tk-md dark:shadow-tk-dark-md',
                placement === 'top' ? 'origin-bottom animate-tk-menu-in-up' : 'origin-top animate-tk-menu-in',
              )}
            >
              <div className="mb-1 flex items-center justify-between px-2 py-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-fg-dim">
                  按 {activeFilterCol.header} 筛选
                </span>
                {(colFilters[filterColKey]?.length ?? 0) > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      setColFilters((prev) => ({ ...prev, [filterColKey]: [] }))
                    }
                    className="text-[11px] font-semibold text-brand hover:underline"
                  >
                    重置
                  </button>
                )}
              </div>
              <div className="space-y-0.5 tk-menu-stagger">
                {activeFilterCol.filters.map((f) => {
                  const checked = (colFilters[filterColKey] ?? []).includes(f.value);
                  return (
                    <div
                      key={f.value}
                      className="flex items-center rounded-lg px-2 py-1.5 hover:bg-muted"
                    >
                      <Checkbox
                        size="sm"
                        checked={checked}
                        label={f.label}
                        onChange={() => toggleColFilterValue(filterColKey, f.value)}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null
        }
      </FloatingSurface>

      {pagination && (
        <Pagination
          page={currentPage}
          pageCount={pageCount}
          variant={pagination.variant ?? 'pages'}
          size={pagination.size ?? 'sm'}
          showTotal={pagination.showTotal}
          total={total}
          pageSize={pageSize}
          pageSizeOptions={pagination.pageSizeOptions}
          showQuickJumper={pagination.showQuickJumper}
          onPageChange={(nextPage) => {
            if (pagination.page === undefined) setInnerPage(nextPage);
            pagination.onChange?.(nextPage, pageSize);
          }}
          onPageSizeChange={(nextSize) => {
            if (pagination.pageSize === undefined) setInnerPageSize(nextSize);
            if (pagination.page === undefined) setInnerPage(1);
            pagination.onChange?.(1, nextSize);
          }}
        />
      )}
    </div>
  );

  if (fullscreen && typeof document !== 'undefined') {
    return (
      <>
        <div ref={rootRef} className="hidden" />
        {createPortal(tableContent, document.body)}
      </>
    );
  }
  return tableContent;
}
