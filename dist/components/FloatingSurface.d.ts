import { type HTMLAttributes, type ReactNode, type RefObject } from 'react';
import { type FloatingPlacement } from '../lib/useFloating';
export interface FloatingSurfaceProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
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
    children: ReactNode | ((ctx: {
        placement: FloatingPlacement;
        maxHeight: number;
        anchorMode: 'css' | 'js';
    }) => ReactNode);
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
export declare function FloatingSurface({ open, onClose, triggerRef, floatingRef: externalRef, placement, align, offset, matchWidth, minWidth, estimatedHeight, popoverMode, preferJsPositioning, className, style, children, ...rest }: FloatingSurfaceProps): import("react").JSX.Element | null;
