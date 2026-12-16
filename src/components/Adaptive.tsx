import { useId, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  LoaderCircle,
  Menu,
  MoreHorizontal,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  X,
} from 'lucide-react';
import { cn } from '../lib/cn';
import type { Tone } from '../lib/types';
import {
  useContainerSizeClass,
  useWindowSizeClass,
  type WindowBreakpoints,
  type WindowWidthClass,
} from '../lib/useWindowSizeClass';
import { useModalDialog } from '../lib/webPlatform';
import { Button, IconButton } from './Button';
import { Dialog, Drawer, type DialogSize } from './Overlay';

/* ─────────────────────────────────────────────────────────────────────────────
 * Shared Badge & Grouping Helpers
 * ───────────────────────────────────────────────────────────────────────────── */

const CORNER_BADGE_TONE: Record<Tone, string> = {
  brand: 'bg-brand text-brand-foreground',
  danger: 'bg-red-600 text-white dark:bg-red-500',
  warning: 'bg-amber-500 text-slate-950',
  success: 'bg-emerald-600 text-white dark:bg-emerald-500',
  info: 'bg-sky-600 text-white dark:bg-sky-500',
  neutral: 'bg-muted text-fg',
};

function sidebarBadgeToneClass(tone: Tone | undefined, active: boolean): string {
  switch (tone) {
    case 'danger':
      return 'bg-red-500/15 text-red-600 dark:bg-red-500/20 dark:text-red-300';
    case 'warning':
      return 'bg-amber-500/15 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300';
    case 'success':
      return 'bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300';
    case 'info':
      return 'bg-sky-500/15 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300';
    default:
      return active ? 'bg-brand text-brand-foreground' : 'bg-muted text-fg-muted';
  }
}

function formatNavBadge(badge: ReactNode, hideZero = false): ReactNode | null {
  if (badge === undefined || badge === null || badge === false || badge === '') return null;
  if (typeof badge === 'number') {
    if (hideZero && badge === 0) return null;
    return badge > 99 ? '99+' : String(badge);
  }
  return badge;
}

function badgeAriaSuffix(badge: ReactNode): string {
  const formatted = formatNavBadge(badge, true);
  if (typeof formatted === 'string' || typeof formatted === 'number') {
    return `（${formatted}）`;
  }
  return '';
}

function groupNavItems(
  items: AdaptiveNavItem[],
): Array<{ group?: string; items: AdaptiveNavItem[] }> {
  const segments: Array<{ group?: string; items: AdaptiveNavItem[] }> = [];
  const byGroup = new Map<string, { group?: string; items: AdaptiveNavItem[] }>();
  for (const item of items) {
    if (item.group) {
      let bucket = byGroup.get(item.group);
      if (!bucket) {
        bucket = { group: item.group, items: [] };
        byGroup.set(item.group, bucket);
        segments.push(bucket);
      }
      bucket.items.push(item);
    } else {
      const last = segments[segments.length - 1];
      if (last && !last.group) {
        last.items.push(item);
      } else {
        segments.push({ items: [item] });
      }
    }
  }
  return segments;
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 1. BottomNavigationBar (Material 3 mobile/embedded bottom navigation)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface AdaptiveNavItem {
  id: string;
  label: string;
  shortLabel?: string;
  icon: ReactNode;
  badge?: ReactNode;
  /** 角标语义色调（如 danger 用于风险/阻塞计数，默认 brand） */
  badgeTone?: Tone;
  /** 侧栏分组标题（同名分组在完整侧栏自动聚合展示标题，在导航轨自动插入细分隔线） */
  group?: string;
  disabled?: boolean;
  /** 动作型导航项：点击执行回调（如打开设置/密钥弹窗），不切换 activeId 并自动关闭抽屉 */
  onClick?: () => void;
  /** 是否显示在移动端底部导航栏（默认 true；超出上限时自动收入“更多”抽屉） */
  showInBottomBar?: boolean;
  /** 是否显示在 76px 导航轨（平板竖屏与桌面折叠态，默认 true） */
  showInRail?: boolean;
  testId?: string;
}

export interface BottomNavigationBarProps {
  items: AdaptiveNavItem[];
  activeId: string;
  onChange: (id: string) => void;
  /** 底部栏最多展示入口数（含“更多”溢出按钮，默认 5） */
  maxVisible?: number;
  /** 超出 maxVisible 时自动展示“更多”按钮并触发此回调（通常用于打开侧滑抽屉） */
  onOverflowClick?: () => void;
  overflowLabel?: string;
  className?: string;
}

export function BottomNavigationBar({
  items,
  activeId,
  onChange,
  maxVisible = 5,
  onOverflowClick,
  overflowLabel = '更多',
  className,
}: BottomNavigationBarProps) {
  const safeMax = Math.max(2, maxVisible);
  const eligibleItems = items.filter((item) => item.showInBottomBar !== false);
  const hasOverflow = Boolean(onOverflowClick) && eligibleItems.length > safeMax;
  const visibleItems = hasOverflow
    ? eligibleItems.slice(0, safeMax - 1)
    : eligibleItems.slice(0, safeMax);

  const visibleIds = new Set(visibleItems.map((i) => i.id));
  const overflowActive =
    hasOverflow &&
    items.some((item) => !item.onClick && item.id === activeId && !visibleIds.has(item.id));

  return (
    <nav
      aria-label="底部主导航"
      data-testid="bottom-nav-bar"
      className={cn(
        'flex shrink-0 items-center justify-around border-t border-line bg-surface/95 px-1.5 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] backdrop-blur-md',
        className,
      )}
    >
      {visibleItems.map((item) => {
        const active = !item.onClick && item.id === activeId;
        const badgeContent = formatNavBadge(item.badge, true);
        return (
          <button
            key={item.id}
            type="button"
            disabled={item.disabled}
            data-testid={item.testId}
            aria-label={`${item.label}${badgeAriaSuffix(item.badge)}`}
            aria-current={active ? 'page' : undefined}
            onClick={() => {
              if (item.onClick) item.onClick();
              else onChange(item.id);
            }}
            className={cn(
              'group relative flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
              item.disabled && 'cursor-not-allowed opacity-40',
            )}
          >
            <span
              className={cn(
                'relative inline-flex h-7 w-12 items-center justify-center rounded-full transition-colors duration-150',
                active
                  ? 'bg-brand-soft text-brand-text dark:bg-brand/25'
                  : 'text-fg-muted group-hover:bg-subtle group-hover:text-fg',
              )}
            >
              {item.icon}
              {badgeContent !== null && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[9.5px] font-bold leading-none tabular-nums',
                    CORNER_BADGE_TONE[item.badgeTone ?? 'brand'],
                  )}
                >
                  {badgeContent}
                </span>
              )}
            </span>
            <span
              className={cn(
                'max-w-full truncate px-1 text-[10.5px] leading-tight transition-colors',
                active ? 'font-semibold text-brand-text' : 'font-medium text-fg-muted',
              )}
            >
              {item.shortLabel ?? item.label}
            </span>
          </button>
        );
      })}

      {hasOverflow && onOverflowClick && (
        <button
          type="button"
          data-testid="bottom-nav-more"
          aria-label={overflowLabel}
          aria-haspopup="dialog"
          onClick={onOverflowClick}
          className="group relative flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35"
        >
          <span
            className={cn(
              'relative inline-flex h-7 w-12 items-center justify-center rounded-full transition-colors duration-150',
              overflowActive
                ? 'bg-brand-soft text-brand-text dark:bg-brand/25'
                : 'text-fg-muted group-hover:bg-subtle group-hover:text-fg',
            )}
          >
            <MoreHorizontal className="h-4 w-4" />
          </span>
          <span
            className={cn(
              'max-w-full truncate px-1 text-[10.5px] leading-tight transition-colors',
              overflowActive
                ? 'font-semibold text-brand-text'
                : 'font-medium text-fg-muted',
            )}
          >
            {overflowLabel}
          </span>
        </button>
      )}
    </nav>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 2. NavigationRail (Material 3 76px tablet/medium & collapsed desktop rail)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface NavigationRailProps {
  items: AdaptiveNavItem[];
  activeId: string;
  onChange: (id: string) => void;
  header?: ReactNode;
  fab?: ReactNode;
  footer?: ReactNode;
  className?: string;
}

export function NavigationRail({
  items,
  activeId,
  onChange,
  header,
  fab,
  footer,
  className,
}: NavigationRailProps) {
  const railItems = useMemo(
    () => items.filter((item) => item.showInRail !== false),
    [items],
  );
  const segments = useMemo(() => groupNavItems(railItems), [railItems]);

  return (
    <aside
      aria-label="导航轨"
      data-testid="navigation-rail"
      className={cn(
        'flex w-[76px] shrink-0 flex-col items-center border-r border-line bg-surface pb-2.5',
        className,
      )}
    >
      {header && (
        <div
          data-testid="navigation-rail-header"
          className="flex h-14 w-full shrink-0 items-center justify-center border-b border-line"
        >
          {header}
        </div>
      )}
      {fab && <div className="mt-3 mb-2.5 flex justify-center px-1.5">{fab}</div>}

      <nav className="flex w-full flex-1 flex-col items-center gap-1 overflow-y-auto px-1.5 tk-scrollbar">
        {segments.map((seg, segIdx) => (
          <div key={seg.group ?? `seg-${segIdx}`} className="flex w-full flex-col items-center gap-1">
            {segIdx > 0 && (
              <div className="my-1 h-px w-8 shrink-0 bg-line" aria-hidden="true" />
            )}
            {seg.items.map((item) => {
              const active = !item.onClick && item.id === activeId;
              const badgeContent = formatNavBadge(item.badge, true);
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={item.disabled}
                  title={item.label}
                  data-testid={item.testId}
                  aria-label={`${item.label}${badgeAriaSuffix(item.badge)}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => {
                    if (item.onClick) item.onClick();
                    else onChange(item.id);
                  }}
                  className={cn(
                    'group flex w-full flex-col items-center justify-center gap-1 rounded-xl py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
                    item.disabled && 'cursor-not-allowed opacity-40',
                  )}
                >
                  <span
                    className={cn(
                      'relative inline-flex h-7 w-12 items-center justify-center rounded-full transition-colors duration-150',
                      active
                        ? 'bg-brand-soft text-brand-text dark:bg-brand/25'
                        : 'text-fg-muted group-hover:bg-muted group-hover:text-fg',
                    )}
                  >
                    {item.icon}
                    {badgeContent !== null && (
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[9.5px] font-bold leading-none tabular-nums',
                          CORNER_BADGE_TONE[item.badgeTone ?? 'brand'],
                        )}
                      >
                        {badgeContent}
                      </span>
                    )}
                  </span>
                  <span
                    className={cn(
                      'max-w-full truncate px-0.5 text-[10.5px] leading-tight',
                      active ? 'font-semibold text-brand-text' : 'font-medium text-fg-muted',
                    )}
                  >
                    {item.shortLabel ?? item.label}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {footer && (
        <div
          data-testid="navigation-rail-footer"
          className="mt-2 flex w-full shrink-0 flex-col items-center border-t border-line px-1.5 pt-2"
        >
          {footer}
        </div>
      )}
    </aside>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 3. BottomSheet (Drag-to-dismiss bottom sheet with velocity & height presets)
 * ───────────────────────────────────────────────────────────────────────────── */

export type BottomSheetHeight = 'auto' | 'half' | 'full';

export interface BottomSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: ReactNode;
  description?: ReactNode;
  /** 标题栏右侧扩展操作（如筛选面板的“重置”按钮） */
  headerExtra?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  /** 高度预设：auto 内容自适应 / half 半屏 56dvh / full 近似全屏 88dvh */
  height?: BottomSheetHeight;
  /** 允许顶部把手/标题区下拉关闭与遮罩/Esc 关闭（默认 true） */
  dismissible?: boolean;
  bodyClassName?: string;
  className?: string;
  testId?: string;
}

const SHEET_HEIGHT_CLASS: Record<BottomSheetHeight, string> = {
  auto: 'max-h-[88dvh]',
  half: 'h-[56dvh] max-h-[88dvh]',
  full: 'h-[88dvh] max-h-[92dvh]',
};

const INTERACTIVE_DRAG_IGNORE = 'button, a, input, select, textarea, [role="button"]';

export function BottomSheet({
  open,
  onOpenChange,
  title,
  description,
  headerExtra,
  footer,
  children,
  height = 'auto',
  dismissible = true,
  bodyClassName,
  className,
  testId,
}: BottomSheetProps) {
  const titleId = useId();
  const descId = useId();
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragMetaRef = useRef<{
    startY: number;
    lastY: number;
    lastTime: number;
    velocity: number;
  } | null>(null);

  const { dialogRef, mounted, closedbyAttr } = useModalDialog({
    open,
    onClose: () => onOpenChange(false),
    closeOnBackdrop: dismissible,
    closeOnEsc: dismissible,
  });

  if (!mounted) return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dismissible) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const target = e.target as HTMLElement | null;
    if (target?.closest(INTERACTIVE_DRAG_IGNORE)) return;

    dragMetaRef.current = {
      startY: e.clientY,
      lastY: e.clientY,
      lastTime: performance.now(),
      velocity: 0,
    };
    setDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore synthetic pointer events without active pointerId
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const meta = dragMetaRef.current;
    if (!meta) return;
    const now = performance.now();
    const dt = Math.max(1, now - meta.lastTime);
    meta.velocity = (e.clientY - meta.lastY) / dt;
    meta.lastY = e.clientY;
    meta.lastTime = now;
    setDragY(Math.max(0, e.clientY - meta.startY));
  };

  const finishDrag = (e?: React.PointerEvent<HTMLDivElement>) => {
    const meta = dragMetaRef.current;
    if (!meta) return;
    const finalY = e ? Math.max(0, e.clientY - meta.startY) : Math.max(0, meta.lastY - meta.startY);
    const sheetHeight = dialogRef.current?.getBoundingClientRect().height ?? 320;
    const distanceThreshold = Math.max(88, Math.min(180, sheetHeight * 0.28));
    const shouldClose = finalY > distanceThreshold || (finalY > 40 && meta.velocity > 0.5);
    dragMetaRef.current = null;
    setDragging(false);
    setDragY(0);
    if (shouldClose) onOpenChange(false);
  };

  const hasHeader = Boolean(title || description || headerExtra);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: closedbyAttr } as Record<string, string>)}
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={description ? descId : undefined}
      aria-label={!title ? '底部面板' : undefined}
      data-testid={testId}
      data-dialog-variant="sheet"
      data-sheet-height={height}
      data-dragging={dragging ? 'true' : undefined}
      style={
        dragging
          ? { transform: `translateY(${dragY}px)`, transition: 'none' }
          : dragY > 0
            ? { transform: `translateY(${dragY}px)` }
            : undefined
      }
      className={cn(
        'tk-dialog w-full max-w-2xl overflow-hidden rounded-t-[22px] border-x border-t border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg',
        SHEET_HEIGHT_CLASS[height],
        className,
      )}
    >
      {/* Unified Drag Zone: Handle Bar + Header */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(e) => finishDrag(e)}
        onPointerCancel={() => finishDrag()}
        className={cn(
          'shrink-0 select-none',
          dismissible && 'cursor-grab touch-none active:cursor-grabbing',
        )}
      >
        {dismissible && (
          <div className="flex flex-col items-center pt-2.5 pb-1">
            <span aria-hidden="true" className="h-1 w-9 rounded-full bg-line-strong" />
          </div>
        )}

        {hasHeader && (
          <div
            className={cn(
              'flex items-start justify-between gap-3 border-b border-line px-4 pb-3',
              dismissible ? 'pt-1' : 'pt-4',
            )}
          >
            <div className="min-w-0">
              {title && (
                <h2 id={titleId} className="tk-heading-balance text-[15px] font-bold text-fg">
                  {title}
                </h2>
              )}
              {description && (
                <p id={descId} className="mt-0.5 text-xs text-fg-muted">
                  {description}
                </p>
              )}
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              {headerExtra}
              {dismissible && (
                <IconButton label="关闭" size="sm" onClick={() => onOpenChange(false)}>
                  <X size={16} />
                </IconButton>
              )}
            </div>
          </div>
        )}
      </div>

      <div
        className={cn(
          'min-h-0 flex-1 overflow-y-auto px-4 py-4 tk-scrollbar tk-scrollbar-stable',
          !footer && 'pb-[max(1rem,env(safe-area-inset-bottom))]',
          bodyClassName,
        )}
      >
        {children}
      </div>

      {footer && (
        <div className="flex shrink-0 items-center justify-end gap-2 border-t border-line px-4 pt-3 pb-[max(0.85rem,env(safe-area-inset-bottom))]">
          {footer}
        </div>
      )}
    </dialog>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 4. AdaptiveSheet (BottomSheet on compact, Dialog on medium/expanded)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface AdaptiveSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: ReactNode;
  description?: ReactNode;
  headerExtra?: ReactNode;
  size?: DialogSize;
  tone?: 'default' | 'warning' | 'danger';
  /** 呈现形态：auto 按视口切换 / sheet 强制底部抽屉 / dialog 强制居中弹窗 */
  presentation?: 'auto' | 'sheet' | 'dialog';
  /** BottomSheet 模式下的高度预设 */
  height?: BottomSheetHeight;
  /** 是否允许遮罩/Esc/下拉关闭（默认 true） */
  dismissible?: boolean;
  footer?: ReactNode;
  children: ReactNode;
  bodyClassName?: string;
  className?: string;
  testId?: string;
}

export function AdaptiveSheet({
  open,
  onOpenChange,
  title,
  description,
  headerExtra,
  size = 'md',
  tone = 'default',
  presentation = 'auto',
  height = 'auto',
  dismissible = true,
  footer,
  children,
  bodyClassName,
  className,
  testId,
}: AdaptiveSheetProps) {
  const { isCompact } = useWindowSizeClass();
  const useSheet = presentation === 'sheet' || (presentation === 'auto' && isCompact);

  if (useSheet) {
    return (
      <BottomSheet
        open={open}
        onOpenChange={onOpenChange}
        title={title}
        description={description}
        headerExtra={headerExtra}
        height={height}
        dismissible={dismissible}
        footer={footer}
        bodyClassName={bodyClassName}
        className={className}
        testId={testId}
      >
        {children}
      </BottomSheet>
    );
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      headerExtra={headerExtra}
      size={size}
      tone={tone}
      mobileSheet={false}
      closeOnBackdrop={dismissible}
      closeOnEsc={dismissible}
      footer={footer}
      bodyClassName={bodyClassName}
      className={className}
      testId={testId}
    >
      {children}
    </Dialog>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 5. AdaptiveNavigationShell (Material 3 NavigationSuiteScaffold equivalent)
 *    - compact (<600px):  Compact topbar + slide-out Drawer + BottomNavigationBar + optional FAB/topbar action
 *    - medium (600-839):  76px NavigationRail + optional expandable Drawer
 *    - expanded (>=840):  240px permanent sidebar (optionally collapsible to 76px rail) + 56px topbar
 * ───────────────────────────────────────────────────────────────────────────── */

export interface AdaptiveShellRenderContext {
  widthClass: WindowWidthClass;
  collapsed: boolean;
  closeDrawer: () => void;
}

export type AdaptiveShellSlot = ReactNode | ((ctx: AdaptiveShellRenderContext) => ReactNode);

export interface AdaptiveNavigationShellProps {
  brand: ReactNode;
  compactBrand?: ReactNode;
  items: AdaptiveNavItem[];
  activeId: string;
  onChange: (id: string) => void;
  createLabel?: string;
  onCreate?: () => void;
  /** 新建主按钮加载态 */
  createLoading?: boolean;
  /** 新建主按钮禁用态 */
  createDisabled?: boolean;
  /** 自定义创建区插槽（如模板下拉 Split Button），传值后替换默认新建按钮 */
  createSlot?: AdaptiveShellSlot;
  /** 移动端创建入口位置：fab 右下悬浮（默认）/ topbar 顶栏按钮 / none 隐藏 */
  compactCreatePlacement?: 'fab' | 'topbar' | 'none';
  /** 自定义容器尺寸断点（默认 medium: 600, expanded: 840；对齐 Tailwind lg 可设 expanded: 1024） */
  breakpoints?: WindowBreakpoints;
  /** 允许桌面端在 240px 侧栏与 76px 导航轨之间收起/展开 */
  collapsible?: boolean;
  /** 受控桌面侧栏收起态 */
  collapsed?: boolean;
  /** 非受控桌面侧栏初始收起态 */
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** 受控侧滑抽屉开关（compact / medium 模式） */
  drawerOpen?: boolean;
  onDrawerOpenChange?: (open: boolean) => void;
  /** 侧滑导航抽屉定位范围：container 贴合壳层容器内部滑出（默认，适配嵌入式分栏与全屏移动端）/ viewport 浏览器顶层视口 */
  drawerScope?: 'container' | 'viewport';
  topbarLeft?: ReactNode;
  topbarRight?: ReactNode;
  /** 侧栏额外内容（如分组树、文件夹列表），支持 render prop 获取 closeDrawer */
  sidebarExtra?: AdaptiveShellSlot;
  /** 完整侧栏与抽屉底部（如 SpaceSwitcher），支持 render prop 获取 closeDrawer */
  sidebarFooter?: AdaptiveShellSlot;
  /** 76px 导航轨底部插槽（如 SpaceSwitcher compact），用于 medium 与桌面收起态 */
  railFooter?: ReactNode;
  /** 强制指定布局模式（默认按容器 ResizeObserver 自动判断） */
  forceWidthClass?: WindowWidthClass;
  children: ReactNode;
  className?: string;
}

export function AdaptiveNavigationShell({
  brand,
  compactBrand,
  items,
  activeId,
  onChange,
  createLabel = '新建',
  onCreate,
  createLoading = false,
  createDisabled = false,
  createSlot,
  compactCreatePlacement = 'fab',
  breakpoints,
  collapsible = false,
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  drawerOpen: drawerOpenProp,
  onDrawerOpenChange,
  drawerScope = 'container',
  topbarLeft,
  topbarRight,
  sidebarExtra,
  sidebarFooter,
  railFooter,
  forceWidthClass,
  children,
  className,
}: AdaptiveNavigationShellProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const measured = useContainerSizeClass(containerRef, true, breakpoints);
  const widthClass = forceWidthClass ?? measured.widthClass;

  const [internalDrawerOpen, setInternalDrawerOpen] = useState(false);
  const isDrawerOpen = drawerOpenProp ?? internalDrawerOpen;
  const setDrawerOpen = (next: boolean) => {
    if (drawerOpenProp === undefined) setInternalDrawerOpen(next);
    onDrawerOpenChange?.(next);
  };

  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed);
  const isCollapsed = collapsedProp ?? internalCollapsed;
  const setCollapsed = (next: boolean) => {
    if (collapsedProp === undefined) setInternalCollapsed(next);
    onCollapsedChange?.(next);
  };

  const isDesktopCollapsed = widthClass === 'expanded' && isCollapsed;
  const slotCtx: AdaptiveShellRenderContext = {
    widthClass,
    collapsed: isDesktopCollapsed,
    closeDrawer: () => setDrawerOpen(false),
  };
  const resolveSlot = (slot?: AdaptiveShellSlot) =>
    typeof slot === 'function' ? slot(slotCtx) : slot;

  const handleSelect = (id: string) => {
    onChange(id);
    setDrawerOpen(false);
  };

  const handleSidebarItemClick = (item: AdaptiveNavItem) => {
    if (item.disabled) return;
    if (item.onClick) {
      item.onClick();
    } else {
      onChange(item.id);
    }
    setDrawerOpen(false);
  };

  const groupedItems = useMemo(() => groupNavItems(items), [items]);
  const createBusyOrDisabled = createLoading || createDisabled;

  const railFabNode = createSlot ? (
    resolveSlot(createSlot)
  ) : onCreate ? (
    <button
      type="button"
      title={createLabel}
      aria-label={createLabel}
      disabled={createBusyOrDisabled}
      onClick={onCreate}
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-brand-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 disabled:cursor-not-allowed disabled:opacity-50 tk-btn-primary"
    >
      {createLoading ? <LoaderCircle size={17} className="animate-spin" /> : <Plus size={18} />}
    </button>
  ) : undefined;

  const sidebarExtraNode = resolveSlot(sidebarExtra);
  const sidebarFooterNode = resolveSlot(sidebarFooter);

  const fullSidebarContent = (
    <div className="flex h-full flex-col">
      {(createSlot || onCreate) && (
        <div className="p-3">
          {createSlot ? (
            resolveSlot(createSlot)
          ) : (
            <Button
              variant="primary"
              size="sm"
              block
              loading={createLoading}
              disabled={createDisabled}
              leadingIcon={<Plus size={14} />}
              onClick={() => {
                setDrawerOpen(false);
                onCreate?.();
              }}
            >
              {createLabel}
            </Button>
          )}
        </div>
      )}
      <nav className="flex-1 overflow-y-auto px-2.5 pb-3 tk-scrollbar" aria-label="主导航">
        {groupedItems.map((seg, segIdx) => (
          <div key={seg.group ?? `seg-${segIdx}`} className={cn(segIdx > 0 && 'mt-3')}>
            {seg.group && (
              <div className="mb-1 px-2.5 text-[11px] font-semibold tracking-wide text-fg-dim">
                {seg.group}
              </div>
            )}
            <div className="space-y-0.5">
              {seg.items.map((item) => {
                const active = !item.onClick && item.id === activeId;
                const badgeContent = formatNavBadge(item.badge, false);
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={item.disabled}
                    data-testid={item.testId}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => handleSidebarItemClick(item)}
                    className={cn(
                      'flex h-9 w-full items-center justify-between gap-2 rounded-lg px-2.5 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
                      active
                        ? 'bg-muted font-medium text-brand-text'
                        : 'font-normal text-fg-secondary hover:bg-subtle hover:text-fg',
                      item.disabled && 'cursor-not-allowed opacity-45',
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span className="shrink-0 opacity-85">{item.icon}</span>
                      <span className="truncate">{item.label}</span>
                    </span>
                    {badgeContent !== null && (
                      <span
                        className={cn(
                          'shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium leading-none tabular-nums',
                          sidebarBadgeToneClass(item.badgeTone, active),
                        )}
                      >
                        {badgeContent}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        {sidebarExtraNode && (
          <div className="mt-3 border-t border-line pt-3">{sidebarExtraNode}</div>
        )}
      </nav>
      {sidebarFooterNode && (
        <div className="shrink-0 border-t border-line">{sidebarFooterNode}</div>
      )}
    </div>
  );

  const showCompactFab =
    widthClass === 'compact' && compactCreatePlacement === 'fab' && Boolean(onCreate);
  const showCompactTopbarCreate =
    widthClass === 'compact' &&
    compactCreatePlacement === 'topbar' &&
    Boolean(createSlot || onCreate);

  return (
    <div
      ref={containerRef}
      data-width-class={widthClass}
      data-sidebar-collapsed={isDesktopCollapsed ? 'true' : undefined}
      className={cn(
        'relative flex h-full min-h-[420px] w-full overflow-hidden bg-canvas text-fg',
        className,
      )}
    >
      {/* Expanded (>= expanded breakpoint): Permanent 240px Sidebar or Collapsed 76px Rail */}
      {widthClass === 'expanded' &&
        (isDesktopCollapsed ? (
          <NavigationRail
            items={items}
            activeId={activeId}
            onChange={handleSelect}
            header={
              <IconButton
                label="展开侧栏"
                size="sm"
                data-testid="adaptive-sidebar-expand"
                onClick={() => setCollapsed(false)}
              >
                <PanelLeftOpen size={16} />
              </IconButton>
            }
            fab={railFabNode}
            footer={railFooter}
          />
        ) : (
          <aside className="flex w-[240px] shrink-0 flex-col border-r border-line bg-surface">
            <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-line px-3.5">
              <div className="min-w-0 flex-1">{brand}</div>
              {collapsible && (
                <IconButton
                  label="收起侧栏"
                  size="sm"
                  data-testid="adaptive-sidebar-collapse"
                  onClick={() => setCollapsed(true)}
                >
                  <PanelLeftClose size={15} />
                </IconButton>
              )}
            </div>
            <div className="min-h-0 flex-1">{fullSidebarContent}</div>
          </aside>
        ))}

      {/* Medium (medium..expanded-1): Material 3 76px NavigationRail */}
      {widthClass === 'medium' && (
        <NavigationRail
          items={items}
          activeId={activeId}
          onChange={handleSelect}
          header={
            <IconButton label="展开导航抽屉" size="sm" onClick={() => setDrawerOpen(true)}>
              <Menu size={16} />
            </IconButton>
          }
          fab={railFabNode}
          footer={railFooter}
        />
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header
          className={cn(
            'flex shrink-0 items-center justify-between gap-2 border-b border-line bg-surface',
            widthClass === 'compact' ? 'h-[52px] px-3' : 'h-14 px-5',
          )}
        >
          <div className="flex min-w-0 items-center gap-2">
            {widthClass === 'compact' && (
              <IconButton label="打开导航菜单" size="sm" onClick={() => setDrawerOpen(true)}>
                <Menu size={16} />
              </IconButton>
            )}
            {widthClass === 'compact' && compactBrand}
            {topbarLeft}
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            {showCompactTopbarCreate &&
              (createSlot ? (
                resolveSlot(createSlot)
              ) : (
                <Button
                  variant="primary"
                  size="sm"
                  loading={createLoading}
                  disabled={createDisabled}
                  leadingIcon={<Plus size={14} />}
                  onClick={onCreate}
                >
                  {createLabel}
                </Button>
              ))}
            {topbarRight}
          </div>
        </header>

        <main
          className={cn(
            'relative min-h-0 flex-1 overflow-y-auto tk-scrollbar',
            showCompactFab && 'pb-20',
          )}
        >
          {children}
        </main>

        {/* Compact (< medium breakpoint): Material 3 Bottom Navigation Bar + Optional FAB */}
        {widthClass === 'compact' && (
          <>
            {showCompactFab && (
              <button
                type="button"
                title={createLabel}
                aria-label={createLabel}
                disabled={createBusyOrDisabled}
                onClick={onCreate}
                className="absolute right-4 bottom-[74px] z-20 inline-flex h-12 w-12 items-center justify-center rounded-2xl text-brand-foreground shadow-tk-md transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 disabled:cursor-not-allowed disabled:opacity-50 tk-btn-primary"
              >
                {createLoading ? (
                  <LoaderCircle size={19} className="animate-spin" />
                ) : (
                  <Plus size={20} />
                )}
              </button>
            )}
            <BottomNavigationBar
              items={items}
              activeId={activeId}
              onChange={handleSelect}
              onOverflowClick={() => setDrawerOpen(true)}
            />
          </>
        )}
      </div>

      {/* Slide-out Navigation Drawer for compact & medium */}
      {widthClass !== 'expanded' && (
        <Drawer
          open={isDrawerOpen}
          onClose={() => setDrawerOpen(false)}
          side="left"
          size="sm"
          contained={drawerScope === 'container'}
          title={brand}
          bodyClassName="p-0"
          testId="adaptive-nav-drawer"
        >
          {fullSidebarContent}
        </Drawer>
      )}
    </div>
  );
}
