import { createContext, useContext, useEffect, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { cn } from '../lib/cn';
import { BRAND_PRESETS, type BrandTokens, type Size, type ThemeMode } from '../lib/types';
import type { WindowWidthClass } from '../lib/useWindowSizeClass';

interface ThemeContextValue {
  theme: ThemeMode;
  resolvedTheme: 'light' | 'dark';
  size: Size;
  brandPreset?: keyof typeof BRAND_PRESETS;
  viewportOverride?: WindowWidthClass;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  resolvedTheme: 'light',
  size: 'md',
});

export function useTokenyTheme() {
  return useContext(ThemeContext);
}

export interface ThemeProviderProps extends HTMLAttributes<HTMLDivElement> {
  theme?: ThemeMode;
  size?: Size;
  brandPreset?: keyof typeof BRAND_PRESETS;
  brandTokens?: Partial<BrandTokens>;
  /** 可选覆写响应式尺寸阶梯（compact/medium/expanded），用于嵌入预览或多端模拟器 */
  viewportOverride?: WindowWidthClass;
  syncDocument?: boolean;
}

function readSystemDark(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function ThemeProvider({
  theme: themeProp,
  size: sizeProp,
  brandPreset: brandPresetProp,
  brandTokens,
  viewportOverride: viewportOverrideProp,
  syncDocument = false,
  className,
  style,
  children,
  ...props
}: ThemeProviderProps) {
  const parent = useContext(ThemeContext);
  const theme = themeProp ?? parent.theme;
  const size = sizeProp ?? parent.size;
  const brandPreset = brandPresetProp ?? parent.brandPreset;
  const viewportOverride = viewportOverrideProp ?? parent.viewportOverride;
  const [systemDark, setSystemDark] = useState<boolean>(readSystemDark);

  useEffect(() => {
    if (theme !== 'system' || typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    setSystemDark(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [theme]);

  const resolvedTheme: 'light' | 'dark' =
    theme === 'system' ? (systemDark ? 'dark' : 'light') : theme;

  const preset = brandPreset ? BRAND_PRESETS[brandPreset] : undefined;
  const presetPalette = resolvedTheme === 'dark' ? (preset?.dark ?? preset) : preset;
  const customPalette = resolvedTheme === 'dark' ? (brandTokens?.dark ?? brandTokens) : brandTokens;
  const merged = {
    brand: customPalette?.brand ?? presetPalette?.brand,
    brandHover: customPalette?.brandHover ?? presetPalette?.brandHover,
    brandDeep: customPalette?.brandDeep ?? presetPalette?.brandDeep,
    brandSoft: customPalette?.brandSoft ?? presetPalette?.brandSoft,
    brandBorder: customPalette?.brandBorder ?? presetPalette?.brandBorder,
    brandText: customPalette?.brandText ?? presetPalette?.brandText,
  };

  useEffect(() => {
    if (!syncDocument) return;
    const root = document.documentElement;
    root.classList.toggle('dark', resolvedTheme === 'dark');
    root.dataset.theme = theme;
    root.style.colorScheme = theme === 'system' ? 'light dark' : resolvedTheme;
    const pairs: Array<[string, string | undefined]> = [
      ['--tkui-brand', merged.brand],
      ['--tkui-brand-hover', merged.brandHover],
      ['--tkui-brand-deep', merged.brandDeep],
      ['--tkui-brand-soft', merged.brandSoft],
      ['--tkui-brand-border', merged.brandBorder],
      ['--tkui-brand-text', merged.brandText],
    ];
    for (const [k, v] of pairs) {
      if (v) root.style.setProperty(k, v);
      else root.style.removeProperty(k);
    }
  }, [
    merged.brand,
    merged.brandBorder,
    merged.brandDeep,
    merged.brandHover,
    merged.brandSoft,
    merged.brandText,
    resolvedTheme,
    syncDocument,
    theme,
  ]);

  const cssVars = {
    ...style,
    ...(merged.brand ? { '--tkui-brand': merged.brand } : {}),
    ...(merged.brandHover ? { '--tkui-brand-hover': merged.brandHover } : {}),
    ...(merged.brandDeep ? { '--tkui-brand-deep': merged.brandDeep } : {}),
    ...(merged.brandSoft ? { '--tkui-brand-soft': merged.brandSoft } : {}),
    ...(merged.brandBorder ? { '--tkui-brand-border': merged.brandBorder } : {}),
    ...(merged.brandText ? { '--tkui-brand-text': merged.brandText } : {}),
  } as CSSProperties;

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, size, brandPreset, viewportOverride }}>
      <div
        data-theme={theme}
        className={cn(
          resolvedTheme === 'dark' && 'dark',
          'bg-canvas text-fg antialiased transition-colors duration-200',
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
