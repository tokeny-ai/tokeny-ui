import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, Check, ChevronRight, Search, X } from 'lucide-react';
import { cn } from '../lib/cn';
import type { Size, Tone } from '../lib/types';
import { readPortalTheme, useFloating, type FloatingPlacement } from '../lib/useFloating';
import { useWindowSizeClass } from '../lib/useWindowSizeClass';
import { Button, IconButton } from './Button';

/* ---------- Dialog (Portal, never clips nested Select/Calendar popovers) ---------- */
export type DialogSize = Size | 'xl' | '2xl';

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: ReactNode;
  description?: ReactNode;
  headerExtra?: ReactNode;
  hideHeader?: boolean;
  size?: DialogSize;
  tone?: 'default' | 'warning' | 'danger';
  closeOnBackdrop?: boolean;
  closeOnEsc?: boolean;
  /** 移动端/窄嵌入屏 (<600px) 自动变为 Android BottomSheet 底部滑出形态（默认 true） */
  mobileSheet?: boolean;
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  testId?: string;
}

const DIALOG_WIDTH: Record<DialogSize, string> = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
  '2xl': 'max-w-[1060px]',
};

export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  headerExtra,
  hideHeader = false,
  size = 'md',
  tone = 'default',
  closeOnBackdrop = true,
  closeOnEsc = true,
  mobileSheet = true,
  footer,
  children,
  className,
  bodyClassName,
  testId,
}: DialogProps) {
  const titleId = useId();
  const { isCompact } = useWindowSizeClass();
  const asSheet = mobileSheet && isCompact;

  useEffect(() => {
    if (!open || !closeOnEsc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [closeOnEsc, open, onOpenChange]);

  if (!open) return null;

  const portalTheme = typeof document !== 'undefined' ? readPortalTheme(null) : { isDark: false, themeStyle: {} };

  const node = (
    <div
      data-theme={portalTheme.isDark ? 'dark' : 'light'}
      style={portalTheme.themeStyle}
      className={cn(
        portalTheme.isDark && 'dark',
        'fixed inset-0 z-[5000] flex',
        asSheet ? 'items-end justify-center p-0' : 'items-center justify-center p-4',
      )}
    >
      <div
        aria-hidden="true"
        onClick={() => closeOnBackdrop && onOpenChange(false)}
        className="fixed inset-0 bg-slate-950/55 backdrop-blur-[3px] animate-tk-fade-in"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={!hideHeader && title ? titleId : undefined}
        data-testid={testId}
        data-presentation={asSheet ? 'sheet' : 'dialog'}
        className={cn(
          'relative z-10 flex w-full flex-col overflow-hidden border border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg',
          asSheet
            ? 'max-h-[88dvh] rounded-t-[22px] rounded-b-none border-b-0 animate-tk-slide-up'
            : cn('rounded-2xl animate-tk-dialog-in', DIALOG_WIDTH[size]),
          className,
        )}
      >
        {asSheet && (
          <div className="flex shrink-0 justify-center pt-2.5 pb-1">
            <span className="h-1 w-9 rounded-full bg-line-strong" />
          </div>
        )}
        {!hideHeader && (
          <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
            <div className="flex min-w-0 items-start gap-3">
              {tone !== 'default' && (
                <span
                  className={cn(
                    'mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl',
                    tone === 'danger'
                      ? 'bg-red-500/15 text-red-600 dark:text-red-400'
                      : 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
                  )}
                >
                  <AlertTriangle size={16} />
                </span>
              )}
              <div className="min-w-0">
                <h2 id={titleId} className="text-base font-bold text-fg">
                  {title}
                </h2>
                {description && <p className="mt-1 text-xs text-fg-muted">{description}</p>}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {headerExtra}
              <IconButton label="关闭对话框" size="sm" onClick={() => onOpenChange(false)}>
                <X size={16} />
              </IconButton>
            </div>
          </div>
        )}
        <div className={cn('max-h-[78vh] overflow-y-auto px-5 py-5 tk-scrollbar', bodyClassName)}>
          {children}
        </div>
        {footer && (
          <div
            className={cn(
              'flex flex-wrap items-center justify-end gap-2 border-t border-line px-5 py-3.5',
              asSheet && 'pb-[max(0.85rem,env(safe-area-inset-bottom))]',
            )}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(node, document.body) : node;
}

/* ---------- ConfirmDialog & PromptDialog ---------- */
export interface ConfirmDialogProps {
  open?: boolean;
  title: ReactNode;
  message: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  onConfirm: () => Promise<void> | void;
  onClose: () => void;
  testId?: string;
}

export function ConfirmDialog({
  open = true,
  title,
  message,
  confirmLabel = '确认',
  cancelLabel = '取消',
  danger = false,
  onConfirm,
  onClose,
  testId,
}: ConfirmDialogProps) {
  const [busy, setBusy] = useState(false);

  const handleConfirm = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await onConfirm();
      onClose();
    } catch {
      // keep dialog open so caller can report error and user can retry
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => !next && !busy && onClose()}
      title={title}
      size="sm"
      tone={danger ? 'danger' : 'default'}
      testId={testId}
      footer={
        <>
          <Button variant="secondary" size="sm" disabled={busy} onClick={onClose}>
            {cancelLabel}
          </Button>
          <Button
            variant={danger ? 'danger' : 'primary'}
            size="sm"
            loading={busy}
            onClick={handleConfirm}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="text-[13px] leading-relaxed text-fg-secondary">{message}</div>
    </Dialog>
  );
}

export interface PromptDialogProps {
  open?: boolean;
  title: ReactNode;
  label: string;
  initialValue?: string;
  placeholder?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  maxLength?: number;
  onSubmit: (value: string) => Promise<void> | void;
  onClose: () => void;
  testId?: string;
}

export function PromptDialog({
  open = true,
  title,
  label,
  initialValue = '',
  placeholder,
  confirmLabel = '确认',
  cancelLabel = '取消',
  maxLength = 60,
  onSubmit,
  onClose,
  testId,
}: PromptDialogProps) {
  const [value, setValue] = useState(initialValue);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setValue(initialValue);
      window.setTimeout(() => {
        inputRef.current?.focus();
        inputRef.current?.select();
      }, 20);
    }
  }, [initialValue, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || busy) return;
    setBusy(true);
    try {
      await onSubmit(trimmed);
      onClose();
    } catch {
      // keep dialog open so caller can report error and user can retry
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => !next && !busy && onClose()}
      title={title}
      size="sm"
      testId={testId}
      footer={
        <>
          <Button variant="secondary" size="sm" disabled={busy} onClick={onClose}>
            {cancelLabel}
          </Button>
          <Button
            variant="primary"
            size="sm"
            loading={busy}
            disabled={!value.trim()}
            onClick={(e) => void handleSubmit(e)}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-2">
        <label className="block text-xs font-semibold text-fg-secondary">{label}</label>
        <input
          ref={inputRef}
          type="text"
          value={value}
          maxLength={maxLength}
          placeholder={placeholder}
          onChange={(e) => setValue(e.target.value)}
          className="h-9 w-full rounded-lg border border-line-strong bg-surface px-3 text-[13px] text-fg shadow-tk-inset transition-all placeholder:text-fg-dim focus:border-brand focus:outline-none focus:ring-[3px] focus:ring-brand/15"
        />
      </form>
    </Dialog>
  );
}

/* ---------- Drawer ---------- */
export interface DrawerProps {
  open: boolean;
  onClose?: () => void;
  onOpenChange?: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  extra?: ReactNode;
  side?: 'left' | 'right' | 'top' | 'bottom';
  size?: Size;
  maskClosable?: boolean;
  footer?: ReactNode;
  testId?: string;
  children: ReactNode;
}

const DRAWER_WIDTH: Record<Size, string> = {
  sm: 'max-w-[min(20rem,calc(100vw-24px))]',
  md: 'max-w-[min(28rem,calc(100vw-24px))]',
  lg: 'max-w-[min(36rem,calc(100vw-24px))]',
};

export function Drawer({
  open,
  onClose,
  onOpenChange,
  title,
  description,
  extra,
  side = 'right',
  size = 'md',
  maskClosable = true,
  footer,
  testId,
  children,
}: DrawerProps) {
  const close = () => {
    onClose?.();
    onOpenChange?.(false);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose, onOpenChange]);

  if (!open) return null;

  const portalTheme = typeof document !== 'undefined' ? readPortalTheme(null) : { isDark: false, themeStyle: {} };
  const isVertical = side === 'top' || side === 'bottom';
  const verticalHeight = size === 'sm' ? 'max-h-[36vh]' : size === 'lg' ? 'max-h-[76vh]' : 'max-h-[54vh]';

  const node = (
    <div
      data-theme={portalTheme.isDark ? 'dark' : 'light'}
      style={portalTheme.themeStyle}
      className={cn(
        portalTheme.isDark && 'dark',
        'fixed inset-0 z-[5000] flex',
        isVertical && 'flex-col',
      )}
    >
      <div
        aria-hidden="true"
        onClick={() => maskClosable && close()}
        className="fixed inset-0 bg-slate-950/55 backdrop-blur-[3px] animate-tk-fade-in"
      />
      <aside
        role="dialog"
        aria-modal="true"
        data-testid={testId}
        className={cn(
          'relative z-10 flex flex-col border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg',
          isVertical ? cn('w-full', verticalHeight) : cn('h-full w-full', DRAWER_WIDTH[size]),
          side === 'right' && 'ml-auto border-l animate-tk-slide-right',
          side === 'left' && 'mr-auto border-r animate-tk-slide-left',
          side === 'top' && 'mb-auto border-b animate-tk-slide-down',
          side === 'bottom' && 'mt-auto border-t animate-tk-slide-up',
        )}
      >
        <header className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
          <div className="min-w-0">
            <h2 className="text-base font-bold text-fg">{title}</h2>
            {description && <p className="mt-0.5 text-xs text-fg-muted">{description}</p>}
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            {extra}
            <IconButton label="关闭抽屉" size="sm" onClick={close}>
              <X size={16} />
            </IconButton>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto px-5 py-5 tk-scrollbar">{children}</div>
        {footer && (
          <footer className="flex items-center justify-end gap-2 border-t border-line px-5 py-3.5">
            {footer}
          </footer>
        )}
      </aside>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(node, document.body) : node;
}


const MENU_PLACEMENT_ANIM: Record<FloatingPlacement, string> = {
  bottom: 'origin-top animate-tk-menu-in',
  top: 'origin-bottom animate-tk-menu-in-up',
  left: 'origin-right animate-tk-menu-in-left',
  right: 'origin-left animate-tk-menu-in-right',
};

const TOOLTIP_PLACEMENT_ANIM: Record<FloatingPlacement, string> = {
  bottom: 'origin-top animate-tk-tooltip-in',
  top: 'origin-bottom animate-tk-tooltip-in-up',
  left: 'origin-right animate-tk-tooltip-in-left',
  right: 'origin-left animate-tk-tooltip-in-right',
};

const POPOVER_ARROW_POS: Record<FloatingPlacement, string> = {
  bottom: '-top-[5px] left-1/2 -translate-x-1/2 border-l border-t',
  top: '-bottom-[5px] left-1/2 -translate-x-1/2 border-b border-r',
  right: '-left-[5px] top-1/2 -translate-y-1/2 border-b border-l',
  left: '-right-[5px] top-1/2 -translate-y-1/2 border-r border-t',
};

/* ---------- Popover (Portal · 上下左右四向定位) ---------- */
export function Popover({
  trigger,
  title,
  content,
  placement = 'bottom',
  align = 'center',
  showArrow = true,
  className,
}: {
  trigger: ReactNode;
  title?: ReactNode;
  content: ReactNode;
  placement?: FloatingPlacement;
  align?: 'start' | 'center' | 'end';
  showArrow?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const floatingRef = useRef<HTMLDivElement | null>(null);
  const pos = useFloating({
    open,
    triggerRef,
    floatingRef,
    onClose: () => setOpen(false),
    placement,
    align,
    offset: showArrow ? 10 : 6,
    minWidth: 240,
    estimatedHeight: 160,
  });

  const portalTheme = open ? readPortalTheme(triggerRef.current) : { isDark: false, themeStyle: {} };

  return (
    <>
      <span ref={triggerRef} className="inline-flex" onClick={() => setOpen((o) => !o)}>
        {trigger}
      </span>
      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={floatingRef}
            data-theme={portalTheme.isDark ? 'dark' : 'light'}
            data-placement={pos.placement}
            style={{
              ...portalTheme.themeStyle,
              position: 'fixed',
              top: pos.top,
              left: pos.left,
              visibility: pos.ready ? 'visible' : 'hidden',
            }}
            className={cn(
              portalTheme.isDark && 'dark',
              'z-[9999] w-72 rounded-xl border border-line bg-elevated p-3.5 text-fg shadow-tk-md dark:shadow-tk-dark-md',
              MENU_PLACEMENT_ANIM[pos.placement],
              className,
            )}
          >
            {showArrow && (
              <span
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute h-2.5 w-2.5 rotate-45 border-line bg-elevated',
                  POPOVER_ARROW_POS[pos.placement],
                )}
              />
            )}
            {title && <div className="mb-1.5 text-[13px] font-bold text-fg">{title}</div>}
            <div className="text-xs leading-relaxed text-fg-secondary">{content}</div>
          </div>,
          document.body,
        )}
    </>
  );
}

/* ---------- DropdownMenu (Portal) ---------- */
export interface DropdownMenuItem {
  id: string;
  label: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  shortcut?: string;
  checked?: boolean;
  dividerBefore?: boolean;
  danger?: boolean;
  disabled?: boolean;
  testId?: string;
  onSelect?: () => void;
}

export function DropdownMenu({
  trigger,
  items,
  align = 'end',
}: {
  trigger: ReactNode;
  items: DropdownMenuItem[];
  align?: 'start' | 'end';
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const floatingRef = useRef<HTMLDivElement | null>(null);
  const pos = useFloating({
    open,
    triggerRef,
    floatingRef,
    onClose: () => setOpen(false),
    align,
    minWidth: 210,
    estimatedHeight: 200,
  });

  const portalTheme = open ? readPortalTheme(triggerRef.current) : { isDark: false, themeStyle: {} };

  return (
    <>
      <span ref={triggerRef} className="inline-flex" onClick={() => setOpen((o) => !o)}>
        {trigger}
      </span>
      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={floatingRef}
            role="menu"
            data-theme={portalTheme.isDark ? 'dark' : 'light'}
            style={{
              ...portalTheme.themeStyle,
              position: 'fixed',
              top: pos.top,
              left: pos.left,
              visibility: pos.ready ? 'visible' : 'hidden',
            }}
            className={cn(
              portalTheme.isDark && 'dark',
              'z-[9999] min-w-[210px] rounded-xl border border-line bg-elevated p-1.5 text-fg shadow-tk-md dark:shadow-tk-dark-md tk-menu-stagger',
              pos.placement === 'top' ? 'origin-bottom animate-tk-menu-in-up' : 'origin-top animate-tk-menu-in',
            )}
          >
            {items.map((item) => (
              <div key={item.id}>
                {item.dividerBefore && <div className="my-1 border-t border-line" />}
                      <button
                        type="button"
                        role="menuitem"
                        data-testid={item.testId}
                        disabled={item.disabled}
                  onClick={() => {
                    if (item.disabled) return;
                    item.onSelect?.();
                    setOpen(false);
                  }}
                  className={cn(
                    'group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition-all duration-150 active:scale-[0.985]',
                    item.danger
                      ? 'text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/15'
                      : 'text-fg-secondary hover:bg-muted hover:text-fg',
                    item.disabled && 'cursor-not-allowed opacity-45',
                  )}
                >
                  {item.checked !== undefined ? (
                    <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center text-brand">
                      {item.checked && <Check size={13} strokeWidth={2.5} className="animate-tk-check-pop" />}
                    </span>
                  ) : (
                    item.icon && (
                      <span className="inline-flex shrink-0 opacity-80 transition-transform duration-150 group-hover:scale-105">
                        {item.icon}
                      </span>
                    )
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium leading-tight">{item.label}</span>
                    {item.description && (
                      <span className="mt-0.5 block text-[11px] text-fg-muted">{item.description}</span>
                    )}
                  </span>
                  {item.shortcut && (
                    <kbd className="rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-fg-muted">
                      {item.shortcut}
                    </kbd>
                  )}
                </button>
              </div>
            ))}
          </div>,
          document.body,
        )}
    </>
  );
}

/* ---------- Tooltip (Portal, 四向定位 + 可选快捷键胶囊) ---------- */
export function Tooltip({
  label,
  shortcut,
  placement = 'top',
  children,
}: {
  label: ReactNode;
  shortcut?: string;
  placement?: FloatingPlacement;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const floatingRef = useRef<HTMLDivElement | null>(null);
  const pos = useFloating({
    open,
    triggerRef,
    floatingRef,
    placement,
    align: 'center',
    offset: 8,
    estimatedHeight: 32,
  });

  return (
    <>
      <span
        ref={triggerRef}
        className="inline-flex"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
      >
        {children}
      </span>
      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={floatingRef}
            role="tooltip"
            style={{
              position: 'fixed',
              top: pos.top,
              left: pos.left,
              visibility: pos.ready ? 'visible' : 'hidden',
            }}
            className={cn(
              'pointer-events-none z-[9999] inline-flex max-w-xs items-center gap-2 rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-medium text-white shadow-tk-sm dark:bg-slate-100 dark:text-slate-900',
              TOOLTIP_PLACEMENT_ANIM[pos.placement],
            )}
          >
            <span>{label}</span>
            {shortcut && (
              <kbd className="rounded bg-white/15 px-1 py-0.5 font-mono text-[10px] text-white/90 dark:bg-slate-900/15 dark:text-slate-900">
                {shortcut}
              </kbd>
            )}
          </div>,
          document.body,
        )}
    </>
  );
}

/* ---------- Popconfirm (Portal) ---------- */
export interface PopconfirmProps {
  title: ReactNode;
  description?: ReactNode;
  confirmText?: string;
  cancelText?: string;
  tone?: 'danger' | 'warning' | 'brand';
  onConfirm?: () => void;
  onCancel?: () => void;
  placement?: FloatingPlacement;
  align?: 'start' | 'end' | 'center';
  children: ReactNode;
}

export function Popconfirm({
  title,
  description,
  confirmText = '确认',
  cancelText = '取消',
  tone = 'danger',
  onConfirm,
  onCancel,
  placement = 'bottom',
  align = 'end',
  children,
}: PopconfirmProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const floatingRef = useRef<HTMLDivElement | null>(null);
  const pos = useFloating({
    open,
    triggerRef,
    floatingRef,
    onClose: () => setOpen(false),
    placement,
    align,
    minWidth: 260,
    estimatedHeight: 130,
  });

  const portalTheme = open ? readPortalTheme(triggerRef.current) : { isDark: false, themeStyle: {} };

  return (
    <>
      <span ref={triggerRef} className="inline-flex" onClick={() => setOpen((o) => !o)}>
        {children}
      </span>
      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={floatingRef}
            role="alertdialog"
            data-theme={portalTheme.isDark ? 'dark' : 'light'}
            style={{
              ...portalTheme.themeStyle,
              position: 'fixed',
              top: pos.top,
              left: pos.left,
              visibility: pos.ready ? 'visible' : 'hidden',
            }}
            className={cn(
              portalTheme.isDark && 'dark',
              'z-[9999] w-[280px] rounded-xl border border-line bg-elevated p-3.5 text-fg shadow-tk-md dark:shadow-tk-dark-md',
              MENU_PLACEMENT_ANIM[pos.placement],
            )}
          >
            <div className="flex items-start gap-2.5">
              <span
                className={cn(
                  'mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg',
                  tone === 'danger'
                    ? 'bg-red-500/15 text-red-600 dark:text-red-400'
                    : tone === 'warning'
                      ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                      : 'bg-brand-soft text-brand',
                )}
              >
                <AlertTriangle size={13} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-semibold text-fg">{title}</div>
                {description && <p className="mt-1 text-xs leading-relaxed text-fg-muted">{description}</p>}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-end gap-2">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  onCancel?.();
                  setOpen(false);
                }}
              >
                {cancelText}
              </Button>
              <Button
                size="sm"
                variant={tone === 'danger' ? 'danger' : 'primary'}
                onClick={() => {
                  onConfirm?.();
                  setOpen(false);
                }}
              >
                {confirmText}
              </Button>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

/* ---------- Toast ---------- */
export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  tone?: Tone;
  duration?: number;
  action?: { label: string; onClick: () => void };
}

interface ToastContextValue {
  push: (item: Omit<ToastItem, 'id'>) => void;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}

const TOAST_DOT: Record<Tone, string> = {
  neutral: 'bg-slate-400',
  brand: 'bg-brand',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-red-500',
  info: 'bg-sky-500',
};

export interface ToastViewportProps {
  items: ToastItem[];
  onDismiss: (id: string) => void;
  className?: string;
}

/** 受控 Toast 队列渲染器（适用于外部 Zustand/Redux 状态管理的宿主应用） */
export function ToastViewport({ items, onDismiss, className }: ToastViewportProps) {
  if (typeof document === 'undefined' || items.length === 0) return null;
  const portalTheme = readPortalTheme(null);

  return createPortal(
    <div
      aria-live="polite"
      className={cn(
        'pointer-events-none fixed right-4 top-14 z-[9999] flex w-80 max-w-[calc(100vw-32px)] flex-col gap-2',
        className,
      )}
    >
      {items.map((item) => (
        <div
          key={item.id}
          data-theme={portalTheme.isDark ? 'dark' : 'light'}
          style={portalTheme.themeStyle}
          className={cn(
            portalTheme.isDark && 'dark',
            'pointer-events-auto flex items-start gap-2.5 rounded-xl border border-line bg-elevated p-3 text-fg shadow-tk-md dark:shadow-tk-dark-md animate-tk-toast-in',
          )}
        >
          <span className={cn('mt-1.5 h-2 w-2 shrink-0 rounded-full', TOAST_DOT[item.tone ?? 'brand'])} />
          <div className="min-w-0 flex-1">
            <div className="text-[13px] font-semibold text-fg">{item.title}</div>
            {item.description && (
              <div className="mt-0.5 text-xs text-fg-muted">{item.description}</div>
            )}
            {item.action && (
              <button
                type="button"
                onClick={() => {
                  item.action?.onClick();
                  onDismiss(item.id);
                }}
                className="mt-1.5 inline-flex items-center rounded-md bg-brand px-2 py-0.5 text-[11px] font-semibold text-brand-foreground transition hover:bg-brand-hover"
              >
                {item.action.label}
              </button>
            )}
          </div>
          <IconButton label="关闭通知" size="sm" onClick={() => onDismiss(item.id)}>
            <X size={13} />
          </IconButton>
        </div>
      ))}
    </div>,
    document.body,
  );
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const push = useCallback(
    (item: Omit<ToastItem, 'id'>) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setItems((prev) => [...prev, { ...item, id }]);
      const duration = item.duration ?? 3800;
      if (duration > 0) window.setTimeout(() => dismiss(id), duration);
    },
    [dismiss],
  );

  return (
    <ToastContext.Provider value={{ push, dismiss }}>
      {children}
      <ToastViewport items={items} onDismiss={dismiss} className="top-4" />
    </ToastContext.Provider>
  );
}

/* ---------- CommandPalette ---------- */
export interface CommandItem {
  id: string;
  label: string;
  description?: string;
  group?: string;
  shortcut?: string;
  icon?: ReactNode;
  onSelect?: () => void;
}

export function CommandPalette({
  open,
  onClose,
  items,
  placeholder = '搜索组件、命令或页面...',
}: {
  open: boolean;
  onClose: () => void;
  items: CommandItem[];
  placeholder?: string;
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    requestAnimationFrame(() => inputRef.current?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  const q = query.trim().toLowerCase();
  const filtered = q
    ? items.filter((item) => `${item.label} ${item.description ?? ''} ${item.group ?? ''}`.toLowerCase().includes(q))
    : items;

  const portalTheme = readPortalTheme(null);

  return createPortal(
    <div
      data-theme={portalTheme.isDark ? 'dark' : 'light'}
      style={portalTheme.themeStyle}
      className={cn(
        portalTheme.isDark && 'dark',
        'fixed inset-0 z-[6000] flex items-start justify-center px-4 pt-[12vh]',
      )}
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px] animate-tk-fade-in"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="命令面板"
        className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg animate-tk-dialog-in"
      >
        <div className="flex h-12 items-center gap-2.5 border-b border-line px-4">
          <Search size={16} className="shrink-0 text-fg-dim" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={placeholder}
            className="h-full w-full bg-transparent text-sm text-fg outline-none placeholder:text-fg-dim"
          />
          <kbd className="rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-fg-muted">
            ESC
          </kbd>
        </div>
        <div className="max-h-[360px] overflow-y-auto p-2 tk-scrollbar">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-xs text-fg-muted">没有找到匹配项</div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  item.onSelect?.();
                  onClose();
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-muted"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-subtle text-fg-muted">
                  {item.icon ?? <ChevronRight size={14} />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-semibold text-fg">{item.label}</span>
                  {item.description && (
                    <span className="block truncate text-[11px] text-fg-muted">{item.description}</span>
                  )}
                </span>
                {item.group && (
                  <span className="rounded-md bg-subtle px-2 py-0.5 text-[10px] font-medium text-fg-dim">
                    {item.group}
                  </span>
                )}
              </button>
            ))
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
