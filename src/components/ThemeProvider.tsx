import { createContext, useContext, useEffect, type CSSProperties, type HTMLAttributes } from 'react';
import { cn } from '../lib/cn';
import { BRAND_PRESETS, type BrandTokens, type Size, type ThemeMode } from '../lib/types';
import type { WindowWidthClass } from '../lib/useWindowSizeClass';

interface ThemeContextValue {
  theme: ThemeMode;
  size: Size;
  brandPreset?: keyof typeof BRAND_PRESETS;
  viewportOverride?: WindowWidthClass;
}

const ThemeContext = createContext<ThemeContextValue>({ theme: 'light', size: 'md' });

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

export function ThemeProvider({
  theme = 'light',
  size = 'md',
  brandPreset,
  brandTokens,
  viewportOverride,
  syncDocument = false,
  className,
  style,
  children,
  ...props
}: ThemeProviderProps) {
  const preset = brandPreset ? BRAND_PRESETS[brandPreset] : undefined;
  const merged = {
    brand: brandTokens?.brand ?? preset?.brand,
    brandHover: brandTokens?.brandHover ?? preset?.brandHover,
    brandDeep: brandTokens?.brandDeep ?? preset?.brandDeep,
    brandSoft: brandTokens?.brandSoft ?? preset?.brandSoft,
    brandBorder: brandTokens?.brandBorder ?? preset?.brandBorder,
  };

  useEffect(() => {
    if (!syncDocument) return;
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.dataset.theme = theme;
    const pairs: Array<[string, string | undefined]> = [
      ['--tkui-brand', merged.brand],
      ['--tkui-brand-hover', merged.brandHover],
      ['--tkui-brand-deep', merged.brandDeep],
      ['--tkui-brand-soft', merged.brandSoft],
      ['--tkui-brand-border', merged.brandBorder],
    ];
    for (const [k, v] of pairs) {
      if (v) root.style.setProperty(k, v);
      else root.style.removeProperty(k);
    }
  }, [merged.brand, merged.brandBorder, merged.brandDeep, merged.brandHover, merged.brandSoft, syncDocument, theme]);

  const cssVars = {
    ...style,
    ...(merged.brand ? { '--tkui-brand': merged.brand } : {}),
    ...(merged.brandHover ? { '--tkui-brand-hover': merged.brandHover } : {}),
    ...(merged.brandDeep ? { '--tkui-brand-deep': merged.brandDeep } : {}),
    ...(merged.brandSoft ? { '--tkui-brand-soft': merged.brandSoft } : {}),
    ...(merged.brandBorder ? { '--tkui-brand-border': merged.brandBorder } : {}),
  } as CSSProperties;

  return (
    <ThemeContext.Provider value={{ theme, size, brandPreset, viewportOverride }}>
      <div
        data-theme={theme}
        className={cn(
          theme === 'dark' && 'dark',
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
