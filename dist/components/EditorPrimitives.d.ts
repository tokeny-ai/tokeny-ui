import { type Dispatch, type ReactNode, type RefObject, type SetStateAction } from 'react';
export declare const DEFAULT_ZOOM_STEPS: number[];
export declare const DEFAULT_ZOOM_PRESETS: number[];
export declare function clampZoom(zoom: number, min?: number, max?: number): number;
export declare function stepZoom(current: number, dir: -1 | 1, steps?: number[]): number;
export declare function useWheelZoom(containerRef: RefObject<HTMLElement | null>, setZoom: Dispatch<SetStateAction<number>>, options?: {
    min?: number;
    max?: number;
    enabled?: boolean;
}): void;
export interface ZoomControlBarProps {
    zoom: number;
    onChange: (nextZoom: number) => void;
    min?: number;
    max?: number;
    presets?: number[];
    onFitWidth?: () => void;
    onFitPage?: () => void;
    compact?: boolean;
    className?: string;
}
export declare function ZoomControlBar({ zoom, onChange, min, max, presets, onFitWidth, onFitPage, compact, className, }: ZoomControlBarProps): import("react").JSX.Element;
export interface EditorStatusBarProps {
    left?: ReactNode;
    center?: ReactNode;
    right?: ReactNode;
    className?: string;
}
export declare function EditorStatusBar({ left, center, right, className }: EditorStatusBarProps): import("react").JSX.Element;
export interface StatusBarItemProps {
    icon?: ReactNode;
    children: ReactNode;
    active?: boolean;
    onClick?: () => void;
    title?: string;
    className?: string;
}
export declare function StatusBarItem({ icon, children, active, onClick, title, className }: StatusBarItemProps): import("react").JSX.Element;
export type ProSliderTrackStyle = 'default' | 'temperature' | 'tint' | 'saturation' | 'exposure' | 'hue';
export interface ProSliderProps {
    label: string;
    value: number;
    min: number;
    max: number;
    step?: number;
    defaultValue?: number;
    unit?: string;
    decimals?: number;
    trackStyle?: ProSliderTrackStyle;
    disabled?: boolean;
    formatValue?: (v: number) => string;
    onChange: (value: number) => void;
    onCommit?: (value: number) => void;
    className?: string;
}
export declare function ProSlider({ label, value, min, max, step, defaultValue, unit, decimals, trackStyle, disabled, formatValue, onChange, onCommit, className, }: ProSliderProps): import("react").JSX.Element;
export interface FindBarProps {
    open: boolean;
    query: string;
    onQueryChange: (next: string) => void;
    totalMatches: number;
    activeIndex: number;
    onPrev: () => void;
    onNext: () => void;
    onClose: () => void;
    placeholder?: string;
    caseSensitive?: boolean;
    onToggleCaseSensitive?: () => void;
    testId?: string;
    inputTestId?: string;
    counterTestId?: string;
    className?: string;
}
export declare function FindBar({ open, query, onQueryChange, totalMatches, activeIndex, onPrev, onNext, onClose, placeholder, caseSensitive, onToggleCaseSensitive, testId, inputTestId, counterTestId, className, }: FindBarProps): import("react").JSX.Element | null;
export interface ShortcutEntry {
    keys: string[];
    label: string;
    separator?: string;
}
export interface ShortcutCategory {
    title: string;
    items: ShortcutEntry[];
}
export interface ShortcutsModalProps {
    open: boolean;
    onClose: () => void;
    title?: string;
    description?: string;
    categories: ShortcutCategory[];
    headerExtra?: ReactNode;
}
export declare function ShortcutsModal({ open, onClose, title, description, categories, headerExtra, }: ShortcutsModalProps): import("react").JSX.Element;
export interface PropertySectionProps {
    title: string;
    icon?: ReactNode;
    extra?: ReactNode;
    defaultOpen?: boolean;
    collapsible?: boolean;
    children: ReactNode;
    className?: string;
}
export declare function PropertySection({ title, icon, extra, defaultOpen, collapsible, children, className, }: PropertySectionProps): import("react").JSX.Element;
export interface PropertyRowProps {
    label: string;
    children: ReactNode;
    className?: string;
}
export declare function PropertyRow({ label, children, className }: PropertyRowProps): import("react").JSX.Element;
export interface LayerItem {
    id: string;
    name: string;
    type?: string;
    icon?: ReactNode;
    thumbnail?: ReactNode;
    visible?: boolean;
    locked?: boolean;
    meta?: string;
    children?: LayerItem[];
}
export interface LayerTreeProps {
    items: LayerItem[];
    selectedIds: string[];
    onSelect: (ids: string[]) => void;
    onToggleVisible?: (id: string) => void;
    onToggleLock?: (id: string) => void;
    onReorder?: (dragId: string, targetId: string) => void;
    onContextMenu?: (event: React.MouseEvent, item: LayerItem) => void;
    searchable?: boolean;
    filterOptions?: Array<{
        value: string;
        label: string;
    }>;
    emptyText?: string;
    className?: string;
}
export declare function LayerTree({ items, selectedIds, onSelect, onToggleVisible, onToggleLock, onReorder, onContextMenu, searchable, filterOptions, emptyText, className, }: LayerTreeProps): import("react").JSX.Element;
