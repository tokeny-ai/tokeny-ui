import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';

/* ─────────────────────────────────────────────────────────────────────────────
 * 1. IME Composition Safety (CJK Enter-to-Submit Guard + Safari 229 fallback)
 * ───────────────────────────────────────────────────────────────────────────── */

export function isImeComposing(event: {
  isComposing?: boolean;
  keyCode?: number;
  nativeEvent?: KeyboardEvent;
}): boolean {
  const native = 'nativeEvent' in event && event.nativeEvent ? event.nativeEvent : event;
  return Boolean(native.isComposing || native.keyCode === 229 || event.keyCode === 229);
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 2. Feature Detection (SSR-Safe)
 * ───────────────────────────────────────────────────────────────────────────── */

export function supportsPopover(): boolean {
  return typeof HTMLElement !== 'undefined' && Object.hasOwn(HTMLElement.prototype, 'popover');
}

let cachedHintSupport: boolean | undefined;
export function supportsPopoverHint(): boolean {
  if (cachedHintSupport !== undefined) return cachedHintSupport;
  if (!supportsPopover() || typeof document === 'undefined') return false;
  try {
    const probe = document.createElement('div');
    probe.popover = 'hint';
    cachedHintSupport = probe.popover === 'hint';
  } catch {
    cachedHintSupport = false;
  }
  return cachedHintSupport;
}

export function supportsAnchorPositioning(): boolean {
  return (
    typeof CSS !== 'undefined' &&
    typeof CSS.supports === 'function' &&
    CSS.supports('position-area', 'block-end') &&
    CSS.supports('anchor-name', '--a')
  );
}

export function supportsDialogClosedBy(): boolean {
  return typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype;
}

export function supportsFieldSizing(): boolean {
  return (
    typeof CSS !== 'undefined' &&
    typeof CSS.supports === 'function' &&
    CSS.supports('field-sizing', 'content')
  );
}

let cachedDisplayTransition: boolean | undefined;
export function canTransitionDisplay(): boolean {
  if (cachedDisplayTransition !== undefined) return cachedDisplayTransition;
  if (
    typeof window === 'undefined' ||
    typeof document === 'undefined' ||
    !window.CSS?.supports?.('transition-behavior', 'allow-discrete') ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  void getComputedStyle(probe).display;
  probe.style.display = 'none';
  cachedDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return cachedDisplayTransition;
}

export function supportsTopLayerExit(): boolean {
  return (
    typeof window !== 'undefined' &&
    Boolean(window.CSS?.supports?.('overlay', 'auto')) &&
    canTransitionDisplay()
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 3. Smooth Top-Layer Dialog Lifecycle Hook
 *    Handles native <dialog>.showModal(), closedby="any" + Safari bounds fallback,
 *    cancel interception, and cross-browser exit transitions.
 * ───────────────────────────────────────────────────────────────────────────── */

export interface UseModalDialogOptions {
  open: boolean;
  onClose: () => void;
  closeOnBackdrop?: boolean;
  closeOnEsc?: boolean;
  /** Disable outside-bounds pointer dismissal (e.g. full-viewport lightbox handling its own stage clicks) */
  fullViewport?: boolean;
}

export interface UseModalDialogResult {
  dialogRef: RefObject<HTMLDialogElement | null>;
  mounted: boolean;
  closedbyAttr: 'any' | 'closerequest' | 'none';
}

export function useModalDialog({
  open,
  onClose,
  closeOnBackdrop = true,
  closeOnEsc = true,
  fullViewport = false,
}: UseModalDialogOptions): UseModalDialogResult {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [mounted, setMounted] = useState(open);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const openRef = useRef(open);
  openRef.current = open;

  const closedbyAttr: 'any' | 'closerequest' | 'none' =
    !fullViewport && closeOnBackdrop ? 'any' : closeOnEsc ? 'closerequest' : 'none';

  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!mounted || !dialog) return;

    let cancelled = false;

    const finishUnmount = () => {
      if (!cancelled && !openRef.current) {
        setMounted(false);
      }
    };

    if (open) {
      dialog.removeAttribute('data-closing');
      if (!dialog.open) {
        if (typeof dialog.showModal === 'function') {
          try {
            dialog.showModal();
          } catch {
            dialog.setAttribute('open', '');
          }
        } else {
          dialog.setAttribute('open', '');
        }
      }
    } else if (dialog.open) {
      const closeSmooth = async () => {
        if (!supportsTopLayerExit()) {
          dialog.setAttribute('data-closing', '');
          const anims = typeof dialog.getAnimations === 'function' ? dialog.getAnimations({ subtree: true }) : [];
          if (anims.length > 0) {
            await Promise.race([
              Promise.allSettled(anims.map((a) => a.finished)),
              new Promise((r) => window.setTimeout(r, 240)),
            ]);
          }
          if (cancelled || openRef.current) return;
          dialog.removeAttribute('data-closing');
          if (typeof dialog.close === 'function') dialog.close();
          else dialog.removeAttribute('open');
          finishUnmount();
        } else {
          if (typeof dialog.close === 'function') dialog.close();
          else dialog.removeAttribute('open');
          const anims = typeof dialog.getAnimations === 'function' ? dialog.getAnimations({ subtree: false }) : [];
          if (anims.length > 0) {
            await Promise.race([
              Promise.allSettled(anims.map((a) => a.finished)),
              new Promise((r) => window.setTimeout(r, 240)),
            ]);
          }
          finishUnmount();
        }
      };
      void closeSmooth();
    } else {
      finishUnmount();
    }

    return () => {
      cancelled = true;
    };
  }, [mounted, open]);

  // Native cancel (Esc / back gesture) & close sync + Safari light-dismiss fallback
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!mounted || !dialog) return;

    const handleCancel = (event: Event) => {
      event.preventDefault();
      if (closeOnEsc) {
        onCloseRef.current();
      }
    };

    const handleNativeClose = () => {
      if (openRef.current) {
        onCloseRef.current();
      }
    };

    dialog.addEventListener('cancel', handleCancel);
    dialog.addEventListener('close', handleNativeClose);

    // Fallback light-dismiss for browsers without <dialog closedby="any"> (e.g. Safari)
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = e.target === dialog && isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && e.target === dialog && isOutside(e)) {
        pressedOutside = false;
        onCloseRef.current();
      } else {
        pressedOutside = false;
      }
    };

    const needBackdropFallback = !fullViewport && closeOnBackdrop && !supportsDialogClosedBy();
    if (needBackdropFallback) {
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
    }

    return () => {
      dialog.removeEventListener('cancel', handleCancel);
      dialog.removeEventListener('close', handleNativeClose);
      if (needBackdropFallback) {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      }
    };
  }, [closeOnBackdrop, closeOnEsc, fullViewport, mounted]);

  return { dialogRef, mounted, closedbyAttr };
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 4. Keyboard Roving Navigation for Menus, Tabs, RadioGroups
 * ───────────────────────────────────────────────────────────────────────────── */

export function handleRovingKeyDown(
  event: React.KeyboardEvent<HTMLElement>,
  container: HTMLElement | null,
  itemSelector: string,
  options: {
    orientation?: 'horizontal' | 'vertical' | 'both';
    loop?: boolean;
    onSelectFocused?: (el: HTMLElement) => void;
  } = {},
): boolean {
  if (!container) return false;
  const { orientation = 'vertical', loop = true, onSelectFocused } = options;

  const isPrev =
    (orientation !== 'horizontal' && event.key === 'ArrowUp') ||
    (orientation !== 'vertical' && event.key === 'ArrowLeft');
  const isNext =
    (orientation !== 'horizontal' && event.key === 'ArrowDown') ||
    (orientation !== 'vertical' && event.key === 'ArrowRight');
  const isHome = event.key === 'Home';
  const isEnd = event.key === 'End';

  if (!isPrev && !isNext && !isHome && !isEnd) return false;

  const items = Array.from(container.querySelectorAll<HTMLElement>(itemSelector)).filter(
    (el) =>
      !el.hasAttribute('disabled') &&
      el.getAttribute('aria-disabled') !== 'true' &&
      el.offsetParent !== null,
  );
  if (items.length === 0) return false;

  const currentIdx = items.indexOf(document.activeElement as HTMLElement);
  let nextIdx = 0;

  if (isHome) {
    nextIdx = 0;
  } else if (isEnd) {
    nextIdx = items.length - 1;
  } else if (currentIdx === -1) {
    nextIdx = isNext ? 0 : items.length - 1;
  } else if (isNext) {
    nextIdx = loop ? (currentIdx + 1) % items.length : Math.min(items.length - 1, currentIdx + 1);
  } else {
    nextIdx = loop
      ? (currentIdx - 1 + items.length) % items.length
      : Math.max(0, currentIdx - 1);
  }

  event.preventDefault();
  const target = items[nextIdx];
  target.focus();
  onSelectFocused?.(target);
  return true;
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 5. Accessible Async Clipboard Copy (with secure-context fallback)
 * ───────────────────────────────────────────────────────────────────────────── */

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (!text) return false;
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback for non-HTTPS private deployments or denied permissions
  }
  if (typeof document === 'undefined' || !document.body) return false;
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0;pointer-events:none;';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
    previousFocus?.focus?.({ preventScroll: true });
  }
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 6. Screen Reader Announcements (ariaNotify progressive enhancement)
 * ───────────────────────────────────────────────────────────────────────────── */

let lastAnnouncement = '';

export function announceToScreenReader(
  message: string,
  priority: 'normal' | 'high' = 'normal',
): void {
  if (typeof document === 'undefined' || !message) return;
  const docAny = document as Document & {
    ariaNotify?: (text: string, options?: { priority?: 'normal' | 'high' }) => void;
  };
  if (typeof docAny.ariaNotify === 'function') {
    try {
      docAny.ariaNotify(message, { priority });
      return;
    } catch {
      // fall through
    }
  }
  // Live-region fallback with VoiceOver duplicate-announcement guard
  let region = document.getElementById('tkui-sr-live-region');
  if (!region) {
    region = document.createElement('div');
    region.id = 'tkui-sr-live-region';
    region.setAttribute('role', 'status');
    region.setAttribute('aria-live', 'polite');
    region.setAttribute('aria-atomic', 'true');
    region.style.cssText =
      'position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;';
    document.body.appendChild(region);
  }
  let text = message;
  if (text === lastAnnouncement) text += '\u00A0';
  lastAnnouncement = text;
  region.textContent = '';
  window.requestAnimationFrame(() => {
    if (region) region.textContent = text;
  });
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 7. Contrast Helper for Dynamic Color Swatches (WCAG Relative Luminance)
 * ───────────────────────────────────────────────────────────────────────────── */

export function isLightHexColor(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return false;
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const luminance = 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  return luminance > 0.45;
}
