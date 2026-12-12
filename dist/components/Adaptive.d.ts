import { type ReactNode } from 'react';
import { type WindowWidthClass } from '../lib/useWindowSizeClass';
import { type DialogSize } from './Overlay';
export interface AdaptiveNavItem {
    id: string;
    label: string;
    shortLabel?: string;
    icon: ReactNode;
    badge?: ReactNode;
    disabled?: boolean;
    /** 是否显示在移动端底部导航栏（默认前 4~5 项） */
    showInBottomBar?: boolean;
    testId?: string;
}
export interface BottomNavigationBarProps {
    items: AdaptiveNavItem[];
    activeId: string;
    onChange: (id: string) => void;
    className?: string;
}
export declare function BottomNavigationBar({ items, activeId, onChange, className, }: BottomNavigationBarProps): import("react").JSX.Element;
export interface NavigationRailProps {
    items: AdaptiveNavItem[];
    activeId: string;
    onChange: (id: string) => void;
    header?: ReactNode;
    fab?: ReactNode;
    footer?: ReactNode;
    className?: string;
}
export declare function NavigationRail({ items, activeId, onChange, header, fab, footer, className, }: NavigationRailProps): import("react").JSX.Element;
export interface BottomSheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title?: ReactNode;
    description?: ReactNode;
    footer?: ReactNode;
    children: ReactNode;
    /** 允许顶部把手下拉关闭（默认 true） */
    dismissible?: boolean;
    bodyClassName?: string;
    className?: string;
    testId?: string;
}
export declare function BottomSheet({ open, onOpenChange, title, description, footer, children, dismissible, bodyClassName, className, testId, }: BottomSheetProps): import("react").ReactPortal | null;
export interface AdaptiveSheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title?: ReactNode;
    description?: ReactNode;
    size?: DialogSize;
    footer?: ReactNode;
    children: ReactNode;
    bodyClassName?: string;
    className?: string;
    testId?: string;
}
export declare function AdaptiveSheet({ open, onOpenChange, title, description, size, footer, children, bodyClassName, className, testId, }: AdaptiveSheetProps): import("react").JSX.Element;
export interface AdaptiveNavigationShellProps {
    brand: ReactNode;
    compactBrand?: ReactNode;
    items: AdaptiveNavItem[];
    activeId: string;
    onChange: (id: string) => void;
    createLabel?: string;
    onCreate?: () => void;
    topbarLeft?: ReactNode;
    topbarRight?: ReactNode;
    /** 侧栏额外内容（如分组树、文件夹列表） */
    sidebarExtra?: ReactNode;
    /** 侧栏底部（如 SpaceSwitcher） */
    sidebarFooter?: ReactNode;
    /** 强制指定布局模式（默认按容器 ResizeObserver 自动判断） */
    forceWidthClass?: WindowWidthClass;
    children: ReactNode;
    className?: string;
}
export declare function AdaptiveNavigationShell({ brand, compactBrand, items, activeId, onChange, createLabel, onCreate, topbarLeft, topbarRight, sidebarExtra, sidebarFooter, forceWidthClass, children, className, }: AdaptiveNavigationShellProps): import("react").JSX.Element;
