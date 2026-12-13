import { type ReactNode } from 'react';
import type { Tone } from '../lib/types';
import { type WindowBreakpoints, type WindowWidthClass } from '../lib/useWindowSizeClass';
import { type DialogSize } from './Overlay';
export interface AdaptiveNavItem {
    id: string;
    label: string;
    shortLabel?: string;
    icon: ReactNode;
    badge?: ReactNode;
    /** 角标语义色调（如 danger 用于风险/阻塞计数，默认 brand） */
    badgeTone?: Tone;
    /** 侧栏分组标题（同名分组在完整侧栏自动聚合展示标题，在导航轨自动插入细分隔线） */
    group?: string;
    disabled?: boolean;
    /** 动作型导航项：点击执行回调（如打开设置/密钥弹窗），不切换 activeId 并自动关闭抽屉 */
    onClick?: () => void;
    /** 是否显示在移动端底部导航栏（默认 true；超出上限时自动收入“更多”抽屉） */
    showInBottomBar?: boolean;
    /** 是否显示在 76px 导航轨（平板竖屏与桌面折叠态，默认 true） */
    showInRail?: boolean;
    testId?: string;
}
export interface BottomNavigationBarProps {
    items: AdaptiveNavItem[];
    activeId: string;
    onChange: (id: string) => void;
    /** 底部栏最多展示入口数（含“更多”溢出按钮，默认 5） */
    maxVisible?: number;
    /** 超出 maxVisible 时自动展示“更多”按钮并触发此回调（通常用于打开侧滑抽屉） */
    onOverflowClick?: () => void;
    overflowLabel?: string;
    className?: string;
}
export declare function BottomNavigationBar({ items, activeId, onChange, maxVisible, onOverflowClick, overflowLabel, className, }: BottomNavigationBarProps): import("react").JSX.Element;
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
export type BottomSheetHeight = 'auto' | 'half' | 'full';
export interface BottomSheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title?: ReactNode;
    description?: ReactNode;
    /** 标题栏右侧扩展操作（如筛选面板的“重置”按钮） */
    headerExtra?: ReactNode;
    footer?: ReactNode;
    children: ReactNode;
    /** 高度预设：auto 内容自适应 / half 半屏 56dvh / full 近似全屏 88dvh */
    height?: BottomSheetHeight;
    /** 允许顶部把手/标题区下拉关闭与遮罩/Esc 关闭（默认 true） */
    dismissible?: boolean;
    bodyClassName?: string;
    className?: string;
    testId?: string;
}
export declare function BottomSheet({ open, onOpenChange, title, description, headerExtra, footer, children, height, dismissible, bodyClassName, className, testId, }: BottomSheetProps): import("react").JSX.Element | null;
export interface AdaptiveSheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title?: ReactNode;
    description?: ReactNode;
    headerExtra?: ReactNode;
    size?: DialogSize;
    tone?: 'default' | 'warning' | 'danger';
    /** 呈现形态：auto 按视口切换 / sheet 强制底部抽屉 / dialog 强制居中弹窗 */
    presentation?: 'auto' | 'sheet' | 'dialog';
    /** BottomSheet 模式下的高度预设 */
    height?: BottomSheetHeight;
    /** 是否允许遮罩/Esc/下拉关闭（默认 true） */
    dismissible?: boolean;
    footer?: ReactNode;
    children: ReactNode;
    bodyClassName?: string;
    className?: string;
    testId?: string;
}
export declare function AdaptiveSheet({ open, onOpenChange, title, description, headerExtra, size, tone, presentation, height, dismissible, footer, children, bodyClassName, className, testId, }: AdaptiveSheetProps): import("react").JSX.Element;
export interface AdaptiveShellRenderContext {
    widthClass: WindowWidthClass;
    collapsed: boolean;
    closeDrawer: () => void;
}
export type AdaptiveShellSlot = ReactNode | ((ctx: AdaptiveShellRenderContext) => ReactNode);
export interface AdaptiveNavigationShellProps {
    brand: ReactNode;
    compactBrand?: ReactNode;
    items: AdaptiveNavItem[];
    activeId: string;
    onChange: (id: string) => void;
    createLabel?: string;
    onCreate?: () => void;
    /** 新建主按钮加载态 */
    createLoading?: boolean;
    /** 新建主按钮禁用态 */
    createDisabled?: boolean;
    /** 自定义创建区插槽（如模板下拉 Split Button），传值后替换默认新建按钮 */
    createSlot?: AdaptiveShellSlot;
    /** 移动端创建入口位置：fab 右下悬浮（默认）/ topbar 顶栏按钮 / none 隐藏 */
    compactCreatePlacement?: 'fab' | 'topbar' | 'none';
    /** 自定义容器尺寸断点（默认 medium: 600, expanded: 840；对齐 Tailwind lg 可设 expanded: 1024） */
    breakpoints?: WindowBreakpoints;
    /** 允许桌面端在 240px 侧栏与 76px 导航轨之间收起/展开 */
    collapsible?: boolean;
    /** 受控桌面侧栏收起态 */
    collapsed?: boolean;
    /** 非受控桌面侧栏初始收起态 */
    defaultCollapsed?: boolean;
    onCollapsedChange?: (collapsed: boolean) => void;
    /** 受控侧滑抽屉开关（compact / medium 模式） */
    drawerOpen?: boolean;
    onDrawerOpenChange?: (open: boolean) => void;
    /** 侧滑导航抽屉定位范围：container 贴合壳层容器内部滑出（默认，适配嵌入式分栏与全屏移动端）/ viewport 浏览器顶层视口 */
    drawerScope?: 'container' | 'viewport';
    topbarLeft?: ReactNode;
    topbarRight?: ReactNode;
    /** 侧栏额外内容（如分组树、文件夹列表），支持 render prop 获取 closeDrawer */
    sidebarExtra?: AdaptiveShellSlot;
    /** 完整侧栏与抽屉底部（如 SpaceSwitcher），支持 render prop 获取 closeDrawer */
    sidebarFooter?: AdaptiveShellSlot;
    /** 76px 导航轨底部插槽（如 SpaceSwitcher compact），用于 medium 与桌面收起态 */
    railFooter?: ReactNode;
    /** 强制指定布局模式（默认按容器 ResizeObserver 自动判断） */
    forceWidthClass?: WindowWidthClass;
    children: ReactNode;
    className?: string;
}
export declare function AdaptiveNavigationShell({ brand, compactBrand, items, activeId, onChange, createLabel, onCreate, createLoading, createDisabled, createSlot, compactCreatePlacement, breakpoints, collapsible, collapsed: collapsedProp, defaultCollapsed, onCollapsedChange, drawerOpen: drawerOpenProp, onDrawerOpenChange, drawerScope, topbarLeft, topbarRight, sidebarExtra, sidebarFooter, railFooter, forceWidthClass, children, className, }: AdaptiveNavigationShellProps): import("react").JSX.Element;
