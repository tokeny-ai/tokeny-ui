import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';

export type FloatingPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface FloatingPosition {
  top: number;
  left: number;
  width?: number;
  maxHeight: number;
  placement: FloatingPlacement;
  ready: boolean;
}

export interface UseFloatingOptions {
  open: boolean;
  triggerRef: RefObject<HTMLElement | null>;
  floatingRef: RefObject<HTMLElement | null>;
  onClose?: () => void;
  placement?: FloatingPlacement;
  align?: 'start' | 'end' | 'center';
  matchWidth?: boolean;
  offset?: number;
  estimatedHeight?: number;
  minWidth?: number;
}

export function useFloating({
  open,
  triggerRef,
  floatingRef,
  onClose,
  placement: preferredPlacement = 'bottom',
  align = 'start',
  matchWidth = false,
  offset = 6,
  estimatedHeight = 280,
  minWidth,
}: UseFloatingOptions): FloatingPosition {
  const [pos, setPos] = useState<FloatingPosition>({
    top: 0,
    left: 0,
    maxHeight: 320,
    placement: preferredPlacement,
    ready: false,
  });

  useLayoutEffect(() => {
    if (!open) {
      setPos((prev) => (prev.ready ? { ...prev, ready: false } : prev));
      return;
    }

    const update = () => {
      const trigger = triggerRef.current;
      if (!trigger) return;
      const rect = trigger.getBoundingClientRect();
      const floating = floatingRef.current;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const padding = 10;

      const measuredHeight = floating?.offsetHeight || estimatedHeight;
      const width = matchWidth ? Math.max(rect.width, minWidth ?? 0) : undefined;
      const measuredWidth = floating?.offsetWidth || width || minWidth || 240;

      if (preferredPlacement === 'left' || preferredPlacement === 'right') {
        const spaceRight = vw - rect.right - offset - padding;
        const spaceLeft = rect.left - offset - padding;
        let actual: FloatingPlacement = preferredPlacement;
        if (preferredPlacement === 'right' && spaceRight < measuredWidth && spaceLeft > spaceRight) {
          actual = 'left';
        } else if (preferredPlacement === 'left' && spaceLeft < measuredWidth && spaceRight > spaceLeft) {
          actual = 'right';
        }

        const rawLeft = actual === 'right' ? rect.right + offset : rect.left - offset - measuredWidth;
        const left = Math.max(padding, Math.min(rawLeft, vw - measuredWidth - padding));

        let top = rect.top + (rect.height - measuredHeight) / 2;
        if (align === 'start') top = rect.top;
        else if (align === 'end') top = rect.bottom - measuredHeight;
        top = Math.max(padding, Math.min(top, vh - measuredHeight - padding));

        setPos({
          top,
          left,
          width,
          maxHeight: Math.min(vh - padding * 2, 420),
          placement: actual,
          ready: true,
        });
        return;
      }

      const spaceBelow = vh - rect.bottom - offset - padding;
      const spaceAbove = rect.top - offset - padding;
      let actual: FloatingPlacement = preferredPlacement;
      if (preferredPlacement === 'bottom' && spaceBelow < Math.min(measuredHeight, 220) && spaceAbove > spaceBelow) {
        actual = 'top';
      } else if (preferredPlacement === 'top' && spaceAbove < Math.min(measuredHeight, 220) && spaceBelow > spaceAbove) {
        actual = 'bottom';
      }
      const availableHeight = Math.max(140, actual === 'bottom' ? spaceBelow : spaceAbove);

      let left = rect.left;
      if (align === 'end') {
        left = rect.right - measuredWidth;
      } else if (align === 'center') {
        left = rect.left + (rect.width - measuredWidth) / 2;
      }
      left = Math.max(padding, Math.min(left, vw - measuredWidth - padding));

      const effectiveHeight = Math.min(measuredHeight, availableHeight);
      const top =
        actual === 'bottom'
          ? Math.min(rect.bottom + offset, vh - padding - 40)
          : Math.max(padding, rect.top - offset - effectiveHeight);

      setPos({
        top,
        left,
        width,
        maxHeight: Math.min(availableHeight, 420),
        placement: actual,
        ready: true,
      });
    };

    update();
    const raf = requestAnimationFrame(update);

    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [align, estimatedHeight, floatingRef, matchWidth, minWidth, offset, open, preferredPlacement, triggerRef]);

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open || !onCloseRef.current) return;
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (triggerRef.current?.contains(target) || floatingRef.current?.contains(target)) {
        return;
      }
      onCloseRef.current?.();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onCloseRef.current?.();
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [floatingRef, open, triggerRef]);

  return pos;
}

export function readPortalTheme(triggerEl: HTMLElement | null): {
  isDark: boolean;
  themeStyle: CSSProperties;
} {
  if (typeof document === 'undefined') {
    return { isDark: false, themeStyle: {} };
  }
  const el = triggerEl ?? document.documentElement;
  const root = el.closest('[data-theme], .dark') ?? document.documentElement;
  const isDark =
    root.classList.contains('dark') ||
    root.getAttribute('data-theme') === 'dark' ||
    document.documentElement.classList.contains('dark');

  const computed = getComputedStyle(el);
  const vars = ['--tkui-brand', '--tkui-brand-hover', '--tkui-brand-deep', '--tkui-brand-soft', '--tkui-brand-border'] as const;
  const themeStyle: Record<string, string> = {};
  for (const v of vars) {
    const val = computed.getPropertyValue(v).trim();
    if (val) themeStyle[v] = val;
  }
  return { isDark, themeStyle: themeStyle as CSSProperties };
}
