import { useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Menu, Plus, X } from 'lucide-react';
import { cn } from '../lib/cn';
import { readPortalTheme } from '../lib/useFloating';
import { useEscapeStack } from '../lib/useEscapeStack';
import { useContainerSizeClass, useWindowSizeClass, type WindowWidthClass } from '../lib/useWindowSizeClass';
import { Button, IconButton } from './Button';
import { Dialog, Drawer, type DialogSize } from './Overlay';

/* ─────────────────────────────────────────────────────────────────────────────
 * 1. BottomNavigationBar (Material 3 mobile/embedded bottom navigation)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface AdaptiveNavItem {
  id: string;
  label: string;
  shortLabel?: string;
  icon: ReactNode;
  badge?: ReactNode;
  disabled?: boolean;
  /** 是否显示在移动端底部导航栏（默认前 4~5 项） */
  showInBottomBar?: boolean;
  testId?: string;
}

export interface BottomNavigationBarProps {
  items: AdaptiveNavItem[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
}

export function BottomNavigationBar({
  items,
  activeId,
  onChange,
  className,
}: BottomNavigationBarProps) {
  const visibleItems = items
    .filter((item) => item.showInBottomBar !== false)
    .slice(0, 5);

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
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            disabled={item.disabled}
            data-testid={item.testId}
            aria-current={active ? 'page' : undefined}
            onClick={() => onChange(item.id)}
            className={cn(
              'group relative flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1 transition-colors',
              item.disabled && 'cursor-not-allowed opacity-40',
            )}
          >
            <span
              className={cn(
                'relative inline-flex h-7 w-12 items-center justify-center rounded-full transition-all duration-200',
                active
                  ? 'bg-brand-soft text-brand dark:bg-brand/25 dark:text-indigo-200'
                  : 'text-fg-muted group-hover:bg-subtle group-hover:text-fg',
              )}
            >
              {item.icon}
              {item.badge !== undefined && item.badge !== null && item.badge !== 0 && (
                <span style={{ color: '#ffffff' }} className="absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-brand px-1 text-[9.5px] font-bold leading-none text-white">
                  {item.badge}
                </span>
              )}
            </span>
            <span
              className={cn(
                'max-w-full truncate px-1 text-[10.5px] leading-tight transition-colors',
                active ? 'font-semibold text-brand dark:text-indigo-200' : 'font-medium text-fg-muted',
              )}
            >
              {item.shortLabel ?? item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 2. NavigationRail (Material 3 76px tablet/medium vertical icon rail)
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
  return (
    <aside
      aria-label="平板导航轨"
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
      {fab && <div className="mt-3 mb-2.5">{fab}</div>}

      <nav className="flex w-full flex-1 flex-col items-center gap-1 overflow-y-auto px-1.5 tk-scrollbar">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              disabled={item.disabled}
              title={item.label}
              data-testid={item.testId}
              aria-current={active ? 'page' : undefined}
              onClick={() => onChange(item.id)}
              className={cn(
                'group flex w-full flex-col items-center justify-center gap-1 rounded-xl py-1.5 transition-colors',
                item.disabled && 'cursor-not-allowed opacity-40',
              )}
            >
              <span
                className={cn(
                  'relative inline-flex h-7 w-12 items-center justify-center rounded-full transition-all duration-200',
                  active
                    ? 'bg-brand-soft text-brand dark:bg-brand/25 dark:text-indigo-200'
                    : 'text-fg-muted group-hover:bg-muted group-hover:text-fg',
                )}
              >
                {item.icon}
                {item.badge !== undefined && item.badge !== null && item.badge !== 0 && (
                  <span style={{ color: '#ffffff' }} className="absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-brand px-1 text-[9.5px] font-bold leading-none text-white">
                    {item.badge}
                  </span>
                )}
              </span>
              <span
                className={cn(
                  'max-w-full truncate px-0.5 text-[10.5px] leading-tight',
                  active ? 'font-semibold text-brand dark:text-indigo-200' : 'font-medium text-fg-muted',
                )}
              >
                {item.shortLabel ?? item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {footer && <div className="mt-2 flex w-full flex-col items-center border-t border-line px-1.5 pt-2">{footer}</div>}
    </aside>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 3. BottomSheet (Android drag-to-dismiss bottom sheet with safe-area padding)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface BottomSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  /** 允许顶部把手下拉关闭（默认 true） */
  dismissible?: boolean;
  bodyClassName?: string;
  className?: string;
  testId?: string;
}

export function BottomSheet({
  open,
  onOpenChange,
  title,
  description,
  footer,
  children,
  dismissible = true,
  bodyClassName,
  className,
  testId,
}: BottomSheetProps) {
  const [dragY, setDragY] = useState(0);
  const startYRef = useRef<number | null>(null);

  useEscapeStack(open && dismissible, () => onOpenChange(false), 65);

  if (!open || typeof document === 'undefined') return null;

  const portalTheme = readPortalTheme(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dismissible) return;
    startYRef.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startYRef.current === null) return;
    const dy = Math.max(0, e.clientY - startYRef.current);
    setDragY(dy);
  };

  const handlePointerUp = () => {
    if (startYRef.current === null) return;
    const shouldClose = dragY > 88;
    startYRef.current = null;
    setDragY(0);
    if (shouldClose) onOpenChange(false);
  };

  return createPortal(
    <div
      data-theme={portalTheme.isDark ? 'dark' : 'light'}
      style={portalTheme.themeStyle}
      className={cn(
        portalTheme.isDark && 'dark',
        'fixed inset-0 z-[5200] flex items-end justify-center',
      )}
    >
      <div
        aria-hidden="true"
        onClick={() => dismissible && onOpenChange(false)}
        className="fixed inset-0 bg-slate-950/55 backdrop-blur-[2px] animate-tk-fade-in"
      />
      <div
        role="dialog"
        aria-modal="true"
        data-testid={testId}
        style={dragY > 0 ? { transform: `translateY(${dragY}px)` } : undefined}
        className={cn(
          'relative z-10 flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[22px] border-x border-t border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg',
          dragY === 0 && 'animate-tk-slide-up transition-transform duration-200',
          className,
        )}
      >
        {/* Drag Handle */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="flex shrink-0 cursor-grab touch-none flex-col items-center pt-2.5 pb-1 active:cursor-grabbing"
        >
          <span className="h-1 w-9 rounded-full bg-line-strong" />
        </div>

        {(title || description) && (
          <div className="flex shrink-0 items-start justify-between gap-3 border-b border-line px-4 pt-1 pb-3">
            <div className="min-w-0">
              {title && <h2 className="text-[15px] font-bold text-fg">{title}</h2>}
              {description && <p className="mt-0.5 text-xs text-fg-muted">{description}</p>}
            </div>
            {dismissible && (
              <IconButton label="关闭" size="sm" onClick={() => onOpenChange(false)}>
                <X size={16} />
              </IconButton>
            )}
          </div>
        )}

        <div className={cn('min-h-0 flex-1 overflow-y-auto px-4 py-4 tk-scrollbar', bodyClassName)}>
          {children}
        </div>

        {footer && (
          <div className="flex shrink-0 items-center justify-end gap-2 border-t border-line px-4 pt-3 pb-[max(0.85rem,env(safe-area-inset-bottom))]">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body,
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
  size?: DialogSize;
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
  size = 'md',
  footer,
  children,
  bodyClassName,
  className,
  testId,
}: AdaptiveSheetProps) {
  const { isCompact } = useWindowSizeClass();

  if (isCompact) {
    return (
      <BottomSheet
        open={open}
        onOpenChange={onOpenChange}
        title={title}
        description={description}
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
      size={size}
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
 *    - compact (<600px):  Compact topbar + slide-out Drawer + BottomNavigationBar + optional FAB
 *    - medium (600-839):  76px NavigationRail + optional expandable Drawer
 *    - expanded (>=840):  240px permanent sidebar + 56px topbar
 * ───────────────────────────────────────────────────────────────────────────── */

export interface AdaptiveNavigationShellProps {
  brand: ReactNode;
  compactBrand?: ReactNode;
  items: AdaptiveNavItem[];
  activeId: string;
  onChange: (id: string) => void;
  createLabel?: string;
  onCreate?: () => void;
  topbarLeft?: ReactNode;
  topbarRight?: ReactNode;
  /** 侧栏额外内容（如分组树、文件夹列表） */
  sidebarExtra?: ReactNode;
  /** 侧栏底部（如 SpaceSwitcher） */
  sidebarFooter?: ReactNode;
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
  topbarLeft,
  topbarRight,
  sidebarExtra,
  sidebarFooter,
  forceWidthClass,
  children,
  className,
}: AdaptiveNavigationShellProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const measured = useContainerSizeClass(containerRef);
  const widthClass = forceWidthClass ?? measured.widthClass;
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleSelect = (id: string) => {
    onChange(id);
    setDrawerOpen(false);
  };

  const fullSidebarContent = (
    <div className="flex h-full flex-col">
      {onCreate && (
        <div className="p-3">
          <Button
            variant="primary"
            size="sm"
            block
            leadingIcon={<Plus size={14} />}
            onClick={() => {
              setDrawerOpen(false);
              onCreate();
            }}
          >
            {createLabel}
          </Button>
        </div>
      )}
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-2.5 pb-3 tk-scrollbar" aria-label="主导航">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              disabled={item.disabled}
              data-testid={item.testId}
              aria-current={active ? 'page' : undefined}
              onClick={() => handleSelect(item.id)}
              className={cn(
                'flex h-9 w-full items-center justify-between gap-2 rounded-lg px-2.5 text-[13px] font-medium transition',
                active
                  ? 'bg-brand-soft/80 font-semibold text-brand-hover dark:bg-brand/20 dark:text-indigo-200'
                  : 'text-fg-secondary hover:bg-muted hover:text-fg',
                item.disabled && 'cursor-not-allowed opacity-45',
              )}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span className="shrink-0 opacity-85">{item.icon}</span>
                <span className="truncate">{item.label}</span>
              </span>
              {item.badge !== undefined && (
                <span
                  className={cn(
                    'shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium leading-none tabular-nums',
                    active ? 'bg-brand text-brand-foreground' : 'bg-muted text-fg-muted',
                  )}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
        {sidebarExtra && <div className="mt-3 border-t border-line pt-3">{sidebarExtra}</div>}
      </nav>
      {sidebarFooter && <div className="shrink-0 border-t border-line">{sidebarFooter}</div>}
    </div>
  );

  return (
    <div
      ref={containerRef}
      data-width-class={widthClass}
      className={cn(
        'relative flex h-full min-h-[420px] w-full overflow-hidden bg-canvas text-fg',
        className,
      )}
    >
      {/* Expanded (>= 840px): Full 240px Permanent Sidebar */}
      {widthClass === 'expanded' && (
        <aside className="flex w-[240px] shrink-0 flex-col border-r border-line bg-surface">
          <div className="flex h-14 shrink-0 items-center gap-2 border-b border-line px-3.5">
            {brand}
          </div>
          <div className="min-h-0 flex-1">{fullSidebarContent}</div>
        </aside>
      )}

      {/* Medium (600-839px): Material 3 76px NavigationRail */}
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
          fab={
            onCreate ? (
              <button
                type="button"
                title={createLabel}
                aria-label={createLabel}
                onClick={onCreate}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-brand-foreground shadow-tk-sm transition-colors tk-btn-primary"
              >
                <Plus size={18} />
              </button>
            ) : undefined
          }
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
          <div className="flex shrink-0 items-center gap-1.5">{topbarRight}</div>
        </header>

        <main className="relative min-h-0 flex-1 overflow-y-auto tk-scrollbar">{children}</main>

        {/* Compact (< 600px): Material 3 Bottom Navigation Bar + Optional FAB */}
        {widthClass === 'compact' && (
          <>
            {onCreate && (
              <button
                type="button"
                title={createLabel}
                aria-label={createLabel}
                onClick={onCreate}
                className="absolute right-4 bottom-[74px] z-20 inline-flex h-12 w-12 items-center justify-center rounded-2xl text-brand-foreground shadow-tk-md transition-transform active:scale-95 tk-btn-primary"
              >
                <Plus size={20} />
              </button>
            )}
            <BottomNavigationBar items={items} activeId={activeId} onChange={handleSelect} />
          </>
        )}
      </div>

      {/* Slide-out Navigation Drawer for compact & medium */}
      {widthClass !== 'expanded' && (
        <Drawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          side="left"
          size="sm"
          title={brand}
        >
          <div className="-mx-5 -my-5 h-[calc(100%+40px)]">{fullSidebarContent}</div>
        </Drawer>
      )}
    </div>
  );
}
