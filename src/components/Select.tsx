import {
  forwardRef,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown, LoaderCircle, Plus, Search, X } from 'lucide-react';
import { cn } from '../lib/cn';
import type { Size } from '../lib/types';
import { readPortalTheme, useFloating } from '../lib/useFloating';
import { FormField } from './FormField';
import { useTokenyTheme } from './ThemeProvider';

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

const TRIGGER_SIZES: Record<'xs' | Size, string> = {
  xs: 'min-h-[26px] px-2 text-[11px] rounded-md',
  sm: 'min-h-8 px-2.5 text-xs rounded-lg',
  md: 'min-h-9 px-3 text-[13px] rounded-[9px]',
  lg: 'min-h-[42px] px-3.5 text-sm rounded-[11px]',
};

const TRIGGER_VARIANTS: Record<'default' | 'ghost' | 'pill', string> = {
  default: 'border bg-surface shadow-tk-inset',
  ghost: 'border border-transparent bg-transparent shadow-none hover:bg-subtle',
  pill: 'border bg-surface rounded-full shadow-tk-inset',
};

/**
 * Portal 下拉选择器：
 * - 支持单选与 multiple 多选（Tag 展示 + maxTagCount 折叠 + 勾选复选框）
 * - 支持 searchable 过滤、creatable 新建选项、loading 态、footer 底部操作槽
 * - 弹层挂载在 document.body (z-[9999])，在 Dialog / Drawer / Table 内永不被裁切
 */
export const Select = forwardRef<HTMLButtonElement, SelectProps>(function Select(
  {
    id,
    label,
    required,
    hint,
    error,
    options = [],
    groups = [],
    value,
    defaultValue = null,
    onValueChange,
    multiple = false,
    values,
    defaultValues = [],
    onValuesChange,
    maxTagCount = 3,
    placeholder = '请选择',
    searchable = false,
    clearable = false,
    creatable = false,
    onCreateOption,
    loading = false,
    menuTitle,
    footer,
    disabled = false,
    size,
    variant = 'default',
    leadingIcon,
    align = 'start',
    minMenuWidth = 180,
    emptyText = '暂无匹配项',
    name,
    title,
    'aria-label': ariaLabel,
    'data-testid': dataTestId,
    className,
    wrapperClassName,
  },
  ref,
) {
  const ctx = useTokenyTheme();
  const resolvedSize: 'xs' | Size = size ?? ctx.size;
  const uid = useId();
  const selectId = id ?? `tk-select-${uid}`;
  const messageId = `${selectId}-msg`;
  const listId = `${selectId}-list`;

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const floatingRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const [open, setOpen] = useState(false);
  const [innerValue, setInnerValue] = useState<string | null>(defaultValue);
  const [innerValues, setInnerValues] = useState<string[]>(defaultValues);
  const [customOptions, setCustomOptions] = useState<SelectOption[]>([]);
  const [query, setQuery] = useState('');
  const [highlightIndex, setHighlightIndex] = useState(-1);

  const resolvedValue = value === undefined ? innerValue : value;
  const resolvedValues = values === undefined ? innerValues : values;

  const allTopOptions = useMemo(
    () => [...options, ...customOptions],
    [customOptions, options],
  );
  const flatAll = useMemo(
    () => [...allTopOptions, ...groups.flatMap((g) => g.options)],
    [allTopOptions, groups],
  );
  const selectedOption = useMemo(
    () => flatAll.find((opt) => opt.value === resolvedValue),
    [flatAll, resolvedValue],
  );
  const selectedMultiOptions = useMemo(
    () =>
      resolvedValues
        .map((v) => flatAll.find((opt) => opt.value === v))
        .filter((item): item is SelectOption => Boolean(item)),
    [flatAll, resolvedValues],
  );

  const normalizedQuery = query.trim().toLowerCase();
  const matches = (opt: SelectOption) =>
    !normalizedQuery ||
    `${String(opt.label ?? '')} ${String(opt.description ?? '')}`
      .toLowerCase()
      .includes(normalizedQuery);

  const filteredOptions = useMemo(() => allTopOptions.filter(matches), [allTopOptions, normalizedQuery]);
  const filteredGroups = useMemo(
    () =>
      groups
        .map((g) => ({ ...g, options: g.options.filter(matches) }))
        .filter((g) => g.options.length > 0),
    [groups, normalizedQuery],
  );
  const flatFiltered = useMemo(
    () => [...filteredOptions, ...filteredGroups.flatMap((g) => g.options)],
    [filteredGroups, filteredOptions],
  );

  const canCreate =
    creatable &&
    query.trim().length > 0 &&
    !flatAll.some((opt) => String(opt.label).toLowerCase() === normalizedQuery);

  const close = () => {
    setOpen(false);
    setQuery('');
    setHighlightIndex(-1);
  };

  const pos = useFloating({
    open,
    triggerRef,
    floatingRef,
    onClose: close,
    align,
    matchWidth: true,
    estimatedHeight: 280,
    minWidth: minMenuWidth,
  });

  useEffect(() => {
    if (open && (searchable || creatable)) {
      const timer = window.setTimeout(() => searchInputRef.current?.focus(), 16);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [creatable, open, searchable]);

  const commitSingle = (nextVal: string | null, option?: SelectOption) => {
    if (value === undefined) setInnerValue(nextVal);
    onValueChange?.(nextVal, option);
    close();
  };

  const toggleMulti = (opt: SelectOption) => {
    const exists = resolvedValues.includes(opt.value);
    const next = exists
      ? resolvedValues.filter((v) => v !== opt.value)
      : [...resolvedValues, opt.value];
    if (values === undefined) setInnerValues(next);
    const nextOpts = next
      .map((v) => flatAll.find((o) => o.value === v) ?? (o => o)(opt))
      .filter(Boolean);
    onValuesChange?.(next, nextOpts);
  };

  const handleSelectOption = (opt: SelectOption) => {
    if (opt.disabled) return;
    if (multiple) {
      toggleMulti(opt);
    } else {
      commitSingle(opt.value, opt);
    }
  };

  const handleCreate = () => {
    const trimmed = query.trim();
    if (!trimmed) return;
    const created: SelectOption = { value: trimmed, label: trimmed };
    setCustomOptions((prev) => [...prev, created]);
    onCreateOption?.(trimmed);
    if (multiple) {
      const next = [...resolvedValues, created.value];
      if (values === undefined) setInnerValues(next);
      onValuesChange?.(next, [...selectedMultiOptions, created]);
      setQuery('');
    } else {
      commitSingle(created.value, created);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    if (!open && (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      setOpen(true);
      setHighlightIndex(0);
      return;
    }
    if (!open) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightIndex((i) => Math.min(flatFiltered.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightIndex((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (canCreate && flatFiltered.length === 0) {
        handleCreate();
        return;
      }
      const target = flatFiltered[highlightIndex];
      if (target && !target.disabled) handleSelectOption(target);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      close();
    }
  };

  const hasSelection = multiple ? selectedMultiOptions.length > 0 : Boolean(selectedOption);
  const showClear = clearable && !disabled && hasSelection;

  const setTriggerRefs = (el: HTMLButtonElement | null) => {
    triggerRef.current = el;
    if (typeof ref === 'function') ref(el);
    else if (ref) ref.current = el;
  };

  const portalTheme = open ? readPortalTheme(triggerRef.current) : null;

  const renderOption = (opt: SelectOption, idx: number) => {
    const active = multiple
      ? resolvedValues.includes(opt.value)
      : opt.value === resolvedValue;
    const highlighted = idx === highlightIndex;

    return (
      <button
        key={opt.value}
        type="button"
        role="option"
        aria-selected={active}
        disabled={opt.disabled}
        onMouseEnter={() => setHighlightIndex(idx)}
        onClick={() => handleSelectOption(opt)}
        className={cn(
          'flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] transition-all duration-150 active:scale-[0.985]',
          opt.disabled && 'cursor-not-allowed opacity-45',
          active
            ? 'bg-brand-soft font-semibold text-brand-hover dark:bg-brand/20 dark:text-indigo-200'
            : highlighted
              ? 'bg-subtle text-fg'
              : 'text-fg-secondary hover:bg-subtle hover:text-fg',
        )}
      >
        <span className="flex min-w-0 items-center gap-2">
          {multiple && (
            <span
              className={cn(
                'inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors',
                active
                  ? 'border-brand bg-brand text-brand-foreground'
                  : 'border-line-strong bg-surface',
              )}
            >
              {active && <Check size={11} strokeWidth={2.8} className="animate-tk-check-pop" />}
            </span>
          )}
          {opt.icon && <span className="inline-flex shrink-0 items-center text-fg-muted">{opt.icon}</span>}
          <span className="min-w-0">
            <span className="flex items-center gap-1.5 leading-snug">
              <span className="truncate">{opt.label}</span>
              {opt.badges && opt.badges.length > 0 && (
                <span className="inline-flex shrink-0 items-center gap-1">
                  {opt.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded border border-brand-border/70 bg-brand-soft px-1 py-px text-[9.5px] font-semibold text-brand dark:border-brand/35 dark:bg-brand/20 dark:text-indigo-200"
                    >
                      {badge}
                    </span>
                  ))}
                </span>
              )}
            </span>
            {opt.description && (
              <span className="mt-0.5 block truncate text-[11px] font-normal text-fg-muted">
                {opt.description}
              </span>
            )}
          </span>
        </span>
        {!multiple && active && <Check size={14} className="shrink-0 text-brand animate-tk-check-pop" />}
      </button>
    );
  };

  let runningIndex = 0;

  return (
    <FormField
      label={label}
      htmlFor={selectId}
      required={required}
      hint={hint}
      error={error}
      messageId={messageId}
      className={wrapperClassName}
    >
      {name && (
        <input
          type="hidden"
          name={name}
          value={multiple ? resolvedValues.join(',') : (resolvedValue ?? '')}
        />
      )}
      <button
        ref={setTriggerRefs}
        id={selectId}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? messageId : undefined}
        aria-label={ariaLabel}
        data-testid={dataTestId}
        title={title}
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={handleKeyDown}
        className={cn(
          'flex w-full min-w-0 items-center justify-between gap-1.5 py-0.5 text-left transition-all duration-150',
          'focus-visible:outline-none',
          TRIGGER_SIZES[resolvedSize],
          TRIGGER_VARIANTS[variant],
          error
            ? 'border-red-400 focus-visible:border-red-500 focus-visible:ring-[3px] focus-visible:ring-red-500/18'
            : open
              ? 'border-brand ring-[3px] ring-brand/15'
              : variant === 'ghost'
                ? 'focus-visible:border-brand focus-visible:ring-[3px] focus-visible:ring-brand/15'
                : 'border-line-strong hover:border-fg-dim focus-visible:border-brand focus-visible:ring-[3px] focus-visible:ring-brand/15',
          disabled && 'cursor-not-allowed bg-muted/65 opacity-60',
          className,
        )}
      >
        {multiple ? (
          <span className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
            {selectedMultiOptions.length === 0 ? (
              <span className="truncate text-fg-dim">{placeholder}</span>
            ) : (
              <>
                {selectedMultiOptions.slice(0, maxTagCount).map((opt) => (
                  <span
                    key={opt.value}
                    className="inline-flex max-w-[140px] items-center gap-1 rounded-md border border-brand-border/80 bg-brand-soft/80 px-1.5 py-0.5 text-[11px] font-semibold text-brand-hover dark:border-brand/35 dark:bg-brand/20 dark:text-indigo-200"
                  >
                    <span className="truncate">{opt.label}</span>
                    <span
                      role="button"
                      tabIndex={-1}
                      aria-label={`移除 ${String(opt.label)}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleMulti(opt);
                      }}
                      className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded hover:bg-brand/20"
                    >
                      <X size={10} />
                    </span>
                  </span>
                ))}
                {selectedMultiOptions.length > maxTagCount && (
                  <span className="inline-flex items-center rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] font-semibold text-fg-muted">
                    +{selectedMultiOptions.length - maxTagCount}
                  </span>
                )}
              </>
            )}
          </span>
        ) : (
          <span
            className={cn(
              'flex min-w-0 flex-1 items-center gap-1.5 truncate',
              selectedOption ? 'text-fg' : 'text-fg-dim',
            )}
          >
            {(leadingIcon ?? selectedOption?.icon) && (
              <span className="inline-flex shrink-0 items-center text-fg-muted">
                {leadingIcon ?? selectedOption?.icon}
              </span>
            )}
            <span className="truncate">{selectedOption?.label ?? placeholder}</span>
          </span>
        )}

        <span className="inline-flex shrink-0 items-center gap-1">
          {loading && <LoaderCircle size={13} className="animate-spin text-fg-muted" />}
          {showClear && (
            <span
              role="button"
              tabIndex={-1}
              aria-label="清空选择"
              onClick={(e) => {
                e.stopPropagation();
                if (multiple) {
                  if (values === undefined) setInnerValues([]);
                  onValuesChange?.([], []);
                } else {
                  commitSingle(null, undefined);
                }
              }}
              className="inline-flex h-5 w-5 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg"
            >
              <X size={12} />
            </span>
          )}
          <ChevronDown
            size={14}
            className={cn(
              'text-fg-muted transition-transform duration-200 ease-out',
              open && 'rotate-180 text-brand',
            )}
          />
        </span>
      </button>

      {open &&
        portalTheme &&
        createPortal(
          <div
            data-theme={portalTheme.isDark ? 'dark' : 'light'}
            style={{
              ...portalTheme.themeStyle,
              position: 'fixed',
              top: pos.top,
              left: pos.left,
              width: pos.width,
              zIndex: 9999,
            }}
            className={cn(portalTheme.isDark && 'dark')}
          >
            <div
              ref={floatingRef}
              id={listId}
              role="listbox"
              aria-multiselectable={multiple || undefined}
              onKeyDown={handleKeyDown}
              className={cn(
                'overflow-hidden rounded-xl border border-line bg-elevated p-1.5 text-fg',
                pos.placement === 'top' ? 'origin-bottom animate-tk-menu-in-up' : 'origin-top animate-tk-menu-in',
                portalTheme.isDark ? 'shadow-tk-dark-md' : 'shadow-tk-md',
              )}
            >
              {menuTitle && (
                <div className="px-2.5 pb-1 pt-0.5 text-[10.5px] font-semibold text-fg-muted">
                  {menuTitle}
                </div>
              )}
              {(searchable || creatable) && (
                <div className="mb-1.5 flex items-center gap-2 rounded-lg border border-line bg-subtle px-2.5 py-1.5">
                  <Search size={13} className="shrink-0 text-fg-muted" />
                  <input
                    ref={searchInputRef}
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setHighlightIndex(0);
                    }}
                    placeholder={creatable ? '搜索或输入新选项后回车...' : '搜索选项...'}
                    className="w-full min-w-0 border-0 bg-transparent text-xs text-fg outline-none placeholder:text-fg-dim"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="清空搜索"
                      className="text-fg-muted hover:text-fg"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>
              )}

              <div
                className="tk-scrollbar tk-menu-stagger overflow-y-auto overscroll-contain"
                style={{ maxHeight: Math.min(pos.maxHeight - 16, 260) }}
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2 py-6 text-xs text-fg-muted">
                    <LoaderCircle size={14} className="animate-spin text-brand" />
                    加载选项中...
                  </div>
                ) : flatFiltered.length === 0 && !canCreate ? (
                  <div className="py-6 text-center text-xs text-fg-muted">{emptyText}</div>
                ) : (
                  <>
                    {filteredOptions.map((opt) => {
                      const idx = runningIndex++;
                      return renderOption(opt, idx);
                    })}
                    {filteredGroups.map((group, gIdx) => (
                      <div key={gIdx} className={cn(gIdx > 0 || filteredOptions.length > 0 ? 'mt-1.5 pt-1.5 border-t border-line' : '')}>
                        <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-fg-dim">
                          {group.label}
                        </div>
                        {group.options.map((opt) => {
                          const idx = runningIndex++;
                          return renderOption(opt, idx);
                        })}
                      </div>
                    ))}
                    {canCreate && (
                      <button
                        type="button"
                        onClick={handleCreate}
                        className="mt-1 flex w-full items-center gap-2 rounded-lg border border-dashed border-brand/40 bg-brand-soft/60 px-2.5 py-2 text-left text-xs font-semibold text-brand-hover hover:bg-brand-soft dark:bg-brand/15 dark:text-indigo-200"
                      >
                        <Plus size={13} />
                        <span>创建并选中 “{query.trim()}”</span>
                      </button>
                    )}
                  </>
                )}
              </div>

              {footer && (
                <div className="mt-1.5 border-t border-line pt-1.5">
                  {typeof footer === 'function' ? footer(close) : footer}
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </FormField>
  );
});
