import { type RefObject } from 'react';
export declare function isImeComposing(event: {
    isComposing?: boolean;
    keyCode?: number;
    nativeEvent?: KeyboardEvent;
}): boolean;
export declare function supportsPopover(): boolean;
export declare function supportsPopoverHint(): boolean;
export declare function supportsAnchorPositioning(): boolean;
export declare function supportsDialogClosedBy(): boolean;
export declare function supportsFieldSizing(): boolean;
export declare function canTransitionDisplay(): boolean;
export declare function supportsTopLayerExit(): boolean;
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
export declare function useModalDialog({ open, onClose, closeOnBackdrop, closeOnEsc, fullViewport, }: UseModalDialogOptions): UseModalDialogResult;
export declare function handleRovingKeyDown(event: React.KeyboardEvent<HTMLElement>, container: HTMLElement | null, itemSelector: string, options?: {
    orientation?: 'horizontal' | 'vertical' | 'both';
    loop?: boolean;
    onSelectFocused?: (el: HTMLElement) => void;
}): boolean;
export declare function copyTextToClipboard(text: string): Promise<boolean>;
export declare function announceToScreenReader(message: string, priority?: 'normal' | 'high'): void;
export declare function isLightHexColor(hex: string): boolean;
