import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  File as FileIcon,
  Folder,
  FolderOpen,
  Info,
  Trash2,
  Search,
  TriangleAlert,
  UploadCloud,
  X,
} from 'lucide-react';
import { cn } from '../lib/cn';
import type { Size, Tone } from '../lib/types';
import { useTokenyTheme } from './ThemeProvider';
import { Checkbox } from './Controls';

/* ---------- Card ---------- */
export type CardVariant = 'default' | 'elevated' | 'glass' | 'bordered';

export function Card({
  className,
  interactive = false,
  variant = 'default',
  loading = false,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  interactive?: boolean;
  variant?: CardVariant;
  loading?: boolean;
}) {
  return (
    <div
      className={cn(
        'rounded-xl text-fg transition-colors duration-150',
        variant === 'default' && 'tk-surface',
        variant === 'elevated' && 'border border-line bg-elevated',
        variant === 'glass' && 'border border-line/70 bg-surface/75 backdrop-blur-md',
        variant === 'bordered' && 'border-2 border-line-strong bg-surface',
        interactive && 'cursor-pointer hover:border-brand/50 hover:bg-subtle/40',
        className,
      )}
      {...props}
    >
      {loading ? (
        <div className="space-y-3 p-5">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-4/5" />
        </div>
      ) : (
        children
      )}
    </div>
  );
}

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex items-start justify-between gap-3 p-5 pb-3', className)} {...props} />;
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn('tk-heading-balance text-sm font-bold text-fg', className)} {...props} />;
}

export function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('mt-1 text-xs text-fg-muted', className)} {...props} />;
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-5 pt-0', className)} {...props} />;
}

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('flex items-center justify-end gap-2 border-t border-line px-5 py-3.5', className)}
      {...props}
    />
  );
}

/* ---------- Collapse (native <details> + ::details-content smooth animation) ---------- */
export interface CollapseItemData {
  key: string;
  title: ReactNode;
  extra?: ReactNode;
  content: ReactNode;
}

export function Collapse({
  items,
  defaultActiveKeys = [],
  accordion = false,
  className,
}: {
  items: CollapseItemData[];
  defaultActiveKeys?: string[];
  accordion?: boolean;
  className?: string;
}) {
  const groupName = useId();
  const [openKeys, setOpenKeys] = useState<string[]>(() =>
    accordion ? defaultActiveKeys.slice(0, 1) : defaultActiveKeys,
  );

  const handleToggle = (key: string, nextOpen: boolean) => {
    setOpenKeys((prev) => {
      if (nextOpen) {
        if (accordion) return [key];
        return prev.includes(key) ? prev : [...prev, key];
      }
      return prev.filter((k) => k !== key);
    });
  };

  return (
    <div className={cn('divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface', className)}>
      {items.map((item) => {
        const isOpen = openKeys.includes(item.key);
        return (
          <details
            key={item.key}
            name={accordion ? groupName : undefined}
            open={isOpen}
            onToggle={(e) => handleToggle(item.key, e.currentTarget.open)}
            className="tk-collapse-item"
          >
            <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-left text-[13px] font-semibold text-fg transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/35">
              <span className="flex items-center gap-2">
                <ChevronRight
                  size={15}
                  aria-hidden="true"
                  className="tk-collapse-chevron shrink-0 text-fg-muted transition-transform duration-200"
                />
                <span>{item.title}</span>
              </span>
              {item.extra && (
                <span className="shrink-0" onClick={(e) => e.stopPropagation()}>
                  {item.extra}
                </span>
              )}
            </summary>
            <div className="border-t border-line/60 px-4 py-3 pl-9 text-xs leading-relaxed text-fg-secondary">
              {item.content}
            </div>
          </details>
        );
      })}
    </div>
  );
}

/* ---------- Tree ---------- */
export interface TreeNode {
  key: string;
  title: ReactNode;
  icon?: ReactNode;
  extra?: ReactNode;
  children?: TreeNode[];
}

export interface TreeProps {
  data: TreeNode[];
  checkable?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  defaultExpandedKeys?: string[];
  selectedKey?: string;
  onSelect?: (node: TreeNode) => void;
  checkedKeys?: string[];
  onCheck?: (keys: string[]) => void;
  className?: string;
}

export function Tree({
  data,
  checkable = false,
  searchable = false,
  searchPlaceholder = '搜索目录节点...',
  defaultExpandedKeys = [],
  selectedKey,
  onSelect,
  checkedKeys,
  onCheck,
  className,
}: TreeProps) {
  const [expanded, setExpanded] = useState<string[]>(defaultExpandedKeys);
  const [innerSelected, setInnerSelected] = useState<string | undefined>(selectedKey);
  const [innerChecked, setInnerChecked] = useState<string[]>(checkedKeys ?? []);
  const [query, setQuery] = useState('');
  const normalizedQuery = query.trim().toLowerCase();

  const filterTree = (nodes: TreeNode[]): TreeNode[] => {
    if (!normalizedQuery) return nodes;
    const result: TreeNode[] = [];
    for (const node of nodes) {
      const childHits = node.children ? filterTree(node.children) : [];
      const selfHit = String(node.title ?? '').toLowerCase().includes(normalizedQuery);
      if (selfHit || childHits.length > 0) {
        result.push({ ...node, children: childHits.length > 0 ? childHits : node.children });
      }
    }
    return result;
  };
  const filteredData = filterTree(data);

  const activeSelected = selectedKey ?? innerSelected;
  const activeChecked = checkedKeys ?? innerChecked;

  const toggleExpand = (key: string) =>
    setExpanded((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));

  const toggleCheck = (key: string) => {
    const next = activeChecked.includes(key)
      ? activeChecked.filter((k) => k !== key)
      : [...activeChecked, key];
    if (checkedKeys === undefined) setInnerChecked(next);
    onCheck?.(next);
  };

  const renderNodes = (nodes: TreeNode[], depth = 0) => (
    <ul
      role={depth === 0 ? 'tree' : 'group'}
      className={cn(depth > 0 && 'ml-3.5 border-l border-line pl-2.5', 'space-y-0.5')}
    >
      {nodes.map((node) => {
        const hasChildren = Boolean(node.children?.length);
        const isExpanded = Boolean(normalizedQuery) || expanded.includes(node.key);
        const isSelected = activeSelected === node.key;

        return (
          <li key={node.key}>
              <div
                role="treeitem"
                tabIndex={0}
                aria-selected={isSelected}
                aria-expanded={hasChildren ? isExpanded : undefined}
                onClick={() => {
                  if (selectedKey === undefined) setInnerSelected(node.key);
                  onSelect?.(node);
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    if (selectedKey === undefined) setInnerSelected(node.key);
                    onSelect?.(node);
                  } else if (hasChildren && event.key === 'ArrowRight' && !isExpanded) {
                    event.preventDefault();
                    toggleExpand(node.key);
                  } else if (hasChildren && event.key === 'ArrowLeft' && isExpanded) {
                    event.preventDefault();
                    toggleExpand(node.key);
                  }
                }}
                className={cn(
                  'group flex h-8 cursor-pointer items-center gap-1.5 rounded-lg px-2 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
                  isSelected
                    ? 'bg-brand-soft/75 font-semibold text-brand-text dark:bg-brand/20'
                    : 'text-fg-secondary hover:bg-muted hover:text-fg',
                )}
              >
              {hasChildren ? (
                <button
                  type="button"
                  aria-label={isExpanded ? '收起' : '展开'}
                  onClick={(event) => {
                    event.stopPropagation();
                    toggleExpand(node.key);
                  }}
                  className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-fg-dim hover:bg-black/5 hover:text-fg dark:hover:bg-white/10"
                >
                  <ChevronRight
                    size={13}
                    className={cn('transition-transform duration-150', isExpanded && 'rotate-90')}
                  />
                </button>
              ) : (
                <span className="inline-block h-5 w-5 shrink-0" />
              )}

              {checkable && (
                <span onClick={(event) => event.stopPropagation()} className="inline-flex items-center">
                  <Checkbox
                    size="sm"
                    checked={activeChecked.includes(node.key)}
                    onChange={() => toggleCheck(node.key)}
                  />
                </span>
              )}

              <span className="inline-flex shrink-0 text-fg-muted">
                {node.icon ??
                  (hasChildren ? (
                    isExpanded ? <FolderOpen size={15} /> : <Folder size={15} />
                  ) : (
                    <FileIcon size={14} />
                  ))}
              </span>

              <span className="min-w-0 flex-1 truncate">{node.title}</span>
              {node.extra && (
                <span
                  onClick={(e) => e.stopPropagation()}
                  className="ml-auto inline-flex shrink-0 items-center opacity-0 transition group-focus-within:opacity-100 group-hover:opacity-100"
                >
                  {node.extra}
                </span>
              )}
            </div>

            {hasChildren && isExpanded && renderNodes(node.children!, depth + 1)}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className={cn('select-none space-y-2', className)}>
      {searchable && (
        <div className="flex h-8 items-center gap-2 rounded-lg border border-line-strong bg-surface px-2.5 text-xs shadow-tk-inset focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/15">
          <Search size={13} className="shrink-0 text-fg-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full min-w-0 border-0 bg-transparent text-fg outline-none placeholder:text-fg-dim"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} aria-label="清空过滤" className="text-fg-muted hover:text-fg">
              <X size={12} />
            </button>
          )}
        </div>
      )}
      {filteredData.length === 0 ? (
        <div className="py-5 text-center text-xs text-fg-muted">无匹配目录节点</div>
      ) : (
        renderNodes(filteredData)
      )}
    </div>
  );
}

/* ---------- Upload (with safe URL.revokeObjectURL cleanup) ---------- */
export interface UploadFileItem {
  uid: string;
  name: string;
  size: number;
  previewUrl?: string;
  isBlobUrl?: boolean;
}

export interface UploadProps {
  multiple?: boolean;
  accept?: string;
  maxSizeMB?: number;
  maxCount?: number;
  disabled?: boolean;
  listType?: 'text' | 'picture';
  hint?: ReactNode;
  onChange?: (files: UploadFileItem[]) => void;
  onError?: (reason: string) => void;
  className?: string;
}

export function Upload({
  multiple = false,
  accept,
  maxSizeMB,
  maxCount,
  disabled = false,
  listType = 'text',
  hint = '支持拖拽或点击选择文件',
  onChange,
  onError,
  className,
}: UploadProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [files, setFiles] = useState<UploadFileItem[]>([]);
  const [dragging, setDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const filesRef = useRef(files);
  filesRef.current = files;

  useEffect(() => {
    return () => {
      filesRef.current.forEach((f) => {
        if (f.isBlobUrl && f.previewUrl) URL.revokeObjectURL(f.previewUrl);
      });
    };
  }, []);

  const addFiles = (incoming: FileList | null) => {
    if (disabled || !incoming || incoming.length === 0) return;
    setErrorMsg(null);
    const list = Array.from(incoming);
    const valid = list.filter((file) => {
      if (maxSizeMB && file.size > maxSizeMB * 1024 * 1024) {
        const msg = `${file.name} 超过最大限制 ${maxSizeMB}MB`;
        setErrorMsg(msg);
        onError?.(msg);
        return false;
      }
      return true;
    });
    if (valid.length === 0) return;

    const created: UploadFileItem[] = valid.map((file) => {
      const isImage = file.type.startsWith('image/');
      return {
        uid: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        name: file.name,
        size: file.size,
        previewUrl: isImage ? URL.createObjectURL(file) : undefined,
        isBlobUrl: isImage,
      };
    });

    setFiles((prev) => {
      if (!multiple) {
        prev.forEach((f) => f.isBlobUrl && f.previewUrl && URL.revokeObjectURL(f.previewUrl));
        const next = created.slice(0, 1);
        onChange?.(next);
        return next;
      }
      let next = [...prev, ...created];
      if (maxCount && next.length > maxCount) {
        const msg = `最多上传 ${maxCount} 个文件`;
        setErrorMsg(msg);
        onError?.(msg);
        next = next.slice(0, maxCount);
      }
      onChange?.(next);
      return next;
    });
  };

  const remove = (uid: string) => {
    setFiles((prev) => {
      const target = prev.find((f) => f.uid === uid);
      if (target?.isBlobUrl && target.previewUrl) URL.revokeObjectURL(target.previewUrl);
      const next = prev.filter((f) => f.uid !== uid);
      onChange?.(next);
      return next;
    });
  };

  const formatSize = (bytes: number) =>
    bytes < 1024 ? `${bytes} B` : bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(1)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <div
        role="button"
        tabIndex={0}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(event) => {
          if (disabled) return;
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(event) => {
          if (disabled) return;
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          if (disabled) return;
          event.preventDefault();
          setDragging(false);
          addFiles(event.dataTransfer.files);
        }}
        className={cn(
          'flex min-h-[116px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-5 text-center transition-all',
          disabled ? 'cursor-not-allowed opacity-55' : 'cursor-pointer',
          dragging
            ? 'border-brand bg-brand-soft/60 dark:bg-brand/15'
            : 'border-line-strong bg-subtle/60 hover:border-brand/70 hover:bg-subtle',
        )}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-brand shadow-tk-xs">
          <UploadCloud size={19} />
        </div>
        <div className="text-[13px] font-semibold text-fg">点击或拖拽文件到此区域上传</div>
        <div className="text-xs text-fg-muted">{hint}</div>
        {(maxSizeMB || maxCount) && (
          <div className="font-mono text-[11px] text-fg-dim">
            {maxSizeMB ? `单文件 ≤ ${maxSizeMB}MB` : ''}
            {maxSizeMB && maxCount ? ' · ' : ''}
            {maxCount ? `最多 ${maxCount} 个` : ''}
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          hidden
          disabled={disabled}
          multiple={multiple}
          accept={accept}
          onChange={(event) => {
            addFiles(event.target.files);
            event.target.value = '';
          }}
        />
      </div>
      {errorMsg && (
        <p className="text-xs font-medium text-red-600 dark:text-red-400">{errorMsg}</p>
      )}

      {files.length > 0 && (
        <div className={cn(listType === 'picture' ? 'grid grid-cols-3 gap-2.5 sm:grid-cols-4' : 'space-y-1.5')}>
          {files.map((file) =>
            listType === 'picture' && file.previewUrl ? (
              <div
                key={file.uid}
                className="group relative aspect-square overflow-hidden rounded-xl border border-line bg-subtle"
              >
                <img src={file.previewUrl} alt={file.name} className="h-full w-full object-cover" />
                <button
                  type="button"
                  aria-label={`移除 ${file.name}`}
                  onClick={() => remove(file.uid)}
                  className="absolute right-1.5 top-1.5 inline-flex h-6 w-6 items-center justify-center rounded-md bg-black/65 text-white opacity-0 transition focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white group-hover:opacity-100"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ) : (
              <div
                key={file.uid}
                className="flex items-center justify-between gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-xs"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <FileIcon size={14} className="shrink-0 text-fg-muted" />
                  <span className="truncate font-medium text-fg">{file.name}</span>
                  <span className="shrink-0 tabular-nums text-fg-dim">{formatSize(file.size)}</span>
                </div>
                <button
                  type="button"
                  aria-label={`移除 ${file.name}`}
                  onClick={() => remove(file.uid)}
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-dim transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/15 dark:hover:text-red-400"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ),
          )}
        </div>
      )}
    </div>
  );
}

/* ---------- Avatar & AvatarGroup ---------- */
const AVATAR_SIZE: Record<Size, string> = {
  sm: 'h-7 w-7 text-[11px]',
  md: 'h-9 w-9 text-xs',
  lg: 'h-11 w-11 text-sm',
};

export function Avatar({
  name,
  src,
  size,
  status,
  className,
}: {
  name: string;
  src?: string;
  size?: Size;
  status?: 'online' | 'busy' | 'offline';
  className?: string;
}) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  return (
    <span
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center rounded-full border-2 border-surface bg-brand font-bold text-brand-foreground select-none',
        AVATAR_SIZE[resolvedSize],
        className,
      )}
    >
      {src ? (
        <img src={src} alt={name} className="h-full w-full rounded-full object-cover" />
      ) : (
        <span>{name.slice(0, 1).toUpperCase()}</span>
      )}
      {status && (
        <span
          aria-label={status}
          className={cn(
            'absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface',
            status === 'online'
              ? 'bg-emerald-500'
              : status === 'busy'
                ? 'bg-amber-500'
                : 'bg-slate-400',
          )}
        />
      )}
    </span>
  );
}

export function AvatarGroup({
  people,
  max = 4,
  size,
}: {
  people: Array<{ name: string; src?: string }>;
  max?: number;
  size?: Size;
}) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const visible = people.slice(0, max);
  const rest = people.length - visible.length;
  return (
    <div className="flex items-center -space-x-2">
      {visible.map((p) => (
        <Avatar key={p.name} name={p.name} src={p.src} size={resolvedSize} />
      ))}
      {rest > 0 && (
        <span
          className={cn(
            'inline-flex items-center justify-center rounded-full border-2 border-surface bg-muted font-bold text-fg-secondary',
            AVATAR_SIZE[resolvedSize],
          )}
        >
          +{rest}
        </span>
      )}
    </div>
  );
}

/* ---------- Statistic (with optional SVG Sparkline) ---------- */
export function Statistic({
  label,
  value,
  prefix,
  suffix,
  delta,
  deltaTone = 'success',
  icon,
  sparkline,
  className,
}: {
  label: ReactNode;
  value: ReactNode;
  prefix?: ReactNode;
  suffix?: ReactNode;
  delta?: ReactNode;
  deltaTone?: 'success' | 'danger' | 'neutral';
  icon?: ReactNode;
  sparkline?: number[];
  className?: string;
}) {
  const sparkPath = (() => {
    if (!sparkline || sparkline.length < 2) return null;
    const w = 88;
    const h = 32;
    const min = Math.min(...sparkline);
    const max = Math.max(...sparkline);
    const span = max - min || 1;
    const pts = sparkline.map((v, i) => {
      const x = (i / (sparkline.length - 1)) * w;
      const y = h - 4 - ((v - min) / span) * (h - 8);
      return [x, y] as const;
    });
    const line = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    const area = `${line} L${w},${h} L0,${h} Z`;
    return { line, area, w, h };
  })();

  const strokeClass =
    deltaTone === 'danger'
      ? 'text-red-500'
      : deltaTone === 'neutral'
        ? 'text-fg-muted'
        : 'text-brand';

  return (
    <div className={cn('tk-surface rounded-xl p-4 transition-colors', className)}>
      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-fg-muted">
        <span>{label}</span>
        {icon && (
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-brand-soft/80 text-brand dark:bg-brand/15">
            {icon}
          </span>
        )}
      </div>
      <div className="mt-2.5 flex items-end justify-between gap-3">
        <div className="flex items-baseline gap-1 font-mono text-2xl font-bold tracking-tight tabular-nums text-fg">
          {prefix && <span className="text-sm font-semibold text-fg-muted">{prefix}</span>}
          <span>{value}</span>
          {suffix && <span className="text-xs font-semibold text-fg-muted">{suffix}</span>}
        </div>
        {sparkPath && (
          <svg
            width={sparkPath.w}
            height={sparkPath.h}
            viewBox={`0 0 ${sparkPath.w} ${sparkPath.h}`}
            className={cn('shrink-0 overflow-visible', strokeClass)}
            aria-hidden="true"
          >
            <path d={sparkPath.area} fill="currentColor" fillOpacity={0.12} />
            <path d={sparkPath.line} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      {delta && (
        <div
          className={cn(
            'mt-1.5 text-xs font-semibold',
            deltaTone === 'success'
              ? 'text-emerald-600 dark:text-emerald-400'
              : deltaTone === 'danger'
                ? 'text-red-600 dark:text-red-400'
                : 'text-fg-muted',
          )}
        >
          {delta}
        </div>
      )}
    </div>
  );
}

/* ---------- Progress (native <progress> line + ring + striped), Skeleton (shimmer), EmptyState, Alert ---------- */
const PROGRESS_TONE_COLOR: Record<'brand' | 'success' | 'warning' | 'danger', string> = {
  brand: 'rgb(var(--tkui-brand))',
  success: 'rgb(16 185 129)',
  warning: 'rgb(245 158 11)',
  danger: 'rgb(239 68 68)',
};

export function Progress({
  value,
  label,
  tone = 'brand',
  size,
  variant = 'line',
  striped = false,
  indeterminate = false,
  ariaLabel,
  className,
}: {
  value: number;
  label?: ReactNode;
  tone?: 'brand' | 'success' | 'warning' | 'danger';
  size?: Size;
  variant?: 'line' | 'circle';
  striped?: boolean;
  indeterminate?: boolean;
  ariaLabel?: string;
  className?: string;
}) {
  const ctx = useTokenyTheme();
  const resolvedSize = size ?? ctx.size;
  const labelId = useId();
  const clamped = Math.min(100, Math.max(0, value));
  const fillColor = PROGRESS_TONE_COLOR[tone];

  if (variant === 'circle') {
    const dim = resolvedSize === 'sm' ? 56 : resolvedSize === 'lg' ? 96 : 74;
    const stroke = resolvedSize === 'sm' ? 5 : resolvedSize === 'lg' ? 7 : 6;
    return (
      <div className={cn('inline-flex flex-col items-center gap-1.5', className)}>
        <div
          className="relative inline-flex items-center justify-center"
          style={{ width: dim, height: dim }}
        >
          <progress
            value={indeterminate ? undefined : clamped}
            max={100}
            aria-labelledby={label !== undefined ? labelId : undefined}
            aria-label={label === undefined ? (ariaLabel ?? '进度') : undefined}
            className="tk-progress-ring h-full w-full"
            style={
              {
                '--tk-progress-val': indeterminate ? 25 : clamped,
                '--tk-ring-thickness': `${stroke}px`,
                '--tk-ring-fill': fillColor,
              } as CSSProperties
            }
          />
          {!indeterminate && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute font-mono text-xs font-bold tabular-nums text-fg"
            >
              {clamped}%
            </span>
          )}
        </div>
        {label !== undefined && (
          <span id={labelId} className="text-xs font-medium text-fg-muted">
            {label}
          </span>
        )}
      </div>
    );
  }

  const trackH = resolvedSize === 'sm' ? 'h-1.5' : resolvedSize === 'lg' ? 'h-3' : 'h-2';

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label !== undefined && (
        <div className="flex items-center justify-between text-xs">
          <span id={labelId} className="font-medium text-fg-secondary">
            {label}
          </span>
          {!indeterminate && (
            <span aria-hidden="true" className="font-mono font-semibold tabular-nums text-fg-muted">
              {clamped}%
            </span>
          )}
        </div>
      )}
      <progress
        value={indeterminate ? undefined : clamped}
        max={100}
        aria-labelledby={label !== undefined ? labelId : undefined}
        aria-label={label === undefined ? (ariaLabel ?? '进度') : undefined}
        style={{ '--tk-prog-fill': fillColor } as CSSProperties}
        className={cn(
          'tk-progress-bar block w-full',
          trackH,
          striped && 'tk-progress-bar-striped',
        )}
      />
    </div>
  );
}

export function Skeleton({
  className,
}: {
  className?: string;
}) {
  return <div className={cn('tk-skeleton-shimmer animate-tk-shimmer rounded-lg', className)} />;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-col items-center justify-center rounded-xl border border-dashed border-line bg-subtle/40 px-6 py-10 text-center', className)}>
      {icon && (
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-fg-muted">
          {icon}
        </div>
      )}
      <h4 className="tk-heading-balance text-sm font-bold text-fg">{title}</h4>
      {description && <p className="mt-1 max-w-sm text-xs leading-relaxed text-fg-muted">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

const ALERT_STYLES: Record<Tone, { box: string; icon: ReactNode }> = {
  neutral: {
    box: 'border-line bg-subtle text-fg',
    icon: <Info size={16} className="text-fg-muted" />,
  },
  brand: {
    box: 'border-brand-border bg-brand-soft/60 text-brand-text dark:border-brand/35 dark:bg-brand/15',
    icon: <Info size={16} className="text-brand-text" />,
  },
  info: {
    box: 'border-sky-200 bg-sky-50/80 text-sky-900 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-200',
    icon: <Info size={16} className="text-sky-600 dark:text-sky-400" />,
  },
  success: {
    box: 'border-emerald-200 bg-emerald-50/80 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200',
    icon: <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400" />,
  },
  warning: {
    box: 'border-amber-200 bg-amber-50/80 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200',
    icon: <TriangleAlert size={16} className="text-amber-600 dark:text-amber-400" />,
  },
  danger: {
    box: 'border-red-200 bg-red-50/80 text-red-900 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-200',
    icon: <AlertCircle size={16} className="text-red-600 dark:text-red-400" />,
  },
};

export function Alert({
  tone = 'info',
  title,
  description,
  action,
  closable = false,
  onClose,
  banner = false,
  className,
}: {
  tone?: Tone;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  closable?: boolean;
  onClose?: () => void;
  banner?: boolean;
  className?: string;
}) {
  const [closed, setClosed] = useState(false);
  if (closed) return null;
  const st = ALERT_STYLES[tone];
  return (
    <div
      role="alert"
      className={cn(
        'flex items-start gap-3 border px-4 py-3',
        banner ? 'rounded-none border-x-0' : 'rounded-xl',
        st.box,
        className,
      )}
    >
      <span className="mt-0.5 shrink-0">{st.icon}</span>
      <div className="min-w-0 flex-1">
        <div className="text-[13px] font-semibold leading-snug">{title}</div>
        {description && <div className="mt-0.5 text-xs leading-relaxed opacity-85">{description}</div>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
      {closable && (
        <button
          type="button"
          aria-label="关闭提示"
          onClick={() => {
            setClosed(true);
            onClose?.();
          }}
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md opacity-70 transition hover:bg-black/5 hover:opacity-100 dark:hover:bg-white/10"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
