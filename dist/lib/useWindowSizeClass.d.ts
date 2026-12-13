import { type RefObject } from 'react';
/**
 * Android Material 3 Window Size Classes:
 * - compact:  width < 600px  (手机、Tokeny 右侧嵌入预览窗 360~560px)
 * - medium:   600px ~ 839px  (平板竖屏、折叠屏、桌面半屏分栏)
 * - expanded: width >= 840px (平板横屏、桌面宽屏)
 */
export type WindowWidthClass = 'compact' | 'medium' | 'expanded';
export interface WindowBreakpoints {
    medium?: number;
    expanded?: number;
}
export declare const WINDOW_BREAKPOINTS: {
    readonly medium: 600;
    readonly expanded: 840;
};
export declare function classifyWidth(width: number, breakpoints?: WindowBreakpoints): WindowWidthClass;
export interface WindowSizeInfo {
    width: number;
    widthClass: WindowWidthClass;
    isCompact: boolean;
    isMedium: boolean;
    isExpanded: boolean;
}
/**
 * 响应视口尺寸变化的 Material 3 WindowSizeClass Hook。
 * 若外层 ThemeProvider 设置了 `viewportOverride`，则优先使用覆写值（便于多端模拟器预览）。
 */
export declare function useWindowSizeClass(breakpoints?: WindowBreakpoints): WindowSizeInfo;
/**
 * 容器级自适应 Hook（基于 ResizeObserver）：
 * 专为嵌入 Tokeny 桌面端/侧栏预览或分栏容器设计，即使外层浏览器宽 1920px，
 * 只要当前容器只有 460px 宽，也能精准识别为 `compact`。
 */
export declare function useContainerSizeClass(ref: RefObject<HTMLElement | null>, fallbackToWindow?: boolean, breakpoints?: WindowBreakpoints): WindowSizeInfo;
