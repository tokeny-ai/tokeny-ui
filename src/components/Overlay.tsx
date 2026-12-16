import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, Check, ChevronRight, Search, X } from 'lucide-react';
import { cn } from '../lib/cn';
import type { Size, Tone } from '../lib/types';
import { readPortalTheme, type FloatingPlacement } from '../lib/useFloating';
import { useWindowSizeClass } from '../lib/useWindowSizeClass';
import {
  announceToScreenReader,
  handleRovingKeyDown,
  isImeComposing,
  supportsPopover,
  useModalDialog,
} from '../lib/webPlatform';
import { Button, IconButton } from './Button';
import { FloatingSurface } from './FloatingSurface';

/* ---------- Dialog (Native <dialog>.showModal() Top-Layer, focus trap & scroll containment) ---------- */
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
  const descId = useId();
  const { isCompact } = useWindowSizeClass();
  const asSheet = mobileSheet && isCompact;

  const { dialogRef, mounted, closedbyAttr } = useModalDialog({
    open,
    onClose: () => onOpenChange(false),
    closeOnBackdrop,
    closeOnEsc,
  });

  if (!mounted) return null;

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: closedbyAttr } as Record<string, string>)}
      aria-labelledby={!hideHeader && title ? titleId : undefined}
      aria-describedby={!hideHeader && description ? descId : undefined}
      aria-label={hideHeader || !title ? '对话框' : undefined}
      data-testid={testId}
      data-dialog-variant={asSheet ? 'sheet' : 'modal'}
      data-presentation={asSheet ? 'sheet' : 'dialog'}
      className={cn(
        'tk-dialog overflow-hidden border border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg',
        asSheet
          ? 'w-full rounded-t-[22px] rounded-b-none border-b-0'
          : cn('w-[calc(100vw-2rem)] rounded-2xl', DIALOG_WIDTH[size]),
        className,
      )}
    >
      {asSheet && (
        <div className="flex shrink-0 justify-center pt-2.5 pb-1">
          <span className="h-1 w-9 rounded-full bg-line-strong" />
        </div>
      )}
      {!hideHeader && (
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-tk-panel py-[calc(var(--tkui-pad-panel)*0.75)]">
          <div className="flex min-w-0 items-start gap-3">
            {tone !== 'default' && (
              <span
                aria-hidden="true"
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
              <h2 id={titleId} className="tk-heading-balance text-base font-bold text-fg">
                {title}
              </h2>
              {description && (
                <p id={descId} className="mt-1 text-xs text-fg-muted">
                  {description}
                </p>
              )}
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
      <div
        className={cn(
          'min-h-0 flex-1 max-h-[78dvh] overflow-y-auto p-tk-panel tk-scrollbar tk-scrollbar-stable',
          bodyClassName,
        )}
      >
        {children}
      </div>
      {footer && (
        <div
          className={cn(
            'flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-line px-tk-panel py-[calc(var(--tkui-pad-panel)*0.68)]',
            asSheet && 'pb-[max(0.85rem,env(safe-area-inset-bottom))]',
          )}
        >
          {footer}
        </div>
      )}
    </dialog>
  );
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
      closeOnBackdrop={!busy}
      closeOnEsc={!busy}
      title={title}
      size="sm"
      tone={danger ? 'danger' : 'default'}
      testId={testId}
      footer={
        <>
          <Button
            variant="secondary"
            size="sm"
            autoFocus={danger}
            disabled={busy}
            onClick={onClose}
          >
            {cancelLabel}
          </Button>
          <Button
            variant={danger ? 'danger' : 'primary'}
            size="sm"
            autoFocus={!danger}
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
  const inputId = useId();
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
      closeOnBackdrop={!busy}
      closeOnEsc={!busy}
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
        <label htmlFor={inputId} className="block text-xs font-semibold text-fg-secondary">
          {label}
        </label>
        <input
          id={inputId}
          ref={inputRef}
          type="text"
          autoFocus
          value={value}
          maxLength={maxLength}
          placeholder={placeholder}
          onChange={(e) => setValue(e.target.value)}
          className="h-9 w-full rounded-lg border border-line-strong bg-surface px-3 text-[13px] text-fg shadow-tk-inset transition-colors placeholder:text-fg-dim focus:border-brand focus:outline-none focus:ring-[3px] focus:ring-brand/15"
        />
      </form>
    </Dialog>
  );
}

/* ---------- Drawer (Native <dialog>.showModal() Top-Layer or container-scoped) ---------- */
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
  /** 限制在最近的 relative 容器内滑出（默认 false，挂载至浏览器顶层视口）；适用于嵌入式分栏与自适应壳层 */
  contained?: boolean;
  footer?: ReactNode;
  bodyClassName?: string;
  testId?: string;
  children: ReactNode;
}

const DRAWER_WIDTH: Record<Size, string> = {
  sm: 'w-[min(20rem,calc(100vw-24px))]',
  md: 'w-[min(28rem,calc(100vw-24px))]',
  lg: 'w-[min(36rem,calc(100vw-24px))]',
};

const CONTAINED_DRAWER_WIDTH: Record<Size, string> = {
  sm: 'w-[min(272px,84%)]',
  md: 'w-[min(24rem,88%)]',
  lg: 'w-[min(32rem,92%)]',
};

const CONTAINED_CLOSED_TRANSFORM: Record<'left' | 'right' | 'top' | 'bottom', string> = {
  left: '-translate-x-full',
  right: 'translate-x-full',
  top: '-translate-y-full',
  bottom: 'translate-y-full',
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
  contained = false,
  footer,
  bodyClassName,
  testId,
  children,
}: DrawerProps) {
  const titleId = useId();
  const descId = useId();
  const containedPanelRef = useRef<HTMLDivElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const [containedMounted, setContainedMounted] = useState(contained && open);
  const containedMountedRef = useRef(containedMounted);
  containedMountedRef.current = containedMounted;
  const [containedVisible, setContainedVisible] = useState(false);

  const close = useCallback(() => {
    onClose?.();
    onOpenChange?.(false);
  }, [onClose, onOpenChange]);

  const { dialogRef, mounted, closedbyAttr } = useModalDialog({
    open: !contained && open,
    onClose: close,
    closeOnBackdrop: maskClosable,
    closeOnEsc: true,
  });

  useEffect(() => {
    if (!contained) {
      setContainedMounted(false);
      setContainedVisible(false);
      return;
    }

    if (open) {
      prevFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setContainedMounted(true);
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          setContainedVisible(true);
          const panel = containedPanelRef.current;
          if (panel && !panel.contains(document.activeElement)) {
            panel.focus({ preventScroll: true });
          }
        });
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }

    if (!containedMountedRef.current) return;
    setContainedVisible(false);
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => {
      setContainedMounted(false);
      const prev = prevFocusRef.current;
      prevFocusRef.current = null;
      if (prev && prev.isConnected) prev.focus({ preventScroll: true });
    }, reduced ? 0 : 200);
    return () => window.clearTimeout(timer);
  }, [contained, open]);

  useEffect(() => {
    if (!contained || !open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.key !== 'Escape') return;
      try {
        if (document.querySelector(':popover-open')) return;
      } catch {
        // ignore unsupported :popover-open selector in older engines
      }
      event.stopPropagation();
      close();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [contained, open, close]);

  const isVertical = side === 'top' || side === 'bottom';
  const verticalHeight = size === 'sm' ? 'max-h-[36dvh]' : size === 'lg' ? 'max-h-[76dvh]' : 'max-h-[54dvh]';

  const drawerInner = (
    <>
      <header className="flex shrink-0 items-start justify-between gap-3 border-b border-line px-tk-panel py-[calc(var(--tkui-pad-panel)*0.75)]">
        <div className="min-w-0">
          <h2 id={titleId} className="tk-heading-balance text-base font-bold text-fg">
            {title}
          </h2>
          {description && (
            <p id={descId} className="mt-0.5 text-xs text-fg-muted">
              {description}
            </p>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {extra}
          <IconButton label="关闭抽屉" size="sm" onClick={close}>
            <X size={16} />
          </IconButton>
        </div>
      </header>
      <div className={cn('min-h-0 flex-1 overflow-y-auto p-tk-panel tk-scrollbar tk-scrollbar-stable', bodyClassName)}>
        {children}
      </div>
      {footer && (
        <footer className="flex shrink-0 items-center justify-end gap-2 border-t border-line px-tk-panel py-[calc(var(--tkui-pad-panel)*0.68)] pb-[max(0.85rem,env(safe-area-inset-bottom))]">
          {footer}
        </footer>
      )}
    </>
  );

  if (contained) {
    if (!containedMounted) return null;
    return (
      <div
        data-testid={testId}
        data-drawer-contained="true"
        data-dialog-variant={`drawer-${side}`}
        className={cn(
          'absolute inset-0 z-40 flex overflow-hidden',
          side === 'right' && 'justify-end',
          side === 'left' && 'justify-start',
          side === 'top' && 'items-start',
          side === 'bottom' && 'items-end',
        )}
      >
        <div
          aria-hidden="true"
          onClick={() => maskClosable && close()}
          className={cn(
            'absolute inset-0 bg-slate-950/50 backdrop-blur-[2px] transition-opacity duration-200 motion-reduce:transition-none',
            containedVisible ? 'opacity-100' : 'opacity-0',
          )}
        />
        <div
          ref={containedPanelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={description ? descId : undefined}
          tabIndex={-1}
          className={cn(
            'relative z-10 flex flex-col overflow-hidden border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg outline-none transition-transform duration-200 ease-out motion-reduce:transition-none',
            isVertical ? cn('w-full', verticalHeight) : cn('h-full', CONTAINED_DRAWER_WIDTH[size]),
            side === 'right' && 'border-l',
            side === 'left' && 'border-r',
            side === 'top' && 'border-b',
            side === 'bottom' && 'border-t',
            containedVisible ? 'translate-x-0 translate-y-0' : CONTAINED_CLOSED_TRANSFORM[side],
          )}
        >
          {drawerInner}
        </div>
      </div>
    );
  }

  if (!mounted) return null;

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: closedbyAttr } as Record<string, string>)}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      data-testid={testId}
      data-dialog-variant={`drawer-${side}`}
      className={cn(
        'tk-dialog overflow-hidden border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg',
        isVertical ? cn('w-full', verticalHeight) : cn('h-[100dvh]', DRAWER_WIDTH[size]),
        side === 'right' && 'border-l',
        side === 'left' && 'border-r',
        side === 'top' && 'border-b',
        side === 'bottom' && 'border-t',
      )}
    >
      {drawerInner}
    </dialog>
  );
}

const POPOVER_ARROW_POS: Record<FloatingPlacement, string> = {
  bottom: '-top-[5px] left-1/2 -translate-x-1/2 border-l border-t',
  top: '-bottom-[5px] left-1/2 -translate-x-1/2 border-b border-r',
  right: '-left-[5px] top-1/2 -translate-y-1/2 border-b border-l',
  left: '-right-[5px] top-1/2 -translate-y-1/2 border-r border-t',
};

/* ---------- Popover (Native Top-Layer Popover API + Anchor Positioning) ---------- */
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

  return (
    <>
      <span ref={triggerRef} className="inline-flex" onClick={() => setOpen((o) => !o)}>
        {trigger}
      </span>
      <FloatingSurface
        open={open}
        onClose={() => setOpen(false)}
        triggerRef={triggerRef}
        floatingRef={floatingRef}
        placement={placement}
        align={align}
        offset={showArrow ? 10 : 6}
        minWidth={240}
        estimatedHeight={160}
        popoverMode="auto"
        preferJsPositioning={showArrow}
        className={cn(
          'w-72 rounded-xl border border-line bg-elevated p-3.5 text-fg shadow-tk-md dark:shadow-tk-dark-md',
          className,
        )}
      >
        {({ placement: actualPlacement }) => (
          <>
            {showArrow && (
              <span
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute h-2.5 w-2.5 rotate-45 border-line bg-elevated',
                  POPOVER_ARROW_POS[actualPlacement],
                )}
              />
            )}
            {title && <div className="mb-1.5 text-[13px] font-bold text-fg">{title}</div>}
            <div className="text-xs leading-relaxed text-fg-secondary">{content}</div>
          </>
        )}
      </FloatingSurface>
    </>
  );
}

/* ---------- DropdownMenu (Native Popover Top-Layer + ARIA Arrow-Key Navigation) ---------- */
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
  const openViaKeyboardRef = useRef(false);
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const floatingRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open || !openViaKeyboardRef.current) return;
    openViaKeyboardRef.current = false;
    window.requestAnimationFrame(() => {
      const first = floatingRef.current?.querySelector<HTMLButtonElement>(
        '[role="menuitem"]:not(:disabled), [role="menuitemcheckbox"]:not(:disabled)',
      );
      first?.focus();
    });
  }, [open]);

  const closeAndRestore = useCallback((restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => {
        const focusTarget =
          triggerRef.current?.querySelector<HTMLElement>('button, [tabindex]') ??
          triggerRef.current;
        focusTarget?.focus();
      });
    }
  }, []);

  return (
    <>
      <span
        ref={triggerRef}
        className="inline-flex"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            openViaKeyboardRef.current = true;
            setOpen(true);
          }
        }}
      >
        {trigger}
      </span>
      <FloatingSurface
        open={open}
        onClose={() => setOpen(false)}
        triggerRef={triggerRef}
        floatingRef={floatingRef}
        placement="bottom"
        align={align}
        minWidth={210}
        estimatedHeight={200}
        popoverMode="auto"
        role="menu"
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            closeAndRestore(true);
            return;
          }
          if (e.key === 'Tab') {
            setOpen(false);
            return;
          }
          handleRovingKeyDown(
            e,
            floatingRef.current,
            '[role="menuitem"], [role="menuitemcheckbox"]',
            { orientation: 'vertical', loop: true },
          );
        }}
        className="min-w-[210px] rounded-xl border border-line bg-elevated p-1.5 text-fg shadow-tk-md dark:shadow-tk-dark-md tk-menu-stagger"
      >
        {items.map((item) => {
          const isCheckable = item.checked !== undefined;
          return (
            <div key={item.id}>
              {item.dividerBefore && <hr aria-hidden="true" className="my-1 border-0 border-t border-line" />}
              <button
                type="button"
                role={isCheckable ? 'menuitemcheckbox' : 'menuitem'}
                aria-checked={isCheckable ? Boolean(item.checked) : undefined}
                data-testid={item.testId}
                disabled={item.disabled}
                onClick={() => {
                  if (item.disabled) return;
                  item.onSelect?.();
                  closeAndRestore(false);
                }}
                className={cn(
                  'group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors duration-150 active:scale-[0.985] focus-visible:bg-muted focus-visible:outline-none',
                  item.danger
                    ? 'text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/15'
                    : 'text-fg-secondary hover:bg-muted hover:text-fg',
                  item.disabled && 'cursor-not-allowed opacity-45',
                )}
              >
                {isCheckable ? (
                  <span aria-hidden="true" className="inline-flex h-4 w-4 shrink-0 items-center justify-center text-brand">
                    {item.checked && <Check size={13} strokeWidth={2.5} className="animate-tk-check-pop" />}
                  </span>
                ) : (
                  item.icon && (
                    <span
                      aria-hidden="true"
                      className="inline-flex shrink-0 opacity-80 transition-transform duration-150 group-hover:scale-105"
                    >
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
                  <kbd
                    aria-hidden="true"
                    className="rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-fg-muted"
                  >
                    {item.shortcut}
                  </kbd>
                )}
              </button>
            </div>
          );
        })}
      </FloatingSurface>
    </>
  );
}

/* ---------- Tooltip (Native popover="hint" Top-Layer + WCAG 1.4.13 Hoverable/Dismissible) ---------- */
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
  const tooltipId = useId();
  const [open, setOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const floatingRef = useRef<HTMLDivElement | null>(null);

  const cancelClose = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleOpen = () => {
    cancelClose();
    setOpen(true);
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimerRef.current = window.setTimeout(() => {
      setOpen(false);
    }, 100);
  };

  useEffect(() => {
    return () => cancelClose();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        cancelClose();
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <span
        ref={triggerRef}
        aria-describedby={open ? tooltipId : undefined}
        className="inline-flex"
        onMouseEnter={handleOpen}
        onMouseLeave={scheduleClose}
        onFocus={handleOpen}
        onBlur={scheduleClose}
      >
        {children}
      </span>
      <FloatingSurface
        open={open}
        onClose={() => setOpen(false)}
        triggerRef={triggerRef}
        floatingRef={floatingRef}
        placement={placement}
        align="center"
        offset={8}
        estimatedHeight={32}
        popoverMode="hint"
        id={tooltipId}
        role="tooltip"
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
        className="inline-flex max-w-xs items-center gap-2 rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-medium text-white shadow-tk-sm dark:bg-slate-100 dark:text-slate-900"
      >
        <span>{label}</span>
        {shortcut && (
          <kbd
            aria-hidden="true"
            className="rounded bg-white/15 px-1 py-0.5 font-mono text-[10px] text-white/90 dark:bg-slate-900/15 dark:text-slate-900"
          >
            {shortcut}
          </kbd>
        )}
      </FloatingSurface>
    </>
  );
}

/* ---------- Popconfirm (Native Popover Top-Layer) ---------- */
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
  const titleId = useId();
  const descId = useId();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const floatingRef = useRef<HTMLDivElement | null>(null);

  return (
    <>
      <span ref={triggerRef} className="inline-flex" onClick={() => setOpen((o) => !o)}>
        {children}
      </span>
      <FloatingSurface
        open={open}
        onClose={() => setOpen(false)}
        triggerRef={triggerRef}
        floatingRef={floatingRef}
        placement={placement}
        align={align}
        minWidth={260}
        estimatedHeight={130}
        popoverMode="auto"
        role="alertdialog"
        aria-labelledby={titleId}
        aria-describedby={description ? descId : undefined}
        className="w-[280px] rounded-xl border border-line bg-elevated p-3.5 text-fg shadow-tk-md dark:shadow-tk-dark-md"
      >
        <div className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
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
            <div id={titleId} className="text-[13px] font-semibold text-fg">
              {title}
            </div>
            {description && (
              <p id={descId} className="mt-1 text-xs leading-relaxed text-fg-muted">
                {description}
              </p>
            )}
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
      </FloatingSurface>
    </>
  );
}

/* ---------- Toast (Persistent Accessible Region + popover="manual" Top-Layer + Hover/Focus Pause) ---------- */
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
  onPause?: (id: string) => void;
  onResume?: (id: string) => void;
  /** Internal: suppress container aria-live when parent provider announces via ariaNotify */
  suppressLiveRegion?: boolean;
  className?: string;
}

/** 受控 Toast 队列渲染器（常驻无障碍通知区域 + 原生 popover="manual" Top-Layer） */
export function ToastViewport({
  items,
  onDismiss,
  onPause,
  onResume,
  suppressLiveRegion = false,
  className,
}: ToastViewportProps) {
  const regionRef = useRef<HTMLDivElement | null>(null);
  const prevCountRef = useRef(0);
  const canPopover = supportsPopover();

  useLayoutEffect(() => {
    if (!canPopover || !regionRef.current) return;
    const el = regionRef.current as HTMLDivElement & {
      showPopover?: () => void;
      hidePopover?: () => void;
    };
    const added = items.length > prevCountRef.current;
    prevCountRef.current = items.length;
    try {
      if (items.length > 0) {
        // Re-promote to the top of the Top Layer when a new toast arrives so it stays above open <dialog>s
        if (added && el.matches(':popover-open')) {
          el.hidePopover?.();
        }
        if (!el.matches(':popover-open')) el.showPopover?.();
      } else if (el.matches(':popover-open')) {
        el.hidePopover?.();
      }
    } catch {
      // ignore
    }
  }, [canPopover, items.length]);

  if (typeof document === 'undefined') return null;

  const content = items.map((item) => (
    <div
      key={item.id}
      onMouseEnter={() => onPause?.(item.id)}
      onMouseLeave={() => onResume?.(item.id)}
      onFocus={() => onPause?.(item.id)}
      onBlur={() => onResume?.(item.id)}
      className="pointer-events-auto flex items-start gap-2.5 rounded-xl border border-line bg-elevated p-3 text-fg shadow-tk-md dark:shadow-tk-dark-md animate-tk-toast-in"
    >
      <span
        aria-hidden="true"
        className={cn('mt-1.5 h-2 w-2 shrink-0 rounded-full', TOAST_DOT[item.tone ?? 'brand'])}
      />
      <div className="min-w-0 flex-1">
        <div className="text-[13px] font-semibold text-fg">{item.title}</div>
        {item.description && <div className="mt-0.5 text-xs text-fg-muted">{item.description}</div>}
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
  ));

  if (canPopover) {
    return (
      <div
        ref={regionRef}
        {...({ popover: 'manual' } as Record<string, string>)}
        role="region"
        aria-label="通知"
        aria-live={suppressLiveRegion ? undefined : 'polite'}
        className={cn(
          'tk-toast-region pointer-events-none flex w-80 max-w-[calc(100vw-32px)] flex-col gap-2',
          className,
        )}
      >
        {content}
      </div>
    );
  }

  const portalTheme = readPortalTheme(null);
  return createPortal(
    <div
      role="region"
      aria-label="通知"
      aria-live={suppressLiveRegion ? undefined : 'polite'}
      data-theme={portalTheme.isDark ? 'dark' : 'light'}
      style={portalTheme.themeStyle}
      className={cn(
        portalTheme.isDark && 'dark',
        'pointer-events-none fixed right-4 top-14 z-[9999] flex w-80 max-w-[calc(100vw-32px)] flex-col gap-2',
        className,
      )}
    >
      {content}
    </div>,
    document.body,
  );
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const timersRef = useRef<Map<string, { timer: number | null; remaining: number; startedAt: number }>>(
    new Map(),
  );

  const dismiss = useCallback((id: string) => {
    const entry = timersRef.current.get(id);
    if (entry?.timer) window.clearTimeout(entry.timer);
    timersRef.current.delete(id);
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const scheduleDismiss = useCallback(
    (id: string, ms: number) => {
      const timer = window.setTimeout(() => dismiss(id), ms);
      timersRef.current.set(id, { timer, remaining: ms, startedAt: Date.now() });
    },
    [dismiss],
  );

  const pause = useCallback((id: string) => {
    const entry = timersRef.current.get(id);
    if (!entry || entry.timer === null) return;
    window.clearTimeout(entry.timer);
    const elapsed = Date.now() - entry.startedAt;
    entry.timer = null;
    entry.remaining = Math.max(400, entry.remaining - elapsed);
  }, []);

  const resume = useCallback(
    (id: string) => {
      const entry = timersRef.current.get(id);
      if (!entry || entry.timer !== null) return;
      scheduleDismiss(id, entry.remaining);
    },
    [scheduleDismiss],
  );

  useEffect(() => {
    const map = timersRef.current;
    return () => {
      for (const entry of map.values()) {
        if (entry.timer) window.clearTimeout(entry.timer);
      }
      map.clear();
    };
  }, []);

  const push = useCallback(
    (item: Omit<ToastItem, 'id'>) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setItems((prev) => [...prev, { ...item, id }]);
      const announcement = [
        item.title,
        item.description,
        item.action ? '可用操作' : '',
      ]
        .filter(Boolean)
        .join('，');
      announceToScreenReader(announcement, item.tone === 'danger' ? 'high' : 'normal');
      const duration = item.duration ?? 3800;
      if (duration > 0) scheduleDismiss(id, duration);
    },
    [scheduleDismiss],
  );

  return (
    <ToastContext.Provider value={{ push, dismiss }}>
      {children}
      <ToastViewport
        items={items}
        onDismiss={dismiss}
        onPause={pause}
        onResume={resume}
        suppressLiveRegion
        className="top-4"
      />
    </ToastContext.Provider>
  );
}

/* ---------- CommandPalette (Native <dialog>.showModal() + Keyboard List Navigation) ---------- */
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
  const listId = useId();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const optionRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  const { dialogRef, mounted, closedbyAttr } = useModalDialog({
    open,
    onClose,
    closeOnBackdrop: true,
    closeOnEsc: true,
  });

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
      return;
    }
    const raf = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(raf);
  }, [open]);

  const q = query.trim().toLowerCase();
  const filtered = q
    ? items.filter((item) =>
        `${item.label} ${item.description ?? ''} ${item.group ?? ''}`.toLowerCase().includes(q),
      )
    : items;

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open || filtered.length === 0) return;
    optionRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, filtered.length, open]);

  if (!mounted) return null;

  const activeOptId = filtered[activeIndex] ? `${listId}-opt-${activeIndex}` : undefined;

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: closedbyAttr } as Record<string, string>)}
      aria-label="命令面板"
      data-dialog-variant="palette"
      className="tk-dialog w-[calc(100vw-2rem)] max-w-xl overflow-hidden rounded-2xl border border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg"
    >
      <div className="flex h-12 items-center gap-2.5 border-b border-line px-4">
        <Search size={16} aria-hidden="true" className="shrink-0 text-fg-dim" />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={activeOptId}
          autoFocus
          value={query}
          aria-label="搜索命令"
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (isImeComposing(event)) return;
            if (event.key === 'ArrowDown' && filtered.length > 0) {
              event.preventDefault();
              setActiveIndex((i) => (i + 1) % filtered.length);
            } else if (event.key === 'ArrowUp' && filtered.length > 0) {
              event.preventDefault();
              setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
            } else if (event.key === 'Home' && filtered.length > 0) {
              event.preventDefault();
              setActiveIndex(0);
            } else if (event.key === 'End' && filtered.length > 0) {
              event.preventDefault();
              setActiveIndex(filtered.length - 1);
            } else if (event.key === 'Enter' && filtered.length > 0) {
              event.preventDefault();
              const chosen = filtered[activeIndex] ?? filtered[0];
              chosen?.onSelect?.();
              onClose();
            }
          }}
          placeholder={placeholder}
          className="h-full w-full bg-transparent text-sm text-fg outline-none placeholder:text-fg-dim"
        />
        <kbd className="rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-fg-muted">
          ESC
        </kbd>
      </div>
      <div
        id={listId}
        role="listbox"
        aria-label="命令列表"
        className="max-h-[360px] overflow-y-auto p-2 tk-scrollbar tk-scrollbar-stable"
      >
        {filtered.length === 0 ? (
          <div className="py-10 text-center text-xs text-fg-muted">没有找到匹配项</div>
        ) : (
          filtered.map((item, idx) => (
            <button
              key={item.id}
              id={`${listId}-opt-${idx}`}
              ref={(el) => {
                optionRefs.current[idx] = el;
              }}
              type="button"
              role="option"
              aria-selected={idx === activeIndex}
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => {
                item.onSelect?.();
                onClose();
              }}
              className={cn(
                'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors',
                idx === activeIndex ? 'bg-muted text-fg' : 'hover:bg-muted',
              )}
            >
              <span
                aria-hidden="true"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-subtle text-fg-muted"
              >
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
    </dialog>
  );
}
