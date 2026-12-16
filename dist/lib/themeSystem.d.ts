import { BRAND_PRESETS, type BrandTokens, type Size, type ThemeMode } from './types';
export type BrandPresetKey = keyof typeof BRAND_PRESETS;
export type SurfacePresetKey = 'neutral' | 'studio' | 'zinc' | 'stone' | 'midnight';
export type RadiusPreset = 'none' | 'sm' | 'md' | 'lg' | 'xl';
export type DensityPreset = 'compact' | 'comfortable' | 'spacious';
export type BorderStylePreset = 'subtle' | 'default' | 'strong';
export type ElevationPreset = 'flat' | 'soft';
export type FontPreset = 'sans' | 'system' | 'mono';
export type MotionPreset = 'default' | 'snappy' | 'reduced';
export type ThemePresetKey = 'tokeny' | 'linear' | 'paper' | 'blueprint' | 'cloud';
export type SurfaceOverrideKey = 'canvas' | 'surface' | 'subtle' | 'muted' | 'border' | 'fg';
export interface SurfaceColorOverrides {
    light?: Partial<Record<SurfaceOverrideKey, string>>;
    dark?: Partial<Record<SurfaceOverrideKey, string>>;
}
export interface ThemeConfig {
    /** 可选主题名称（用于导出文件名与配置文件元信息） */
    name?: string;
    mode: ThemeMode;
    brandPreset: BrandPresetKey;
    /** 可选自定义 #HEX 主题色，传入后自动推算浅色与深色全套高对比度品牌色阶 */
    accentHex?: string;
    surface: SurfacePresetKey;
    /** 可选：针对浅色/深色单独覆写画布、卡片、填充控件、边框、主文字等 #HEX 色值 */
    surfaceOverrides?: SurfaceColorOverrides;
    radius: RadiusPreset;
    /** 可选：精细自定义基准圆角（0–16px），设置后按阶梯比例覆盖 radius 预设 */
    customRadiusPx?: number;
    density: DensityPreset;
    /** 可选：精细自定义标准控件高度（26–42px），自动推算 SM / MD / LG 高度 */
    customControlHeightPx?: number;
    /** 可选：精细自定义卡片内边距（8–28px） */
    customCardPaddingPx?: number;
    borderStyle: BorderStylePreset;
    elevation: ElevationPreset;
    font: FontPreset;
    /** 可选：自定义 CSS font-family 字体栈，设置后覆盖 font 预设 */
    customFontFamily?: string;
    motion: MotionPreset;
    size: Size;
}
export interface ThemeExportMeta {
    name?: string;
    description?: string;
}
export interface ThemeConfigFilePayload {
    $schema: string;
    schemaVersion: 1;
    generator: string;
    name: string;
    description?: string;
    exportedAt: string;
    config: ThemeConfig;
    tokens: {
        light: Record<string, string>;
        dark: Record<string, string>;
    };
}
export declare const DEFAULT_THEME_CONFIG: ThemeConfig;
export interface SurfacePalette {
    canvas: string;
    surface: string;
    subtle: string;
    elevated: string;
    muted: string;
    border: string;
    borderSubtle: string;
    borderStrong: string;
    fg: string;
    fgSecondary: string;
    fgMuted: string;
    fgDim: string;
}
export interface SurfacePresetDef {
    label: string;
    description: string;
    light: SurfacePalette;
    dark: SurfacePalette;
}
export declare const SURFACE_PRESETS: Record<SurfacePresetKey, SurfacePresetDef>;
export interface RadiusScaleDef {
    label: string;
    px: string;
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
}
export declare const RADIUS_PRESETS: Record<RadiusPreset, RadiusScaleDef>;
export interface DensityScaleDef {
    label: string;
    description: string;
    controlSm: string;
    controlMd: string;
    controlLg: string;
    padCard: string;
    padPanel: string;
    gapSection: string;
    gapInline: string;
}
export declare const DENSITY_PRESETS: Record<DensityPreset, DensityScaleDef>;
export declare const FONT_PRESETS: Record<FontPreset, {
    label: string;
    stack: string;
}>;
export interface NamedThemePreset {
    id: ThemePresetKey;
    label: string;
    tagline: string;
    config: Partial<ThemeConfig>;
}
export declare const THEME_PRESETS: Record<ThemePresetKey, NamedThemePreset>;
export declare function hexToRgbTriplet(hex: string): string | null;
export declare function rgbTripletToHex(triplet: string): string;
/**
 * 计算两个 RGB 三元组（如 `"22 93 255"` 与 `"255 255 255"`）的 WCAG 2.1 对比度比值（1–21）。
 */
export declare function getContrastRatio(fgTriplet: string, bgTriplet: string): number;
export interface GeneratedBrandPalette extends BrandTokens {
    brandFg: string;
    dark: NonNullable<BrandTokens['dark']> & {
        brandFg: string;
    };
}
/**
 * 根据任意合法 #HEX 颜色自动推算浅色与深色双套高对比度品牌 Token。
 */
export declare function generateBrandPaletteFromHex(hex: string): GeneratedBrandPalette | null;
export declare function resolveThemeCssVars(config: Partial<ThemeConfig>, resolvedMode: 'light' | 'dark', brandTokensOverride?: Partial<BrandTokens>): Record<string, string>;
export declare function slugifyThemeFilename(name?: string): string;
/**
 * 将 ThemeConfig 导出为可直接粘贴进任意项目全局样式表的 CSS Variables 文件内容。
 */
export declare function formatThemeCss(config: Partial<ThemeConfig>, meta?: ThemeExportMeta): string;
/**
 * 将 ThemeConfig 导出为带元信息与双主题令牌快照的 JSON 配置文件（支持重新导入主题编辑器）。
 */
export declare function formatThemeJson(config: Partial<ThemeConfig>, meta?: ThemeExportMeta): string;
/**
 * 将 ThemeConfig 导出为强类型 TypeScript 配置文件，可直接传入 <ThemeProvider config={themeConfig} />。
 */
export declare function formatThemeTs(config: Partial<ThemeConfig>, meta?: ThemeExportMeta): string;
/**
 * 安全解析导出的 tokeny-theme.json 文件或裸 ThemeConfig JSON 文本。
 */
export declare function parseThemeConfigFile(raw: string): {
    ok: true;
    config: ThemeConfig;
    name?: string;
} | {
    ok: false;
    error: string;
};
/**
 * 浏览器端触发主题配置文件下载（.json / .css / .ts）。
 */
export declare function downloadThemeFile(content: string, filename: string, mimeType?: string): void;
export declare function usePersistedTheme(storageKey?: string, initialOverrides?: Partial<ThemeConfig>): {
    config: ThemeConfig;
    setConfig: import("react").Dispatch<import("react").SetStateAction<ThemeConfig>>;
    updateConfig: (patch: Partial<ThemeConfig>) => void;
    applyPreset: (presetId: ThemePresetKey) => void;
    resetConfig: () => void;
};
