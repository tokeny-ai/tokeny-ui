import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Check } from 'lucide-react';
import { cn } from '../lib/cn';
import { readPortalTheme } from '../lib/useFloating';
import { useEscapeStack } from '../lib/useEscapeStack';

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
 * Coordinate-anchored context menu rendered in a Portal with automatic viewport collision clamping
 * and priority Escape-stack capture so closing it never disturbs canvas selection or outer dialogs.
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
  const [pos, setPos] = useState({ left: x, top: y, openUp: false });

  useEscapeStack(open, onClose, 85);

  useLayoutEffect(() => {
    if (!open) return;
    const pad = 10;
    const el = menuRef.current;
    const width = Math.max(minWidth, el?.offsetWidth ?? minWidth);
    const height = el?.offsetHeight ?? Math.min(360, items.length * 32 + 16);
    const left = Math.min(Math.max(pad, x), Math.max(pad, window.innerWidth - width - pad));
    const openUp = y + height > window.innerHeight - pad && y - height >= pad;
    const top = openUp
      ? Math.max(pad, y - height)
      : Math.min(Math.max(pad, y), Math.max(pad, window.innerHeight - height - pad));
    setPos({ left, top, openUp });
  }, [open, x, y, items.length, minWidth]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (menuRef.current?.contains(event.target as Node)) return;
      onClose();
    };
    const onScrollOrResize = () => onClose();
    window.addEventListener('mousedown', onPointerDown, true);
    window.addEventListener('resize', onScrollOrResize);
    window.addEventListener('scroll', onScrollOrResize, true);
    return () => {
      window.removeEventListener('mousedown', onPointerDown, true);
      window.removeEventListener('resize', onScrollOrResize);
      window.removeEventListener('scroll', onScrollOrResize, true);
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  const { isDark, themeStyle } = readPortalTheme(null);

  return createPortal(
    <div className={cn(isDark && 'dark')} style={themeStyle}>

      <div
        ref={menuRef}
        role="menu"
        onContextMenu={(e) => e.preventDefault()}
        style={{
          position: 'fixed',
          left: pos.left,
          top: pos.top,
          minWidth,
          zIndex: 1300,
        }}
        className={cn(
          'max-h-[75vh] overflow-y-auto rounded-xl border border-line bg-elevated/95 p-1.5 shadow-tk-lg backdrop-blur-md',
          pos.openUp ? 'origin-bottom animate-tk-menu-in-up' : 'origin-top animate-tk-menu-in',
          className,
        )}
      >
        {items.map((item) => {
          if (item.divider) {
            return <div key={item.key} className="my-1 h-px bg-line" role="separator" />;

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
          return (
            <button
              key={item.key}
              type="button"
              role="menuitem"
              disabled={item.disabled}
              onClick={() => {
                if (item.disabled) return;
                item.onSelect?.();
                onClose();
              }}
              className={cn(
                'flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[12.5px] transition-colors',
                item.danger
                  ? 'text-rose-600 dark:text-rose-400 hover:bg-rose-500/10'
                  : 'text-fg hover:bg-muted',
                item.disabled && 'cursor-not-allowed opacity-45 hover:bg-transparent',
              )}
            >
              <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center text-fg-muted">
                {item.checked ? <Check className="h-3.5 w-3.5 text-brand" /> : item.icon}
              </span>
              <span className="min-w-0 flex-1 truncate">{item.label}</span>
              {item.shortcut && (
                <span className="ml-3 shrink-0 font-mono text-[10.5px] text-fg-muted">
                  {item.shortcut}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>,
    document.body,
  );
}
