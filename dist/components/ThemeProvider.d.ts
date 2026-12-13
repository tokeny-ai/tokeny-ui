import { type HTMLAttributes } from 'react';
import { BRAND_PRESETS, type BrandTokens, type Size, type ThemeMode } from '../lib/types';
import type { WindowWidthClass } from '../lib/useWindowSizeClass';
interface ThemeContextValue {
    theme: ThemeMode;
    resolvedTheme: 'light' | 'dark';
    size: Size;
    brandPreset?: keyof typeof BRAND_PRESETS;
    viewportOverride?: WindowWidthClass;
}
export declare function useTokenyTheme(): ThemeContextValue;
export interface ThemeProviderProps extends HTMLAttributes<HTMLDivElement> {
    theme?: ThemeMode;
    size?: Size;
    brandPreset?: keyof typeof BRAND_PRESETS;
    brandTokens?: Partial<BrandTokens>;
    /** 可选覆写响应式尺寸阶梯（compact/medium/expanded），用于嵌入预览或多端模拟器 */
    viewportOverride?: WindowWidthClass;
    syncDocument?: boolean;
}
export declare function ThemeProvider({ theme: themeProp, size: sizeProp, brandPreset: brandPresetProp, brandTokens, viewportOverride: viewportOverrideProp, syncDocument, className, style, children, ...props }: ThemeProviderProps): import("react").JSX.Element;
export {};
