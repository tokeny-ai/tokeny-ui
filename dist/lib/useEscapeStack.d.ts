/**
 * Coordinates Escape-key handling across nested modals, drawers, popovers, and context menus.
 * Higher priority (or later registration at equal priority) consumes Escape first so inner menus
 * close without dismissing outer dialogs.
 */
export declare function useEscapeStack(active: boolean, onEscape: () => void, priority?: number): void;
