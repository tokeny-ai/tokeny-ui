import { useEffect, useState, type RefObject } from 'react';
import { useTokenyTheme } from '../components/ThemeProvider';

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

export const WINDOW_BREAKPOINTS = {
  medium: 600,
  expanded: 840,
} as const;

export function classifyWidth(width: number, breakpoints?: WindowBreakpoints): WindowWidthClass {
  const medium = breakpoints?.medium ?? WINDOW_BREAKPOINTS.medium;
  const expanded = breakpoints?.expanded ?? WINDOW_BREAKPOINTS.expanded;
  if (width < medium) return 'compact';
  if (width < expanded) return 'medium';
  return 'expanded';
}

export interface WindowSizeInfo {
  width: number;
  widthClass: WindowWidthClass;
  isCompact: boolean;
  isMedium: boolean;
  isExpanded: boolean;
}

function buildInfo(
  width: number,
  override?: WindowWidthClass,
  breakpoints?: WindowBreakpoints,
): WindowSizeInfo {
  const widthClass = override ?? classifyWidth(width, breakpoints);
  return {
    width,
    widthClass,
    isCompact: widthClass === 'compact',
    isMedium: widthClass === 'medium',
    isExpanded: widthClass === 'expanded',
  };
}

/**
 * 响应视口尺寸变化的 Material 3 WindowSizeClass Hook。
 * 若外层 ThemeProvider 设置了 `viewportOverride`，则优先使用覆写值（便于多端模拟器预览）。
 */
export function useWindowSizeClass(breakpoints?: WindowBreakpoints): WindowSizeInfo {
  const { viewportOverride } = useTokenyTheme();
  const [width, setWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280,
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let raf = 0;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setWidth(window.innerWidth));
    };
    setWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return buildInfo(width, viewportOverride, breakpoints);
}

/**
 * 容器级自适应 Hook（基于 ResizeObserver）：
 * 专为嵌入 Tokeny 桌面端/侧栏预览或分栏容器设计，即使外层浏览器宽 1920px，
 * 只要当前容器只有 460px 宽，也能精准识别为 `compact`。
 */
export function useContainerSizeClass(
  ref: RefObject<HTMLElement | null>,
  fallbackToWindow = true,
  breakpoints?: WindowBreakpoints,
): WindowSizeInfo {
  const { viewportOverride } = useTokenyTheme();
  const [width, setWidth] = useState<number>(() =>
    typeof window !== 'undefined' && fallbackToWindow ? window.innerWidth : 1280,
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const measure = () => {
      const next = Math.round(el.getBoundingClientRect().width);
      if (next > 0) setWidth(next);
    };
    measure();
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.round(entry.contentRect.width);
        if (w > 0) setWidth(w);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);

  return buildInfo(width, viewportOverride, breakpoints);
}
