import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type HTMLAttributes,
} from 'react';
import { cn } from '../lib/cn';
import {
  DEFAULT_THEME_CONFIG,
  THEME_PRESETS,
  resolveThemeCssVars,
  type BorderStylePreset,
  type BrandPresetKey,
  type DensityPreset,
  type ElevationPreset,
  type FontPreset,
  type MotionPreset,
  type RadiusPreset,
  type SurfacePresetKey,
  type ThemeConfig,
  type ThemePresetKey,
} from '../lib/themeSystem';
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

const ThemeContext = createContext<ThemeContextValue>({
  theme: DEFAULT_THEME_CONFIG.mode,
  resolvedTheme: 'light',
  size: DEFAULT_THEME_CONFIG.size,
  brandPreset: DEFAULT_THEME_CONFIG.brandPreset,
  config: DEFAULT_THEME_CONFIG,
});

export function useTokenyTheme() {
  return useContext(ThemeContext);
}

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

function readSystemDark(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function ThemeProvider({
  config: configProp,
  onConfigChange,
  themePreset,
  theme: themeProp,
  size: sizeProp,
  brandPreset: brandPresetProp,
  accentHex: accentHexProp,
  brandTokens,
  surface: surfaceProp,
  radius: radiusProp,
  density: densityProp,
  borderStyle: borderStyleProp,
  elevation: elevationProp,
  font: fontProp,
  motion: motionProp,
  viewportOverride: viewportOverrideProp,
  syncDocument = false,
  className,
  style,
  children,
  ...props
}: ThemeProviderProps) {
  const parent = useContext(ThemeContext);
  const presetPatch = themePreset ? THEME_PRESETS[themePreset]?.config : undefined;

  const effectiveConfig = useMemo<ThemeConfig>(() => {
    const merged: ThemeConfig = {
      ...DEFAULT_THEME_CONFIG,
      ...parent.config,
      ...presetPatch,
      ...configProp,
    };
    if (themeProp !== undefined) merged.mode = themeProp;
    if (sizeProp !== undefined) merged.size = sizeProp;
    if (brandPresetProp !== undefined) merged.brandPreset = brandPresetProp;
    if (accentHexProp !== undefined) merged.accentHex = accentHexProp;
    if (surfaceProp !== undefined) merged.surface = surfaceProp;
    if (radiusProp !== undefined) merged.radius = radiusProp;
    if (densityProp !== undefined) merged.density = densityProp;
    if (borderStyleProp !== undefined) merged.borderStyle = borderStyleProp;
    if (elevationProp !== undefined) merged.elevation = elevationProp;
    if (fontProp !== undefined) merged.font = fontProp;
    if (motionProp !== undefined) merged.motion = motionProp;
    return merged;
  }, [
    parent.config,
    presetPatch,
    configProp,
    themeProp,
    sizeProp,
    brandPresetProp,
    accentHexProp,
    surfaceProp,
    radiusProp,
    densityProp,
    borderStyleProp,
    elevationProp,
    fontProp,
    motionProp,
  ]);

  const viewportOverride = viewportOverrideProp ?? parent.viewportOverride;
  const [systemDark, setSystemDark] = useState<boolean>(readSystemDark);

  useEffect(() => {
    if (effectiveConfig.mode !== 'system' || typeof window === 'undefined' || !window.matchMedia) {
      return;
    }
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    setSystemDark(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [effectiveConfig.mode]);

  const resolvedTheme: 'light' | 'dark' =
    effectiveConfig.mode === 'system'
      ? systemDark
        ? 'dark'
        : 'light'
      : effectiveConfig.mode;

  const computedVars = useMemo(
    () => resolveThemeCssVars(effectiveConfig, resolvedTheme, brandTokens),
    [effectiveConfig, resolvedTheme, brandTokens],
  );

  useEffect(() => {
    if (!syncDocument || typeof document === 'undefined') return;
    const root = document.documentElement;
    root.classList.toggle('dark', resolvedTheme === 'dark');
    root.dataset.theme = effectiveConfig.mode;
    root.dataset.surface = effectiveConfig.surface;
    root.dataset.radius = effectiveConfig.radius;
    root.dataset.density = effectiveConfig.density;
    root.dataset.borderStyle = effectiveConfig.borderStyle;
    root.dataset.elevation = effectiveConfig.elevation;
    root.dataset.font = effectiveConfig.font;
    root.dataset.motion = effectiveConfig.motion;
    root.style.colorScheme = effectiveConfig.mode === 'system' ? 'light dark' : resolvedTheme;
    root.style.fontFamily = 'var(--tkui-font-sans)';
    for (const [key, val] of Object.entries(computedVars)) {
      root.style.setProperty(key, val);
    }
  }, [
    computedVars,
    effectiveConfig.borderStyle,
    effectiveConfig.density,
    effectiveConfig.elevation,
    effectiveConfig.font,
    effectiveConfig.mode,
    effectiveConfig.motion,
    effectiveConfig.radius,
    effectiveConfig.surface,
    resolvedTheme,
    syncDocument,
  ]);

  const setConfig = useCallback(
    (next: ThemeConfig) => {
      if (onConfigChange) onConfigChange(next);
      else parent.setConfig?.(next);
    },
    [onConfigChange, parent],
  );

  const updateConfig = useCallback(
    (patch: Partial<ThemeConfig>) => {
      const next = { ...effectiveConfig, ...patch };
      if (onConfigChange) onConfigChange(next);
      else parent.updateConfig?.(patch);
    },
    [effectiveConfig, onConfigChange, parent],
  );

  const hasMutator = Boolean(onConfigChange || parent.setConfig);

  const contextValue = useMemo<ThemeContextValue>(
    () => ({
      theme: effectiveConfig.mode,
      resolvedTheme,
      size: effectiveConfig.size,
      brandPreset: effectiveConfig.brandPreset,
      viewportOverride,
      config: effectiveConfig,
      ...(hasMutator ? { updateConfig, setConfig } : {}),
    }),
    [effectiveConfig, resolvedTheme, viewportOverride, hasMutator, updateConfig, setConfig],
  );

  const cssVars = {
    ...computedVars,
    fontFamily: 'var(--tkui-font-sans)',
    ...style,
  } as CSSProperties;

  return (
    <ThemeContext.Provider value={contextValue}>
      <div
        data-slot="theme-provider"
        data-theme={effectiveConfig.mode}
        data-surface={effectiveConfig.surface}
        data-radius={effectiveConfig.radius}
        data-density={effectiveConfig.density}
        data-border-style={effectiveConfig.borderStyle}
        data-elevation={effectiveConfig.elevation}
        data-font={effectiveConfig.font}
        data-motion={effectiveConfig.motion}
        className={cn(
          resolvedTheme === 'dark' && 'dark',
          'bg-canvas font-sans text-fg antialiased transition-colors duration-200',
          className,
        )}
        style={cssVars}
        {...props}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
