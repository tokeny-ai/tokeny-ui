import { useCallback, useEffect, useState } from 'react';
import { BRAND_PRESETS, type BrandTokens, type Size, type ThemeMode } from './types';

/* ─────────────────────────────────────────────────────────────────────────────
 * @tokeny/ui Theme System
 *
 * Full multi-dimensional design-token engine:
 *   - Color Mode (light / dark / system)
 *   - Brand Accent (5 calibrated presets + arbitrary #HEX auto Light/Dark palette)
 *   - Neutral Surface Palette (studio / zinc / stone / midnight)
 *   - Border Radius Scale (none 0px / sm 4px / md 8px / lg 12px / xl 14px)
 *   - Density & Spacing Scale (compact / comfortable / spacious)
 *   - Border Contrast (subtle / default / strong)
 *   - Surface Elevation (flat / soft)
 *   - Typography Stack (sans / system / mono)
 *   - Motion Curve Speed (default / snappy / reduced)
 * ───────────────────────────────────────────────────────────────────────────── */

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

export const DEFAULT_THEME_CONFIG: ThemeConfig = {
  mode: 'light',
  brandPreset: 'blue',
  surface: 'neutral',
  radius: 'sm',
  density: 'comfortable',
  borderStyle: 'default',
  elevation: 'flat',
  font: 'sans',
  motion: 'default',
  size: 'md',
};

/* ---------- 1. Neutral Surface Palettes (Light + 5-tier Dark) ---------- */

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

export const SURFACE_PRESETS: Record<SurfacePresetKey, SurfacePresetDef> = {
  neutral: {
    label: '纯净炭黑',
    description: '纯白画布 · 零偏色炭黑（默认）',
    light: {
      canvas: '255 255 255',
      surface: '255 255 255',
      subtle: '247 248 250',
      elevated: '255 255 255',
      muted: '242 243 245',
      borderSubtle: '242 243 245',
      border: '229 230 235',
      borderStrong: '201 205 212',
      fg: '29 33 41',
      fgSecondary: '78 89 105',
      fgMuted: '134 144 156',
      fgDim: '169 174 184',
    },
    dark: {
      canvas: '23 23 26',
      surface: '35 35 36',
      subtle: '42 42 43',
      elevated: '55 55 57',
      muted: '46 46 48',
      borderSubtle: '40 40 42',
      border: '51 51 53',
      borderStrong: '72 72 73',
      fg: '242 243 245',
      fgSecondary: '197 197 199',
      fgMuted: '146 146 149',
      fgDim: '112 112 116',
    },
  },
  studio: {
    label: '蓝黑曜石',
    description: '暖瓷白 · 蓝黑曜石',
    light: {
      canvas: '246 246 243',
      surface: '255 255 255',
      subtle: '249 249 247',
      elevated: '255 255 255',
      muted: '241 242 246',
      borderSubtle: '236 237 241',
      border: '226 228 233',
      borderStrong: '200 205 216',
      fg: '15 20 32',
      fgSecondary: '52 62 82',
      fgMuted: '102 112 133',
      fgDim: '148 158 175',
    },
    dark: {
      canvas: '10 12 18',
      surface: '18 22 33',
      subtle: '26 32 46',
      elevated: '30 37 54',
      muted: '40 49 71',
      borderSubtle: '34 42 62',
      border: '48 59 84',
      borderStrong: '72 87 120',
      fg: '244 246 251',
      fgSecondary: '203 213 229',
      fgMuted: '148 163 188',
      fgDim: '112 126 154',
    },
  },
  zinc: {
    label: '极简碳灰',
    description: '纯粹中性灰 · 碳黑（Linear / Vercel）',
    light: {
      canvas: '250 250 250',
      surface: '255 255 255',
      subtle: '244 244 245',
      elevated: '255 255 255',
      muted: '236 236 240',
      borderSubtle: '236 236 240',
      border: '228 228 231',
      borderStrong: '198 198 206',
      fg: '9 9 11',
      fgSecondary: '63 63 70',
      fgMuted: '113 113 122',
      fgDim: '161 161 170',
    },
    dark: {
      canvas: '9 9 11',
      surface: '17 17 20',
      subtle: '24 24 27',
      elevated: '29 29 33',
      muted: '39 39 42',
      borderSubtle: '32 32 36',
      border: '44 44 50',
      borderStrong: '68 68 78',
      fg: '250 250 250',
      fgSecondary: '212 212 216',
      fgMuted: '161 161 170',
      fgDim: '113 113 122',
    },
  },
  stone: {
    label: '温润纸感',
    description: '米白书纸 · 暖棕深空（阅读/写作）',
    light: {
      canvas: '247 244 238',
      surface: '255 254 250',
      subtle: '242 238 231',
      elevated: '255 254 250',
      muted: '234 229 220',
      borderSubtle: '235 230 222',
      border: '222 216 206',
      borderStrong: '196 188 176',
      fg: '28 25 23',
      fgSecondary: '68 64 60',
      fgMuted: '120 113 108',
      fgDim: '160 153 146',
    },
    dark: {
      canvas: '18 16 14',
      surface: '27 24 22',
      subtle: '36 32 29',
      elevated: '42 37 33',
      muted: '54 48 43',
      borderSubtle: '44 39 35',
      border: '60 54 48',
      borderStrong: '88 79 70',
      fg: '246 244 240',
      fgSecondary: '214 209 202',
      fgMuted: '168 160 150',
      fgDim: '124 117 109',
    },
  },
  midnight: {
    label: '深海蓝图',
    description: '冷冰蓝白 · 深海午夜（数据/金融）',
    light: {
      canvas: '241 245 251',
      surface: '255 255 255',
      subtle: '246 249 253',
      elevated: '255 255 255',
      muted: '231 238 248',
      borderSubtle: '226 234 246',
      border: '211 222 238',
      borderStrong: '180 196 220',
      fg: '11 22 44',
      fgSecondary: '45 64 96',
      fgMuted: '94 114 146',
      fgDim: '138 156 184',
    },
    dark: {
      canvas: '7 13 26',
      surface: '13 23 42',
      subtle: '19 32 57',
      elevated: '24 40 69',
      muted: '33 53 88',
      borderSubtle: '26 42 72',
      border: '38 59 96',
      borderStrong: '60 88 136',
      fg: '241 246 255',
      fgSecondary: '196 212 236',
      fgMuted: '139 162 196',
      fgDim: '98 122 158',
    },
  },
};

/* ---------- 2. Border Radius Scale ---------- */

export interface RadiusScaleDef {
  label: string;
  px: string;
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
}

export const RADIUS_PRESETS: Record<RadiusPreset, RadiusScaleDef> = {
  none: { label: '直角', px: '0px', xs: '0px', sm: '0px', md: '0px', lg: '0px', xl: '0px' },
  sm: { label: '利落', px: '4px', xs: '2px', sm: '2px', md: '4px', lg: '6px', xl: '8px' },
  md: { label: '标准', px: '6px', xs: '3px', sm: '4px', md: '6px', lg: '8px', xl: '12px' },
  lg: { label: '圆润', px: '8px', xs: '4px', sm: '6px', md: '8px', lg: '12px', xl: '16px' },
  xl: { label: '柔角', px: '12px', xs: '6px', sm: '8px', md: '12px', lg: '16px', xl: '20px' },
};

/* ---------- 3. Density & Spacing Scale ---------- */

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

export const DENSITY_PRESETS: Record<DensityPreset, DensityScaleDef> = {
  compact: {
    label: '紧凑',
    description: '高密度工作台（24 / 28 / 32px）',
    controlSm: '24px',
    controlMd: '28px',
    controlLg: '32px',
    padCard: '12px',
    padPanel: '16px',
    gapSection: '12px',
    gapInline: '6px',
  },
  comfortable: {
    label: '标准',
    description: '利落平衡（28 / 32 / 36px）',
    controlSm: '28px',
    controlMd: '32px',
    controlLg: '36px',
    padCard: '16px',
    padPanel: '20px',
    gapSection: '16px',
    gapInline: '8px',
  },
  spacious: {
    label: '宽松',
    description: '舒朗呼吸感（32 / 36 / 42px）',
    controlSm: '32px',
    controlMd: '36px',
    controlLg: '42px',
    padCard: '20px',
    padPanel: '24px',
    gapSection: '20px',
    gapInline: '10px',
  },
};

/* ---------- 4. Font Presets ---------- */

export const FONT_PRESETS: Record<FontPreset, { label: string; stack: string }> = {
  sans: {
    label: '精工无衬线',
    stack:
      'Inter, "PingFang SC", "HarmonyOS Sans SC", "Microsoft YaHei", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  system: {
    label: '系统原生',
    stack:
      'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',
  },
  mono: {
    label: '工程等宽',
    stack:
      '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, "PingFang SC", "Microsoft YaHei", monospace',
  },
};

/* ---------- 5. Complete Named Theme Presets ---------- */

export interface NamedThemePreset {
  id: ThemePresetKey;
  label: string;
  tagline: string;
  config: Partial<ThemeConfig>;
}

export const THEME_PRESETS: Record<ThemePresetKey, NamedThemePreset> = {
  tokeny: {
    id: 'tokeny',
    label: '极简精工',
    tagline: '科技蓝 · 纯净炭黑 · 4px 利落',
    config: {
      brandPreset: 'blue',
      accentHex: undefined,
      surface: 'neutral',
      radius: 'sm',
      density: 'comfortable',
      borderStyle: 'default',
      elevation: 'flat',
      font: 'sans',
      motion: 'default',
    },
  },
  linear: {
    id: 'linear',
    label: '靛蓝曜石',
    tagline: '靛蓝 · 极简碳灰 · 紧凑极速',
    config: {
      brandPreset: 'indigo',
      accentHex: undefined,
      surface: 'zinc',
      radius: 'md',
      density: 'compact',
      borderStyle: 'default',
      elevation: 'flat',
      font: 'sans',
      motion: 'snappy',
    },
  },
  paper: {
    id: 'paper',
    label: '温润纸感',
    tagline: '琥珀暖纸 · 8px 圆润 · 宽松阅读',
    config: {
      brandPreset: 'amber',
      accentHex: undefined,
      surface: 'stone',
      radius: 'lg',
      density: 'spacious',
      borderStyle: 'subtle',
      elevation: 'flat',
      font: 'sans',
      motion: 'default',
    },
  },
  blueprint: {
    id: 'blueprint',
    label: '工程蓝图',
    tagline: '翡翠深海 · 0px 直角 · 高对比边框',
    config: {
      brandPreset: 'teal',
      accentHex: undefined,
      surface: 'midnight',
      radius: 'none',
      density: 'compact',
      borderStyle: 'strong',
      elevation: 'flat',
      font: 'mono',
      motion: 'snappy',
    },
  },
  cloud: {
    id: 'cloud',
    label: '轻盈云端',
    tagline: '紫晶柔角 · 12px · 轻柔层次',
    config: {
      brandPreset: 'violet',
      accentHex: undefined,
      surface: 'neutral',
      radius: 'xl',
      density: 'spacious',
      borderStyle: 'subtle',
      elevation: 'soft',
      font: 'sans',
      motion: 'default',
    },
  },
};

/* ---------- 6. Pure-Math HEX -> Calibrated Light/Dark Brand Palette ---------- */

function parseHexToRgb(hex: string): [number, number, number] | null {
  const clean = hex.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    return [
      parseInt(clean[0] + clean[0], 16),
      parseInt(clean[1] + clean[1], 16),
      parseInt(clean[2] + clean[2], 16),
    ];
  }
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ];
  }
  return null;
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
  else if (max === gn) h = (bn - rn) / d + 2;
  else h = (rn - gn) / d + 4;
  return [h * 60, s, l];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const hue = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = l - c / 2;
  let r1 = 0;
  let g1 = 0;
  let b1 = 0;
  if (hue < 60) [r1, g1, b1] = [c, x, 0];
  else if (hue < 120) [r1, g1, b1] = [x, c, 0];
  else if (hue < 180) [r1, g1, b1] = [0, c, x];
  else if (hue < 240) [r1, g1, b1] = [0, x, c];
  else if (hue < 300) [r1, g1, b1] = [x, 0, c];
  else [r1, g1, b1] = [c, 0, x];
  return [
    Math.round((r1 + m) * 255),
    Math.round((g1 + m) * 255),
    Math.round((b1 + m) * 255),
  ];
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

function toTriplet([r, g, b]: [number, number, number]): string {
  return `${r} ${g} ${b}`;
}

export function hexToRgbTriplet(hex: string): string | null {
  const rgb = parseHexToRgb(hex);
  return rgb ? toTriplet(rgb) : null;
}

export function rgbTripletToHex(triplet: string): string {
  const parts = triplet
    .trim()
    .split(/\s+/)
    .map((n) => clamp(Math.round(Number(n) || 0), 0, 255));
  if (parts.length !== 3) return '#165DFF';
  return `#${parts.map((n) => n.toString(16).padStart(2, '0')).join('')}`.toUpperCase();
}

function parseTriplet(triplet: string): [number, number, number] {
  const parts = triplet
    .trim()
    .split(/\s+/)
    .map((n) => clamp(Math.round(Number(n) || 0), 0, 255));
  if (parts.length !== 3) return [0, 0, 0];
  return [parts[0], parts[1], parts[2]];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const linear = [r, g, b].map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

/**
 * 计算两个 RGB 三元组（如 `"22 93 255"` 与 `"255 255 255"`）的 WCAG 2.1 对比度比值（1–21）。
 */
export function getContrastRatio(fgTriplet: string, bgTriplet: string): number {
  const l1 = relativeLuminance(parseTriplet(fgTriplet));
  const l2 = relativeLuminance(parseTriplet(bgTriplet));
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return Number(((bright + 0.05) / (dark + 0.05)).toFixed(2));
}

export interface GeneratedBrandPalette extends BrandTokens {
  brandFg: string;
  dark: NonNullable<BrandTokens['dark']> & { brandFg: string };
}

/**
 * 根据任意合法 #HEX 颜色自动推算浅色与深色双套高对比度品牌 Token。
 */
export function generateBrandPaletteFromHex(hex: string): GeneratedBrandPalette | null {
  const rgb = parseHexToRgb(hex);
  if (!rgb) return null;
  const [h, s, l] = rgbToHsl(...rgb);
  const sat = clamp(s, 0, 0.92);

  // Light calibration
  const lightBaseL = clamp(l, 0.28, 0.56);
  const lightBase = hslToRgb(h, sat, lightBaseL);
  const lightHover = hslToRgb(h, clamp(sat * 1.04, 0, 0.95), clamp(lightBaseL - 0.06, 0.22, 0.48));
  const lightDeep = hslToRgb(h, clamp(sat * 1.06, 0, 0.96), clamp(lightBaseL - 0.12, 0.16, 0.42));
  const lightSoft = hslToRgb(h, clamp(sat * 0.75, 0, 0.85), 0.955);
  const lightBorder = hslToRgb(h, clamp(sat * 0.72, 0, 0.82), 0.84);
  const lightText = hslToRgb(h, clamp(sat * 1.02, 0, 0.94), clamp(lightBaseL - 0.08, 0.24, 0.42));
  const lightFg = relativeLuminance(lightBase) > 0.42 ? '15 20 32' : '255 255 255';

  // Dark calibration
  const darkBaseL = clamp(l, 0.44, 0.62);
  const darkBase = hslToRgb(h, clamp(sat * 0.96, 0, 0.92), darkBaseL);
  const darkHover = hslToRgb(h, clamp(sat * 0.98, 0, 0.95), clamp(darkBaseL + 0.07, 0.52, 0.72));
  const darkDeep = hslToRgb(h, clamp(sat * 0.96, 0, 0.92), clamp(darkBaseL - 0.08, 0.34, 0.54));
  const darkSoft = hslToRgb(h, clamp(sat * 0.58, 0, 0.65), 0.2);
  const darkBorder = hslToRgb(h, clamp(sat * 0.56, 0, 0.68), 0.42);
  const darkText = hslToRgb(h, clamp(sat * 0.88, 0, 0.94), 0.79);
  const darkFg = relativeLuminance(darkBase) > 0.46 ? '15 20 32' : '255 255 255';

  return {
    label: hex.toUpperCase(),
    brand: toTriplet(lightBase),
    brandHover: toTriplet(lightHover),
    brandDeep: toTriplet(lightDeep),
    brandSoft: toTriplet(lightSoft),
    brandBorder: toTriplet(lightBorder),
    brandText: toTriplet(lightText),
    brandFg: lightFg,
    dark: {
      brand: toTriplet(darkBase),
      brandHover: toTriplet(darkHover),
      brandDeep: toTriplet(darkDeep),
      brandSoft: toTriplet(darkSoft),
      brandBorder: toTriplet(darkBorder),
      brandText: toTriplet(darkText),
      brandFg: darkFg,
    },
  };
}

/* ---------- 7. CSS Variable Compiler & Export Helpers ---------- */

export function resolveThemeCssVars(
  config: Partial<ThemeConfig>,
  resolvedMode: 'light' | 'dark',
  brandTokensOverride?: Partial<BrandTokens>,
): Record<string, string> {
  const merged: ThemeConfig = { ...DEFAULT_THEME_CONFIG, ...config };
  const vars: Record<string, string> = {};

  // 1. Brand palette (priority: brandTokensOverride > accentHex > brandPreset)
  const hexPalette = merged.accentHex ? generateBrandPaletteFromHex(merged.accentHex) : null;
  const presetObj = BRAND_PRESETS[merged.brandPreset] ?? BRAND_PRESETS.blue;
  const baseSource = hexPalette ?? presetObj;
  const modeSource = resolvedMode === 'dark' ? (baseSource.dark ?? baseSource) : baseSource;
  const customSource =
    resolvedMode === 'dark' ? (brandTokensOverride?.dark ?? brandTokensOverride) : brandTokensOverride;

  const brand = customSource?.brand ?? modeSource.brand;
  const brandHover = customSource?.brandHover ?? modeSource.brandHover;
  const brandDeep = customSource?.brandDeep ?? modeSource.brandDeep;
  const brandSoft = customSource?.brandSoft ?? modeSource.brandSoft;
  const brandBorder = customSource?.brandBorder ?? modeSource.brandBorder;
  const brandText = customSource?.brandText ?? modeSource.brandText;
  const brandFg =
    hexPalette
      ? resolvedMode === 'dark'
        ? hexPalette.dark.brandFg
        : hexPalette.brandFg
      : '255 255 255';

  if (brand) vars['--tkui-brand'] = brand;
  if (brandHover) vars['--tkui-brand-hover'] = brandHover;
  if (brandDeep) vars['--tkui-brand-deep'] = brandDeep;
  if (brandSoft) vars['--tkui-brand-soft'] = brandSoft;
  if (brandBorder) vars['--tkui-brand-border'] = brandBorder;
  if (brandText) vars['--tkui-brand-text'] = brandText;
  vars['--tkui-brand-fg'] = brandFg;

  // 2. Neutral surface palette + border clarity + optional per-mode HEX overrides
  const surfDef = SURFACE_PRESETS[merged.surface] ?? SURFACE_PRESETS.neutral;
  const surf = resolvedMode === 'dark' ? surfDef.dark : surfDef.light;
  const modeOverrides = merged.surfaceOverrides?.[resolvedMode];
  const ov = (key: SurfaceOverrideKey): string | null => {
    const raw = modeOverrides?.[key];
    return raw ? hexToRgbTriplet(raw) : null;
  };

  vars['--tkui-canvas'] = ov('canvas') ?? surf.canvas;
  vars['--tkui-surface'] = ov('surface') ?? surf.surface;
  vars['--tkui-subtle'] = ov('subtle') ?? surf.subtle;
  vars['--tkui-elevated'] = surf.elevated;
  vars['--tkui-muted'] = ov('muted') ?? surf.muted;
  vars['--tkui-fg'] = ov('fg') ?? surf.fg;
  vars['--tkui-fg-secondary'] = surf.fgSecondary;
  vars['--tkui-fg-muted'] = surf.fgMuted;
  vars['--tkui-fg-dim'] = surf.fgDim;

  const customBorder = ov('border');
  if (customBorder) {
    vars['--tkui-border'] = customBorder;
    vars['--tkui-border-strong'] = surf.borderStrong;
  } else if (merged.borderStyle === 'subtle') {
    vars['--tkui-border'] = surf.borderSubtle;
    vars['--tkui-border-strong'] = surf.border;
  } else if (merged.borderStyle === 'strong') {
    vars['--tkui-border'] = surf.borderStrong;
    vars['--tkui-border-strong'] = surf.fgMuted;
  } else {
    vars['--tkui-border'] = surf.border;
    vars['--tkui-border-strong'] = surf.borderStrong;
  }

  // 3. Border Radius scale (customRadiusPx overrides preset when provided)
  if (typeof merged.customRadiusPx === 'number' && Number.isFinite(merged.customRadiusPx)) {
    const base = clamp(Math.round(merged.customRadiusPx), 0, 20);
    vars['--tkui-radius-xs'] = `${base === 0 ? 0 : Math.max(2, Math.round(base * 0.5))}px`;
    vars['--tkui-radius-sm'] = `${base === 0 ? 0 : Math.max(2, Math.round(base * 0.65))}px`;
    vars['--tkui-radius-md'] = `${base}px`;
    vars['--tkui-radius-lg'] = `${base === 0 ? 0 : Math.round(base * 1.4)}px`;
    vars['--tkui-radius-xl'] = `${base === 0 ? 0 : Math.round(base * 1.8)}px`;
  } else {
    const rad = RADIUS_PRESETS[merged.radius] ?? RADIUS_PRESETS.sm;
    vars['--tkui-radius-xs'] = rad.xs;
    vars['--tkui-radius-sm'] = rad.sm;
    vars['--tkui-radius-md'] = rad.md;
    vars['--tkui-radius-lg'] = rad.lg;
    vars['--tkui-radius-xl'] = rad.xl;
  }

  // 4. Spacing & Density scale (with optional fine-grained px overrides)
  const den = DENSITY_PRESETS[merged.density] ?? DENSITY_PRESETS.comfortable;
  if (typeof merged.customControlHeightPx === 'number' && Number.isFinite(merged.customControlHeightPx)) {
    const mdH = clamp(Math.round(merged.customControlHeightPx), 24, 44);
    vars['--tkui-control-h-sm'] = `${Math.max(22, mdH - 4)}px`;
    vars['--tkui-control-h-md'] = `${mdH}px`;
    vars['--tkui-control-h-lg'] = `${mdH + 4}px`;
  } else {
    vars['--tkui-control-h-sm'] = den.controlSm;
    vars['--tkui-control-h-md'] = den.controlMd;
    vars['--tkui-control-h-lg'] = den.controlLg;
  }

  if (typeof merged.customCardPaddingPx === 'number' && Number.isFinite(merged.customCardPaddingPx)) {
    const pad = clamp(Math.round(merged.customCardPaddingPx), 8, 32);
    vars['--tkui-pad-card'] = `${pad}px`;
    vars['--tkui-pad-panel'] = `${pad + 4}px`;
    vars['--tkui-gap-section'] = `${pad}px`;
    vars['--tkui-gap-inline'] = `${Math.max(4, Math.round(pad * 0.5))}px`;
  } else {
    vars['--tkui-pad-card'] = den.padCard;
    vars['--tkui-pad-panel'] = den.padPanel;
    vars['--tkui-gap-section'] = den.gapSection;
    vars['--tkui-gap-inline'] = den.gapInline;
  }

  // 5. Card Elevation
  vars['--tkui-shadow-card'] =
    merged.elevation === 'soft'
      ? resolvedMode === 'dark'
        ? '0 4px 14px -4px rgba(0, 0, 0, 0.42)'
        : '0 2px 8px -2px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04)'
      : 'none';

  // 6. Typography
  const fontDef = FONT_PRESETS[merged.font] ?? FONT_PRESETS.sans;
  const trimmedFont = merged.customFontFamily?.trim();
  vars['--tkui-font-sans'] = trimmedFont ? trimmedFont : fontDef.stack;

  return vars;
}

function cleanThemeConfigForExport(config: Partial<ThemeConfig>): ThemeConfig {
  const merged: ThemeConfig = { ...DEFAULT_THEME_CONFIG, ...config };
  const cleaned: ThemeConfig = {
    ...(merged.name?.trim() ? { name: merged.name.trim() } : {}),
    mode: merged.mode,
    brandPreset: merged.brandPreset,
    ...(merged.accentHex ? { accentHex: merged.accentHex.toUpperCase() } : {}),
    surface: merged.surface,
    ...(merged.surfaceOverrides &&
    (Object.keys(merged.surfaceOverrides.light ?? {}).length > 0 ||
      Object.keys(merged.surfaceOverrides.dark ?? {}).length > 0)
      ? { surfaceOverrides: merged.surfaceOverrides }
      : {}),
    radius: merged.radius,
    ...(typeof merged.customRadiusPx === 'number' ? { customRadiusPx: merged.customRadiusPx } : {}),
    density: merged.density,
    ...(typeof merged.customControlHeightPx === 'number'
      ? { customControlHeightPx: merged.customControlHeightPx }
      : {}),
    ...(typeof merged.customCardPaddingPx === 'number'
      ? { customCardPaddingPx: merged.customCardPaddingPx }
      : {}),
    borderStyle: merged.borderStyle,
    elevation: merged.elevation,
    font: merged.font,
    ...(merged.customFontFamily?.trim() ? { customFontFamily: merged.customFontFamily.trim() } : {}),
    motion: merged.motion,
    size: merged.size,
  };
  return cleaned;
}

export function slugifyThemeFilename(name?: string): string {
  const base = (name ?? '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || 'tokeny-theme';
}

/**
 * 将 ThemeConfig 导出为可直接粘贴进任意项目全局样式表的 CSS Variables 文件内容。
 */
export function formatThemeCss(config: Partial<ThemeConfig>, meta?: ThemeExportMeta): string {
  const themeName = meta?.name?.trim() || config.name?.trim() || 'Tokeny Custom Theme';
  const lightVars = resolveThemeCssVars(config, 'light');
  const darkVars = resolveThemeCssVars(config, 'dark');
  const formatBlock = (vars: Record<string, string>) =>
    Object.entries(vars)
      .map(([k, v]) => `  ${k}: ${v};`)
      .join('\n');
  return [
    `/* ============================================================================`,
    ` * @tokeny/ui Theme Variables — ${themeName}`,
    ` * Import this file AFTER '@tokeny/ui/styles.css' or '@tokeny/ui/v4.css'.`,
    ` * ============================================================================ */`,
    ``,
    `:root,`,
    `[data-theme="light"] {`,
    formatBlock(lightVars),
    `}`,
    ``,
    `.dark,`,
    `[data-theme="dark"] {`,
    formatBlock(darkVars),
    `}`,
    ``,
  ].join('\n');
}

/**
 * 将 ThemeConfig 导出为带元信息与双主题令牌快照的 JSON 配置文件（支持重新导入主题编辑器）。
 */
export function formatThemeJson(config: Partial<ThemeConfig>, meta?: ThemeExportMeta): string {
  const cleaned = cleanThemeConfigForExport(config);
  const name = meta?.name?.trim() || cleaned.name || 'Tokeny Custom Theme';
  const payload: ThemeConfigFilePayload = {
    $schema: 'https://tokeny-ui.dev/schemas/theme-config-v1.json',
    schemaVersion: 1,
    generator: '@tokeny/ui ThemeEditor',
    name,
    ...(meta?.description?.trim() ? { description: meta.description.trim() } : {}),
    exportedAt: new Date().toISOString(),
    config: { ...cleaned, name },
    tokens: {
      light: resolveThemeCssVars(cleaned, 'light'),
      dark: resolveThemeCssVars(cleaned, 'dark'),
    },
  };
  return `${JSON.stringify(payload, null, 2)}\n`;
}

/**
 * 将 ThemeConfig 导出为强类型 TypeScript 配置文件，可直接传入 <ThemeProvider config={themeConfig} />。
 */
export function formatThemeTs(config: Partial<ThemeConfig>, meta?: ThemeExportMeta): string {
  const cleaned = cleanThemeConfigForExport(config);
  const name = meta?.name?.trim() || cleaned.name || 'Tokeny Custom Theme';
  const jsonBody = JSON.stringify({ ...cleaned, name }, null, 2);
  return [
    `import type { ThemeConfig } from '@tokeny/ui';`,
    ``,
    `/**`,
    ` * @tokeny/ui Theme Configuration — ${name}`,
    ` * Usage:`,
    ` *   <ThemeProvider config={themeConfig} syncDocument>`,
    ` *     <App />`,
    ` *   </ThemeProvider>`,
    ` */`,
    `export const themeConfig: ThemeConfig = ${jsonBody};`,
    ``,
    `export default themeConfig;`,
    ``,
  ].join('\n');
}

const VALID_MODES = new Set<ThemeMode>(['light', 'dark', 'system']);
const VALID_SURFACES = new Set<SurfacePresetKey>(['neutral', 'studio', 'zinc', 'stone', 'midnight']);
const VALID_RADII = new Set<RadiusPreset>(['none', 'sm', 'md', 'lg', 'xl']);
const VALID_DENSITIES = new Set<DensityPreset>(['compact', 'comfortable', 'spacious']);
const VALID_BORDERS = new Set<BorderStylePreset>(['subtle', 'default', 'strong']);
const VALID_ELEVATIONS = new Set<ElevationPreset>(['flat', 'soft']);
const VALID_FONTS = new Set<FontPreset>(['sans', 'system', 'mono']);
const VALID_MOTIONS = new Set<MotionPreset>(['default', 'snappy', 'reduced']);
const VALID_SIZES = new Set<Size>(['sm', 'md', 'lg']);
const VALID_OVERRIDE_KEYS: SurfaceOverrideKey[] = ['canvas', 'surface', 'subtle', 'muted', 'border', 'fg'];

/**
 * 安全解析导出的 tokeny-theme.json 文件或裸 ThemeConfig JSON 文本。
 */
export function parseThemeConfigFile(
  raw: string,
): { ok: true; config: ThemeConfig; name?: string } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: '文件内容不是合法的 JSON 对象' };
    }
    const obj = parsed as Record<string, unknown>;
    const src =
      obj.config && typeof obj.config === 'object'
        ? (obj.config as Record<string, unknown>)
        : obj;

    const next: ThemeConfig = { ...DEFAULT_THEME_CONFIG };
    const topName = typeof obj.name === 'string' ? obj.name.trim() : undefined;
    const cfgName = typeof src.name === 'string' ? src.name.trim() : undefined;
    if (cfgName || topName) next.name = cfgName || topName;

    if (typeof src.mode === 'string' && VALID_MODES.has(src.mode as ThemeMode)) {
      next.mode = src.mode as ThemeMode;
    }
    if (typeof src.brandPreset === 'string' && src.brandPreset in BRAND_PRESETS) {
      next.brandPreset = src.brandPreset as BrandPresetKey;
    }
    if (typeof src.accentHex === 'string' && generateBrandPaletteFromHex(src.accentHex)) {
      next.accentHex = src.accentHex.startsWith('#') ? src.accentHex.toUpperCase() : `#${src.accentHex.toUpperCase()}`;
    }
    if (typeof src.surface === 'string' && VALID_SURFACES.has(src.surface as SurfacePresetKey)) {
      next.surface = src.surface as SurfacePresetKey;
    }
    if (src.surfaceOverrides && typeof src.surfaceOverrides === 'object') {
      const ovSrc = src.surfaceOverrides as Record<string, unknown>;
      const cleanOverrides: SurfaceColorOverrides = {};
      for (const m of ['light', 'dark'] as const) {
        const modeObj = ovSrc[m];
        if (modeObj && typeof modeObj === 'object') {
          const modeClean: Partial<Record<SurfaceOverrideKey, string>> = {};
          for (const key of VALID_OVERRIDE_KEYS) {
            const val = (modeObj as Record<string, unknown>)[key];
            if (typeof val === 'string' && hexToRgbTriplet(val)) {
              modeClean[key] = val.startsWith('#') ? val.toUpperCase() : `#${val.toUpperCase()}`;
            }
          }
          if (Object.keys(modeClean).length > 0) cleanOverrides[m] = modeClean;
        }
      }
      if (cleanOverrides.light || cleanOverrides.dark) {
        next.surfaceOverrides = cleanOverrides;
      }
    }
    if (typeof src.radius === 'string' && VALID_RADII.has(src.radius as RadiusPreset)) {
      next.radius = src.radius as RadiusPreset;
    }
    if (typeof src.customRadiusPx === 'number' && Number.isFinite(src.customRadiusPx)) {
      next.customRadiusPx = clamp(Math.round(src.customRadiusPx), 0, 20);
    }
    if (typeof src.density === 'string' && VALID_DENSITIES.has(src.density as DensityPreset)) {
      next.density = src.density as DensityPreset;
    }
    if (typeof src.customControlHeightPx === 'number' && Number.isFinite(src.customControlHeightPx)) {
      next.customControlHeightPx = clamp(Math.round(src.customControlHeightPx), 24, 44);
    }
    if (typeof src.customCardPaddingPx === 'number' && Number.isFinite(src.customCardPaddingPx)) {
      next.customCardPaddingPx = clamp(Math.round(src.customCardPaddingPx), 8, 32);
    }
    if (typeof src.borderStyle === 'string' && VALID_BORDERS.has(src.borderStyle as BorderStylePreset)) {
      next.borderStyle = src.borderStyle as BorderStylePreset;
    }
    if (typeof src.elevation === 'string' && VALID_ELEVATIONS.has(src.elevation as ElevationPreset)) {
      next.elevation = src.elevation as ElevationPreset;
    }
    if (typeof src.font === 'string' && VALID_FONTS.has(src.font as FontPreset)) {
      next.font = src.font as FontPreset;
    }
    if (typeof src.customFontFamily === 'string' && src.customFontFamily.trim()) {
      next.customFontFamily = src.customFontFamily.trim();
    }
    if (typeof src.motion === 'string' && VALID_MOTIONS.has(src.motion as MotionPreset)) {
      next.motion = src.motion as MotionPreset;
    }
    if (typeof src.size === 'string' && VALID_SIZES.has(src.size as Size)) {
      next.size = src.size as Size;
    }

    return { ok: true, config: next, name: next.name };
  } catch {
    return { ok: false, error: 'JSON 语法解析失败，请确认文件内容完整' };
  }
}

/**
 * 浏览器端触发主题配置文件下载（.json / .css / .ts）。
 */
export function downloadThemeFile(
  content: string,
  filename: string,
  mimeType = 'text/plain;charset=utf-8',
): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---------- 8. Persistence Hook (localStorage + preset helpers) ---------- */

export function usePersistedTheme(
  storageKey = 'tokeny-ui-theme-config',
  initialOverrides?: Partial<ThemeConfig>,
) {
  const [config, setConfig] = useState<ThemeConfig>(() => {
    const base: ThemeConfig = { ...DEFAULT_THEME_CONFIG, ...initialOverrides };
    if (typeof window === 'undefined') return base;
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ThemeConfig>;
        return { ...base, ...parsed };
      }
      // Migrate legacy simple 'tokeny-ui-theme' key if present
      const legacy = window.localStorage.getItem('tokeny-ui-theme');
      if (legacy === 'dark' || legacy === 'light' || legacy === 'system') {
        return { ...base, mode: legacy };
      }
    } catch {
      // ignore storage errors
    }
    return base;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(config));
      window.localStorage.setItem('tokeny-ui-theme', config.mode);
    } catch {
      // ignore storage quota errors
    }
  }, [config, storageKey]);

  const updateConfig = useCallback((patch: Partial<ThemeConfig>) => {
    setConfig((prev) => ({ ...prev, ...patch }));
  }, []);

  const applyPreset = useCallback((presetId: ThemePresetKey) => {
    const preset = THEME_PRESETS[presetId];
    if (!preset) return;
    setConfig((prev) => ({ ...prev, ...preset.config }));
  }, []);

  const resetConfig = useCallback(() => {
    setConfig({ ...DEFAULT_THEME_CONFIG, ...initialOverrides });
  }, [initialOverrides]);

  return {
    config,
    setConfig,
    updateConfig,
    applyPreset,
    resetConfig,
  };
}
