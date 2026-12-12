import { type CSSProperties, type RefObject } from 'react';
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
export declare function useFloating({ open, triggerRef, floatingRef, onClose, placement: preferredPlacement, align, matchWidth, offset, estimatedHeight, minWidth, }: UseFloatingOptions): FloatingPosition;
export declare function readPortalTheme(triggerEl: HTMLElement | null): {
    isDark: boolean;
    themeStyle: CSSProperties;
};
