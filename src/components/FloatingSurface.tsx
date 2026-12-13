import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
  type RefObject,
} from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../lib/cn';
import { readPortalTheme, useFloating, type FloatingPlacement } from '../lib/useFloating';
import { supportsAnchorPositioning, supportsPopover, supportsPopoverHint } from '../lib/webPlatform';

export interface FloatingSurfaceProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  open: boolean;
  onClose?: () => void;
  triggerRef: RefObject<HTMLElement | null>;
  floatingRef?: RefObject<HTMLDivElement | null>;
  placement?: FloatingPlacement;
  align?: 'start' | 'end' | 'center';
  offset?: number;
  matchWidth?: boolean;
  minWidth?: number;
  estimatedHeight?: number;
  /** Popover Top-Layer mode: 'auto' for toggle menus/popovers, 'hint' for tooltips, 'manual' for input-driven pickers */
  popoverMode?: 'auto' | 'manual' | 'hint';
  /** Force JS positioning (e.g. when directional arrow placement needs exact JS placement state) */
  preferJsPositioning?: boolean;
  children: ReactNode | ((ctx: { placement: FloatingPlacement; maxHeight: number; anchorMode: 'css' | 'js' }) => ReactNode);
}

/**
 * Unified Top-Layer floating overlay primitive:
 * - Renders inside the native Popover API Top Layer (`popover="auto" | "manual" | "hint"`)
 *   so overlays stay in `<ThemeProvider>`'s DOM subtree (inheriting `--tkui-*` and `.dark` natively)
 *   while escaping all `overflow: hidden` / `z-index` stacking contexts.
 * - Uses CSS Anchor Positioning (`anchor-name` + `position-anchor` + `position-area` + `position-try-fallbacks`)
 *   where supported, falling back smoothly to `useFloating()` coordinates otherwise.
 * - Gracefully degrades to `createPortal(..., document.body)` on legacy engines without Popover API.
 */
export function FloatingSurface({
  open,
  onClose,
  triggerRef,
  floatingRef: externalRef,
  placement = 'bottom',
  align = 'start',
  offset = 6,
  matchWidth = false,
  minWidth,
  estimatedHeight = 260,
  popoverMode = 'auto',
  preferJsPositioning = false,
  className,
  style,
  children,
  ...rest
}: FloatingSurfaceProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const anchorName = `--tk-a-${uid}`;
  const internalRef = useRef<HTMLDivElement | null>(null);
  const resolvedRef = externalRef ?? internalRef;

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const lastTriggerDismissAtRef = useRef(0);

  const canPopover = supportsPopover();
  const canAnchor = canPopover && !preferJsPositioning && supportsAnchorPositioning();
  const effectivePopoverMode: 'auto' | 'manual' | 'hint' =
    popoverMode === 'hint' ? (supportsPopoverHint() ? 'hint' : 'manual') : popoverMode;

  const handleClose = useRef(() => onCloseRef.current?.()).current;

  // Only run JS coordinate measurement when CSS Anchor Positioning is not active
  const pos = useFloating({
    open: open && !canAnchor,
    triggerRef,
    floatingRef: resolvedRef,
    onClose: canPopover && effectivePopoverMode === 'auto' ? undefined : handleClose,
    placement,
    align,
    matchWidth,
    offset,
    minWidth,
    estimatedHeight,
  });

  // Persistent trigger click guard: prevents popover="auto" light-dismiss on trigger pointerdown
  // from immediately reopening on the subsequent click event after React unmounts the open effect.
  useEffect(() => {
    if (!canPopover || effectivePopoverMode !== 'auto') return;
    const onClickCapture = (event: MouseEvent) => {
      if (lastTriggerDismissAtRef.current === 0) return;
      const elapsed = performance.now() - lastTriggerDismissAtRef.current;
      lastTriggerDismissAtRef.current = 0;
      if (elapsed < 400) {
        const target = event.target as Node | null;
        if (target && triggerRef.current?.contains(target)) {
          event.stopPropagation();
          event.preventDefault();
        }
      }
    };
    document.addEventListener('click', onClickCapture, true);
    return () => document.removeEventListener('click', onClickCapture, true);
  }, [canPopover, effectivePopoverMode, triggerRef]);

  // Attach per-instance anchor-name to the trigger while open in CSS anchor mode
  useLayoutEffect(() => {
    if (!open || !canAnchor) return;
    const trigger = triggerRef.current;
    if (!trigger) return;
    const prev = trigger.style.getPropertyValue('anchor-name');
    trigger.style.setProperty('anchor-name', anchorName);
    return () => {
      if (prev) trigger.style.setProperty('anchor-name', prev);
      else trigger.style.removeProperty('anchor-name');
    };
  }, [anchorName, canAnchor, open, triggerRef]);

  // Synchronize native Top-Layer showPopover / hidePopover + light-dismiss toggle events
  useLayoutEffect(() => {
    if (!open || !canPopover) return;
    const el = resolvedRef.current as
      | (HTMLDivElement & {
          showPopover?: (opts?: { source?: HTMLElement }) => void;
          hidePopover?: () => void;
        })
      | null;
    if (!el) return;

    const trigger = triggerRef.current ?? undefined;
    try {
      if (!el.matches(':popover-open')) {
        try {
          el.showPopover?.(trigger ? { source: trigger } : undefined);
        } catch {
          el.showPopover?.();
        }
      }
    } catch {
      // ignore if already open or unsupported option
    }

    const onToggle = (event: Event) => {
      const toggleEvent = event as Event & { newState?: string };
      if (toggleEvent.newState === 'closed') {
        onCloseRef.current?.();
      }
    };

    const onPointerDownCapture = (event: PointerEvent) => {
      if (effectivePopoverMode !== 'auto') return;
      const target = event.target as Node | null;
      if (target && triggerRef.current?.contains(target)) {
        lastTriggerDismissAtRef.current = performance.now();
      }
    };

    el.addEventListener('toggle', onToggle);
    if (effectivePopoverMode === 'auto') {
      document.addEventListener('pointerdown', onPointerDownCapture, true);
    }

    return () => {
      el.removeEventListener('toggle', onToggle);
      if (effectivePopoverMode === 'auto') {
        document.removeEventListener('pointerdown', onPointerDownCapture, true);
      }
      try {
        if (el.matches(':popover-open')) {
          el.hidePopover?.();
        }
      } catch {
        // ignore if already closed or disconnected
      }
    };
  }, [canPopover, effectivePopoverMode, open, resolvedRef, triggerRef]);

  // Outside click & Escape handling for manual/hint popovers when CSS anchor positioning is active
  // (when JS positioning is active, useFloating already handles outside click & Escape)
  useEffect(() => {
    if (!open || !canPopover || !canAnchor || effectivePopoverMode === 'auto') return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (triggerRef.current?.contains(target) || resolvedRef.current?.contains(target)) {
        return;
      }
      onCloseRef.current?.();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onCloseRef.current?.();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [canAnchor, canPopover, effectivePopoverMode, open, resolvedRef, triggerRef]);

  // Keep trigger width synced when matchWidth is requested
  const matchWidthStyle: CSSProperties = matchWidth
    ? canAnchor
      ? { minWidth: minWidth ? `max(${minWidth}px, anchor-size(width))` : 'anchor-size(width)' }
      : { width: pos.width }
    : minWidth
      ? { minWidth }
      : {};

  if (!open || typeof document === 'undefined') return null;

  const effectivePlacement = canAnchor ? placement : pos.placement;
  const effectiveMaxHeight = canAnchor ? 360 : pos.maxHeight;
  const renderedChildren =
    typeof children === 'function'
      ? children({
          placement: effectivePlacement,
          maxHeight: effectiveMaxHeight,
          anchorMode: canAnchor ? 'css' : 'js',
        })
      : children;

  if (canPopover) {
    const inlineStyle: CSSProperties = canAnchor
      ? ({
          ...matchWidthStyle,
          ...style,
          positionAnchor: anchorName,
          '--tk-anchor-offset': `${offset}px`,
        } as CSSProperties)
      : {
          ...matchWidthStyle,
          ...style,
          position: 'fixed',
          inset: 'auto',
          margin: 0,
          top: pos.top,
          left: pos.left,
          visibility: pos.ready ? 'visible' : 'hidden',
        };

    return (
      <div
        ref={resolvedRef}
        {...({ popover: effectivePopoverMode } as Record<string, string>)}
        data-anchor-mode={canAnchor ? 'css' : 'js'}
        data-anchor-pos={`${placement}-${align}`}
        data-placement={effectivePlacement}
        style={inlineStyle}
        className={cn('tk-popover', className)}
        {...rest}
      >
        {renderedChildren}
      </div>
    );
  }

  // Legacy Portal fallback (browsers without native Popover API)
  const portalTheme = readPortalTheme(triggerRef.current);
  return createPortal(
    <div
      ref={resolvedRef}
      data-theme={portalTheme.isDark ? 'dark' : 'light'}
      data-placement={pos.placement}
      style={{
        ...portalTheme.themeStyle,
        ...matchWidthStyle,
        ...style,
        position: 'fixed',
        top: pos.top,
        left: pos.left,
        zIndex: 9999,
        visibility: pos.ready ? 'visible' : 'hidden',
      }}
      className={cn(portalTheme.isDark && 'dark', className)}
      {...rest}
    >
      {renderedChildren}
    </div>,
    document.body,
  );
}
