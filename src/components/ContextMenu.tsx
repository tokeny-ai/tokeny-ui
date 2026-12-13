import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Check } from 'lucide-react';
import { cn } from '../lib/cn';
import { readPortalTheme } from '../lib/useFloating';
import { useEscapeStack } from '../lib/useEscapeStack';
import { handleRovingKeyDown, supportsPopover } from '../lib/webPlatform';

export interface ContextMenuItem {
  key: string;
  label?: ReactNode;
  icon?: ReactNode;
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
  checked?: boolean;
  divider?: boolean;
  groupTitle?: string;
  onSelect?: () => void;
}

export interface ContextMenuProps {
  open: boolean;
  x: number;
  y: number;
  items: ContextMenuItem[];
  onClose: () => void;
  minWidth?: number;
  className?: string;
}

/**
 * Coordinate-anchored context menu rendered in the native Popover Top Layer (with Portal fallback),
 * automatic viewport collision clamping, ARIA arrow-key navigation, and priority Escape capture.
 */
export function ContextMenu({
  open,
  x,
  y,
  items,
  onClose,
  minWidth = 208,
  className,
}: ContextMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const [pos, setPos] = useState({ left: x, top: y, openUp: false });
  const canPopover = supportsPopover();

  useEscapeStack(open && !canPopover, onClose, 85);

  useLayoutEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const el = menuRef.current as
      | (HTMLDivElement & { showPopover?: () => void; hidePopover?: () => void })
      | null;

    if (canPopover && el) {
      try {
        if (!el.matches(':popover-open')) el.showPopover?.();
      } catch {
        // ignore
      }
    }

    const pad = 10;
    const width = Math.max(minWidth, el?.offsetWidth ?? minWidth);
    const height = el?.offsetHeight ?? Math.min(360, items.length * 32 + 16);
    const left = Math.min(Math.max(pad, x), Math.max(pad, window.innerWidth - width - pad));
    const openUp = y + height > window.innerHeight - pad && y - height >= pad;
    const top = openUp
      ? Math.max(pad, y - height)
      : Math.min(Math.max(pad, y), Math.max(pad, window.innerHeight - height - pad));
    setPos({ left, top, openUp });

    const raf = window.requestAnimationFrame(() => {
      const first = el?.querySelector<HTMLButtonElement>(
        '[role="menuitem"]:not(:disabled), [role="menuitemcheckbox"]:not(:disabled)',
      );
      first?.focus({ preventScroll: true });
    });

    return () => {
      window.cancelAnimationFrame(raf);
      if (canPopover && el) {
        try {
          if (el.matches(':popover-open')) el.hidePopover?.();
        } catch {
          // ignore
        }
      }
    };
  }, [canPopover, open, x, y, items.length, minWidth]);

  useEffect(() => {
    if (!open) return;
    const el = menuRef.current;

    const onToggle = (event: Event) => {
      const te = event as Event & { newState?: string };
      if (te.newState === 'closed') {
        onCloseRef.current();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (menuRef.current?.contains(event.target as Node)) return;
      onCloseRef.current();
    };
    const onScrollOrResize = () => onCloseRef.current();

    if (canPopover && el) {
      el.addEventListener('toggle', onToggle);
    } else {
      window.addEventListener('pointerdown', onPointerDown, true);
    }
    window.addEventListener('resize', onScrollOrResize);
    window.addEventListener('scroll', onScrollOrResize, true);
    return () => {
      if (canPopover && el) {
        el.removeEventListener('toggle', onToggle);
      } else {
        window.removeEventListener('pointerdown', onPointerDown, true);
      }
      window.removeEventListener('resize', onScrollOrResize);
      window.removeEventListener('scroll', onScrollOrResize, true);
    };
  }, [canPopover, open]);

  if (!open || typeof document === 'undefined') return null;

  const restoreFocusAndClose = () => {
    onClose();
    window.requestAnimationFrame(() => {
      previousFocusRef.current?.focus?.({ preventScroll: true });
    });
  };

  const menuContent = (
    <div
      ref={menuRef}
      {...(canPopover ? ({ popover: 'auto' } as Record<string, string>) : {})}
      role="menu"
      aria-label="上下文菜单"
      data-placement={pos.openUp ? 'top' : 'bottom'}
      onContextMenu={(e) => e.preventDefault()}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          restoreFocusAndClose();
          return;
        }
        if (e.key === 'Tab') {
          onClose();
          return;
        }
        handleRovingKeyDown(
          e,
          menuRef.current,
          '[role="menuitem"], [role="menuitemcheckbox"]',
          { orientation: 'vertical', loop: true },
        );
      }}
      style={{
        position: 'fixed',
        inset: 'auto',
        margin: 0,
        left: pos.left,
        top: pos.top,
        minWidth,
        ...(canPopover ? {} : { zIndex: 1300 }),
      }}
      className={cn(
        canPopover && 'tk-popover',
        'max-h-[75dvh] overflow-y-auto rounded-xl border border-line bg-elevated/95 p-1.5 text-fg shadow-tk-lg backdrop-blur-md tk-scrollbar tk-menu-stagger',
        !canPopover && (pos.openUp ? 'origin-bottom animate-tk-menu-in-up' : 'origin-top animate-tk-menu-in'),
        className,
      )}
    >
      {items.map((item) => {
        if (item.divider) {
          return <hr key={item.key} aria-hidden="true" className="my-1 border-0 border-t border-line" />;
        }
        if (item.groupTitle) {
          return (
            <div
              key={item.key}
              className="px-2.5 pb-1 pt-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-fg-muted"
            >
              {item.groupTitle}
            </div>
          );
        }
        const isCheckable = item.checked !== undefined;
        return (
          <button
            key={item.key}
            type="button"
            role={isCheckable ? 'menuitemcheckbox' : 'menuitem'}
            aria-checked={isCheckable ? Boolean(item.checked) : undefined}
            disabled={item.disabled}
            onClick={() => {
              if (item.disabled) return;
              item.onSelect?.();
              onClose();
            }}
            className={cn(
              'flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[12.5px] transition-colors focus-visible:bg-muted focus-visible:outline-none',
              item.danger
                ? 'text-red-600 dark:text-red-400 hover:bg-red-500/10'
                : 'text-fg hover:bg-muted',
              item.disabled && 'cursor-not-allowed opacity-45 hover:bg-transparent',
            )}
          >
            <span
              aria-hidden="true"
              className="inline-flex h-4 w-4 shrink-0 items-center justify-center text-fg-muted"
            >
              {item.checked ? <Check className="h-3.5 w-3.5 text-brand" /> : item.icon}
            </span>
            <span className="min-w-0 flex-1 truncate">{item.label}</span>
            {item.shortcut && (
              <span
                aria-hidden="true"
                className="ml-3 shrink-0 font-mono text-[10.5px] text-fg-muted"
              >
                {item.shortcut}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );

  if (canPopover) return menuContent;

  const { isDark, themeStyle } = readPortalTheme(null);
  return createPortal(
    <div className={cn(isDark && 'dark')} style={themeStyle}>
      {menuContent}
    </div>,
    document.body,
  );
}
