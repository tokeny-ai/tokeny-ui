import { type HTMLAttributes } from 'react';
import { type BorderStylePreset, type BrandPresetKey, type DensityPreset, type ElevationPreset, type FontPreset, type MotionPreset, type RadiusPreset, type SurfacePresetKey, type ThemeConfig, type ThemePresetKey } from '../lib/themeSystem';
import type { BrandTokens, Size, ThemeMode } from '../lib/types';
import type { WindowWidthClass } from '../lib/useWindowSizeClass';
export interface ThemeContextValue {
    theme: ThemeMode;
    resolvedTheme: 'light' | 'dark';
    size: Size;
    brandPreset: BrandPresetKey;
    viewportOverride?: WindowWidthClass;
    /** 当前生效的完整主题配置（含主题色、表面色板、圆角、边距密度、边框、质感、字体、动效） */
    config: ThemeConfig;
    /** 若外层 ThemeProvider 传入 onConfigChange，则支持任意子组件（如 ThemeCustomizer）直接更新主题 */
    updateConfig?: (patch: Partial<ThemeConfig>) => void;
    setConfig?: (next: ThemeConfig) => void;
}
export declare function useTokenyTheme(): ThemeContextValue;
export interface ThemeProviderProps extends HTMLAttributes<HTMLDivElement> {
    /** 统一主题配置对象（可与 usePersistedTheme / ThemeCustomizer 无缝联动） */
    config?: Partial<ThemeConfig>;
    /** 主题配置变更回调（传入后，子树内 <ThemeCustomizer /> 自动绑定生效） */
    onConfigChange?: (next: ThemeConfig) => void;
    /** 一键应用完整风格预设（tokeny / linear / paper / blueprint / cloud） */
    themePreset?: ThemePresetKey;
    theme?: ThemeMode;
    size?: Size;
    brandPreset?: BrandPresetKey;
    /** 任意合法 #HEX 自定义主题强调色（自动推算浅/深双套和谐色阶） */
    accentHex?: string;
    brandTokens?: Partial<BrandTokens>;
    surface?: SurfacePresetKey;
    radius?: RadiusPreset;
    density?: DensityPreset;
    borderStyle?: BorderStylePreset;
    elevation?: ElevationPreset;
    font?: FontPreset;
    motion?: MotionPreset;
    /** 可选覆写响应式尺寸阶梯（compact/medium/expanded），用于嵌入预览或多端模拟器 */
    viewportOverride?: WindowWidthClass;
    syncDocument?: boolean;
}
export declare function ThemeProvider({ config: configProp, onConfigChange, themePreset, theme: themeProp, size: sizeProp, brandPreset: brandPresetProp, accentHex: accentHexProp, brandTokens, surface: surfaceProp, radius: radiusProp, density: densityProp, borderStyle: borderStyleProp, elevation: elevationProp, font: fontProp, motion: motionProp, viewportOverride: viewportOverrideProp, syncDocument, className, style, children, ...props }: ThemeProviderProps): import("react").JSX.Element;
