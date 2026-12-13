import { useMemo, useState, type ReactNode } from 'react';
import {
  Check,
  Clock,
  Eye,
  MoreHorizontal,
  Plus,
  Search,
  Sparkles,
  Star,
} from 'lucide-react';
import { cn } from '../lib/cn';
import { isImeComposing } from '../lib/webPlatform';
import { Button } from './Button';
import { DropdownMenu, type DropdownMenuItem } from './Overlay';

/* ─────────────────────────────────────────────────────────────────────────────
 * 1. ResourceCard (Workspace project / document / design card)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface ResourceCardProps {
  title: string;
  subtitle?: string;
  updatedAt?: string;
  badge?: ReactNode;
  thumbnail?: ReactNode;
  starred?: boolean;
  onToggleStar?: () => void;
  onOpen?: () => void;
  menuItems?: DropdownMenuItem[];
  footerExtra?: ReactNode;
  selected?: boolean;
  className?: string;
}

export function ResourceCard({
  title,
  subtitle,
  updatedAt,
  badge,
  thumbnail,
  starred,
  onToggleStar,
  onOpen,
  menuItems,
  footerExtra,
  selected = false,
  className,
}: ResourceCardProps) {
  return (
    <article
      className={cn(
        'group flex flex-col overflow-hidden rounded-xl border bg-surface transition-colors duration-150 dark:bg-elevated',
        selected
          ? 'border-brand ring-2 ring-brand/25 dark:ring-brand/35'
          : 'border-line hover:border-line-strong',
        className,
      )}
    >
      <div
        onClick={onOpen}
        className={cn(
          'relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-subtle/75 tk-dot-grid dark:bg-canvas/75',
          onOpen && 'cursor-pointer',
        )}
      >
        {thumbnail ? (
          <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]">
            {thumbnail}
          </div>
        ) : (
          <div className="flex h-full w-full items-center justify-center text-fg-muted">
            <Sparkles className="h-7 w-7 opacity-35" />
          </div>
        )}

        {badge && <div className="absolute left-2.5 top-2.5 z-10">{badge}</div>}

        {onToggleStar && (
          <button
            type="button"
            title={starred ? '取消收藏' : '收藏'}
            aria-label={starred ? '取消收藏' : '收藏'}
            aria-pressed={Boolean(starred)}
            onClick={(e) => {
              e.stopPropagation();
              onToggleStar();
            }}
            className={cn(
              'absolute right-2.5 top-2.5 z-10 inline-flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-surface/90 backdrop-blur-sm transition-all focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
              starred
                ? 'text-amber-500 opacity-100'
                : 'text-fg-muted opacity-0 hover:text-fg group-hover:opacity-100',
            )}
          >
            <Star className={cn('h-3.5 w-3.5', starred && 'fill-current')} />
          </button>
        )}

        {onOpen && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-150 group-hover:bg-black/15 group-hover:opacity-100">
            <span className="inline-flex items-center gap-1 rounded-lg bg-surface/95 px-2.5 py-1 text-[12px] font-medium text-fg shadow-tk-sm">
              <Eye className="h-3.5 w-3.5 text-brand" />
              打开项目
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-2 p-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h4
              onClick={onOpen}
              className={cn(
                'truncate text-[13.5px] font-semibold text-fg',
                onOpen && 'cursor-pointer hover:text-brand',
              )}
            >
              {title}
            </h4>
            {subtitle && (
              <p className="mt-0.5 truncate text-[12px] text-fg-secondary">{subtitle}</p>
            )}
          </div>
          {menuItems && menuItems.length > 0 && (
            <DropdownMenu
              align="end"
              items={menuItems}
              trigger={
                <button
                  type="button"
                  aria-label="更多操作"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-subtle hover:text-fg"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              }
            />
          )}
        </div>

        {(updatedAt || footerExtra) && (
          <div className="flex items-center justify-between gap-2 pt-1 text-[11px] text-fg-muted">
            <span className="inline-flex items-center gap-1 truncate">
              {updatedAt && (
                <>
                  <Clock className="h-3 w-3 shrink-0" />
                  <span>{updatedAt}</span>
                </>
              )}
            </span>
            {footerExtra && <div className="shrink-0">{footerExtra}</div>}
          </div>
        )}
      </div>
    </article>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 2. TemplateGallery (Category filter + search + thumbnail template chooser)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface TemplateGalleryItem {
  id: string;
  name: string;
  category: string;
  description?: string;
  tags?: string[];
  badge?: string;
  preview?: ReactNode;
}

export interface TemplateGalleryProps {
  templates: TemplateGalleryItem[];
  activeId?: string;
  onSelect: (template: TemplateGalleryItem) => void;
  onPreview?: (template: TemplateGalleryItem) => void;
  searchable?: boolean;
  columns?: 2 | 3 | 4;
  emptyText?: string;
  className?: string;
}

export function TemplateGallery({
  templates,
  activeId,
  onSelect,
  onPreview,
  searchable = true,
  columns = 3,
  emptyText = '没有找到匹配的模板',
  className,
}: TemplateGalleryProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('全部');

  const categories = useMemo(() => {
    const set = new Set<string>(['全部']);
    for (const t of templates) set.add(t.category);
    return Array.from(set);
  }, [templates]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return templates.filter((t) => {
      if (category !== '全部' && t.category !== category) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        (t.description?.toLowerCase().includes(q) ?? false) ||
        (t.tags?.some((tag) => tag.toLowerCase().includes(q)) ?? false)
      );
    });
  }, [templates, query, category]);

  const gridCols =
    columns === 2
      ? 'sm:grid-cols-2'
      : columns === 4
        ? 'sm:grid-cols-2 lg:grid-cols-4'
        : 'sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div className={cn('space-y-4', className)}>
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  'rounded-lg border px-2.5 py-1 text-[12px] font-medium transition-colors',
                  active
                    ? 'border-brand bg-brand text-white'
                    : 'border-transparent bg-subtle text-fg-secondary hover:bg-muted hover:text-fg dark:border-line/70',
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {searchable && (
          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fg-muted" />
            <input
              type="text"
              aria-label="搜索模板名称或标签"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索模板名称或标签..."
              className="h-8 w-full rounded-lg border border-line-strong bg-surface pl-8 pr-2.5 text-[12.5px] text-fg shadow-tk-inset placeholder:text-fg-muted focus:border-brand focus:outline-none dark:bg-canvas/70"
            />
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-line py-10 text-center text-[12.5px] text-fg-muted">
          {emptyText}
        </div>
      ) : (
        <div className={cn('grid gap-3.5', gridCols)}>
          {filtered.map((tpl) => {
            const isActive = tpl.id === activeId;
            return (
              <div
                key={tpl.id}
                className={cn(
                  'group flex flex-col overflow-hidden rounded-xl border bg-surface transition-colors dark:bg-elevated',
                  isActive
                    ? 'border-brand ring-2 ring-brand/25 dark:ring-brand/35'
                    : 'border-line hover:border-line-strong',
                )}
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-subtle/75 tk-dot-grid dark:bg-canvas/75">
                  {tpl.preview ?? (
                    <div className="flex h-full w-full items-center justify-center text-fg-muted">
                      <Sparkles className="h-6 w-6 opacity-35" />
                    </div>
                  )}
                  {tpl.badge && (
                    <span className="absolute left-2 top-2 rounded-md bg-brand px-1.5 py-0.5 text-[10px] font-semibold text-white">
                      {tpl.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute right-2 top-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand text-white">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between gap-2.5 p-3">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h5 className="truncate text-[13px] font-semibold text-fg">{tpl.name}</h5>
                      <span className="shrink-0 text-[10.5px] text-fg-muted">{tpl.category}</span>
                    </div>
                    {tpl.description && (
                      <p className="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-fg-secondary">
                        {tpl.description}
                      </p>
                    )}
                    {tpl.tags && tpl.tags.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {tpl.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-line/70 bg-subtle px-1.5 py-0.5 text-[10px] font-medium text-fg-secondary dark:bg-muted/85"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 pt-1">
                    <Button
                      size="sm"
                      variant={isActive ? 'soft' : 'primary'}
                      className="flex-1"
                      onClick={() => onSelect(tpl)}
                    >
                      {isActive ? '当前使用中' : '使用模板'}
                    </Button>
                    {onPreview && (
                      <Button size="sm" variant="secondary" onClick={() => onPreview(tpl)}>
                        预览
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 3. KanbanBoard (Multi-column drag-and-drop board for TaskGrid & PhaseGrid)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface KanbanCardItem {
  id: string;
  title: string;
  description?: string;
  tag?: string;
  tagTone?: 'neutral' | 'brand' | 'success' | 'warning' | 'danger';
  dueText?: string;
  assignee?: string;
  meta?: ReactNode;
}

export interface KanbanColumnData<T extends KanbanCardItem = KanbanCardItem> {
  id: string;
  title: string;
  color?: string;
  canAdd?: boolean;
  items: T[];
}

export interface KanbanBoardProps<T extends KanbanCardItem = KanbanCardItem> {
  columns: KanbanColumnData<T>[];
  onMoveCard?: (cardId: string, fromColumnId: string, toColumnId: string) => void;
  onAddCard?: (columnId: string, title: string) => void;
  onCardClick?: (card: T, columnId: string) => void;
  renderCard?: (card: T, columnId: string) => ReactNode;
  className?: string;
}

const KANBAN_TAG_TONE: Record<NonNullable<KanbanCardItem['tagTone']>, string> = {
  neutral: 'bg-subtle text-fg-secondary',
  brand: 'bg-brand-soft text-brand',
  success: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400',
  warning: 'bg-amber-500/12 text-amber-500',
  danger: 'bg-red-500/12 text-red-600 dark:text-red-400',
};

export function KanbanBoard<T extends KanbanCardItem = KanbanCardItem>({
  columns,
  onMoveCard,
  onAddCard,
  onCardClick,
  renderCard,
  className,
}: KanbanBoardProps<T>) {
  const [dragging, setDragging] = useState<{ cardId: string; fromCol: string } | null>(null);
  const [overCol, setOverCol] = useState<string | null>(null);
  const [addingCol, setAddingCol] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState('');

  const commitAdd = (columnId: string) => {
    const trimmed = draftTitle.trim();
    if (trimmed && onAddCard) {
      onAddCard(columnId, trimmed);
    }
    setDraftTitle('');
    setAddingCol(null);
  };

  return (
    <div className={cn('flex gap-3.5 overflow-x-auto pb-2', className)}>
      {columns.map((col) => {
        const isOver = overCol === col.id && dragging && dragging.fromCol !== col.id;
        return (
          <div
            key={col.id}
            onDragOver={(e) => {
              if (!onMoveCard || !dragging) return;
              e.preventDefault();
              setOverCol(col.id);
            }}
            onDragLeave={() => {
              if (overCol === col.id) setOverCol(null);
            }}
            onDrop={(e) => {
              e.preventDefault();
              if (onMoveCard && dragging && dragging.fromCol !== col.id) {
                onMoveCard(dragging.cardId, dragging.fromCol, col.id);
              }
              setDragging(null);
              setOverCol(null);
            }}
            className={cn(
              'flex w-72 shrink-0 flex-col rounded-2xl border bg-subtle/60 p-2.5 transition-colors dark:bg-canvas/70',
              isOver ? 'border-brand bg-brand-soft/35' : 'border-line',
            )}
          >
            <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: col.color ?? 'rgb(var(--tkui-brand))' }}

                />
                <span className="truncate text-[13px] font-semibold text-fg">{col.title}</span>
                <span className="rounded-full border border-line/60 bg-surface px-1.5 py-0.5 font-mono text-[11px] font-medium text-fg-muted dark:bg-muted">
                  {col.items.length}
                </span>
              </div>
              {onAddCard && col.canAdd !== false && (
                <button
                  type="button"
                  aria-label={`在${col.title}添加卡片`}
                  onClick={() => {
                    setAddingCol(col.id);
                    setDraftTitle('');
                  }}
                  className="inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-surface hover:text-fg"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-1 flex-col gap-2">
              {col.items.map((card) => (
                <div
                  key={card.id}
                  draggable={Boolean(onMoveCard)}
                  onDragStart={() => setDragging({ cardId: card.id, fromCol: col.id })}
                  onDragEnd={() => {
                    setDragging(null);
                    setOverCol(null);
                  }}
                  onClick={() => onCardClick?.(card, col.id)}
                  className={cn(
                    'rounded-xl border border-line bg-surface p-3 transition-colors hover:border-line-strong dark:bg-elevated',
                    onMoveCard && 'cursor-grab active:cursor-grabbing',
                    onCardClick && 'cursor-pointer',
                    dragging?.cardId === card.id && 'opacity-50',
                  )}
                >
                  {renderCard ? (
                    renderCard(card, col.id)
                  ) : (
                    <div className="space-y-2">
                      {card.tag && (
                        <span
                          className={cn(
                            'inline-block rounded px-1.5 py-0.5 text-[10.5px] font-medium',
                            KANBAN_TAG_TONE[card.tagTone ?? 'neutral'],
                          )}
                        >
                          {card.tag}
                        </span>
                      )}
                      <div className="text-[13px] font-medium leading-snug text-fg">
                        {card.title}
                      </div>
                      {card.description && (
                        <p className="line-clamp-2 text-[11.5px] text-fg-secondary">
                          {card.description}
                        </p>
                      )}
                      {(card.dueText || card.assignee || card.meta) && (
                        <div className="flex items-center justify-between gap-2 pt-1 text-[11px] text-fg-muted">
                          <span>{card.dueText}</span>
                          <span className="truncate font-medium text-fg-secondary">
                            {card.meta ?? card.assignee}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {addingCol === col.id && (
                <div className="rounded-xl border border-brand bg-surface p-2.5">
                  <input
                    autoFocus
                    type="text"
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (isImeComposing(e)) return;
                      if (e.key === 'Enter') commitAdd(col.id);
                      if (e.key === 'Escape') setAddingCol(null);
                    }}
                    placeholder="输入任务标题，回车创建..."
                    className="w-full bg-transparent text-[12.5px] text-fg placeholder:text-fg-muted focus:outline-none"
                  />
                  <div className="mt-2 flex items-center justify-end gap-1.5">
                    <Button size="sm" variant="ghost" onClick={() => setAddingCol(null)}>
                      取消
                    </Button>
                    <Button size="sm" variant="primary" onClick={() => commitAdd(col.id)}>
                      添加
                    </Button>
                  </div>
                </div>
              )}

              {onAddCard && col.canAdd !== false && addingCol !== col.id && (
                <button
                  type="button"
                  onClick={() => {
                    setAddingCol(col.id);
                    setDraftTitle('');
                  }}
                  className="flex h-8 items-center justify-center gap-1 rounded-xl border border-dashed border-line text-[12px] text-fg-muted transition-colors hover:border-brand/40 hover:bg-surface hover:text-brand"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>新建卡片</span>
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
