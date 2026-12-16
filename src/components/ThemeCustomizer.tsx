import { useEffect, useState } from 'react';
import { Check, Copy, Monitor, Moon, Palette, RotateCcw, Sun, X } from 'lucide-react';
import { cn } from '../lib/cn';
import {
  DENSITY_PRESETS,
  DEFAULT_THEME_CONFIG,
  FONT_PRESETS,
  RADIUS_PRESETS,
  SURFACE_PRESETS,
  THEME_PRESETS,
  formatThemeCss,
  generateBrandPaletteFromHex,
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
import { BRAND_PRESETS, type Size, type ThemeMode } from '../lib/types';
import { copyTextToClipboard } from '../lib/webPlatform';
import { Button } from './Button';
import { Segmented } from './Navigation';
import { Drawer } from './Overlay';
import { useTokenyTheme } from './ThemeProvider';

export interface ThemeCustomizerProps {
  /** 受控主题配置；缺省时自动绑定外层 <ThemeProvider config={...} onConfigChange={...}> */
  value?: ThemeConfig;
  onChange?: (next: ThemeConfig) => void;
  /** 展示形态：panel 嵌入式面板（用于设置页/令牌页）/ drawer 侧滑抽屉 */
  variant?: 'panel' | 'drawer';
  /** variant="drawer" 时的开关状态 */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  description?: string;
  /** 隐藏底部 JSON/CSS 复制操作（默认 false） */
  hideExport?: boolean;
  className?: string;
  testId?: string;
}

const HEX_QUICK_SWATCHES = ['#0ea5e9', '#10b981', '#f97316', '#ec4899', '#18181b'];

function rgbToHex(rgbTriplet: string): string {
  const parts = rgbTriplet
    .trim()
    .split(/\s+/)
    .map((n) => Math.max(0, Math.min(255, Number(n) || 0)));
  if (parts.length !== 3) return '#165dff';
  return `#${parts.map((n) => n.toString(16).padStart(2, '0')).join('')}`;
}

export function ThemeCustomizer({
  value: valueProp,
  onChange: onChangeProp,
  variant = 'panel',
  open = false,
  onOpenChange,
  title = '主题与设计系统配置',
  description = '实时调整主题色、中性底色、圆角阶梯、边距密度、边框与动效，立即作用于全站组件。',
  hideExport = false,
  className,
  testId,
}: ThemeCustomizerProps) {
  const ctx = useTokenyTheme();
  const current = valueProp ?? ctx.config;
  const resolvedMode = ctx.resolvedTheme;

  const commit = (patch: Partial<ThemeConfig>) => {
    const next: ThemeConfig = { ...current, ...patch };
    if (onChangeProp) onChangeProp(next);
    else ctx.setConfig?.(next);
  };

  const [hexDraft, setHexDraft] = useState(
    current.accentHex ?? rgbToHex(BRAND_PRESETS[current.brandPreset].brand),
  );
  const [copiedKind, setCopiedKind] = useState<'css' | 'json' | null>(null);

  useEffect(() => {
    setHexDraft(current.accentHex ?? rgbToHex(BRAND_PRESETS[current.brandPreset].brand));
  }, [current.accentHex, current.brandPreset]);

  const applyHex = (raw: string) => {
    setHexDraft(raw);
    if (generateBrandPaletteFromHex(raw)) {
      commit({ accentHex: raw.startsWith('#') ? raw : `#${raw}` });
    }
  };

  const handleCopy = async (kind: 'css' | 'json') => {
    const text =
      kind === 'css' ? formatThemeCss(current) : JSON.stringify(current, null, 2);
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedKind(kind);
      window.setTimeout(() => setCopiedKind(null), 1600);
    }
  };

  const activePresetId = (Object.keys(THEME_PRESETS) as ThemePresetKey[]).find((key) => {
    const p = THEME_PRESETS[key].config;
    return (
      !current.accentHex &&
      p.brandPreset === current.brandPreset &&
      p.surface === current.surface &&
      p.radius === current.radius &&
      p.density === current.density &&
      p.borderStyle === current.borderStyle &&
      p.elevation === current.elevation &&
      p.font === current.font &&
      p.motion === current.motion
    );
  });

  const sectionLabel = 'mb-2 flex items-center justify-between text-[13px] font-medium text-fg';

  const body = (
    <div
      data-slot="theme-customizer"
      data-testid={variant === 'panel' ? testId : undefined}
      className={cn('space-y-5', variant === 'panel' && className)}
    >
      {/* 1. Complete Theme Presets */}
      <div>
        <div className={sectionLabel}>
          <span>风格预设</span>
          <span className="font-normal text-[11px] text-fg-muted">一键切换整套设计气质</span>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {(Object.keys(THEME_PRESETS) as ThemePresetKey[]).map((key) => {
            const preset = THEME_PRESETS[key];
            const active = activePresetId === key;
            const brandRgb = BRAND_PRESETS[preset.config.brandPreset ?? 'blue'].brand;
            const surfDef = SURFACE_PRESETS[preset.config.surface ?? 'neutral'];
            const surf = resolvedMode === 'dark' ? surfDef.dark : surfDef.light;
            const rad = RADIUS_PRESETS[preset.config.radius ?? 'sm'].md;
            return (
              <button
                key={key}
                type="button"
                data-testid={`theme-preset-${key}`}
                aria-pressed={active}
                onClick={() => commit(preset.config)}
                className={cn(
                  'flex items-center justify-between gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
                  active
                    ? 'border-brand bg-brand-soft/50 dark:bg-brand/15'
                    : 'border-transparent bg-subtle hover:bg-muted',
                )}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[12.5px] font-medium text-fg">
                    <span className="truncate">{preset.label}</span>
                    {active && <Check size={12} className="shrink-0 text-brand-text" />}
                  </div>
                  <div className="mt-0.5 truncate text-[11px] text-fg-muted">{preset.tagline}</div>
                </div>
                <span
                  aria-hidden="true"
                  style={{
                    backgroundColor: `rgb(${surf.canvas})`,
                    borderColor: `rgb(${surf.borderStrong})`,
                    borderRadius: rad,
                  }}
                  className="flex h-8 w-10 shrink-0 items-center justify-center gap-1 border p-1"
                >
                  <span
                    style={{ backgroundColor: `rgb(${brandRgb})`, borderRadius: rad }}
                    className="h-3.5 w-3.5"
                  />
                  <span
                    style={{ backgroundColor: `rgb(${surf.surface})`, borderRadius: rad }}
                    className="h-3.5 w-3.5 border border-black/10"
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Color Mode */}
      <div>
        <div className={sectionLabel}>
          <span>明暗模式</span>
          <span className="font-mono text-[10.5px] font-medium uppercase text-fg-dim">
            {current.mode}
          </span>
        </div>
        <Segmented
          size="sm"
          block
          value={current.mode}
          onValueChange={(v) => commit({ mode: v as ThemeMode })}
          options={[
            { value: 'light', label: '浅色', icon: <Sun size={13} /> },
            { value: 'dark', label: '深色', icon: <Moon size={13} /> },
            { value: 'system', label: '跟随系统', icon: <Monitor size={13} /> },
          ]}
        />
      </div>

      {/* 3. Brand Accent Color (Presets + Custom HEX) */}
      <div>
        <div className={sectionLabel}>
          <span>主题强调色</span>
          <span className="font-mono text-[11px] font-medium text-fg-muted">
            {current.accentHex ? `自定义 ${current.accentHex.toUpperCase()}` : BRAND_PRESETS[current.brandPreset].label}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {(Object.keys(BRAND_PRESETS) as BrandPresetKey[]).map((key) => {
            const item = BRAND_PRESETS[key];
            const active = !current.accentHex && current.brandPreset === key;
            return (
              <button
                key={key}
                type="button"
                data-testid={`theme-brand-${key}`}
                aria-pressed={active}
                onClick={() => commit({ brandPreset: key, accentHex: undefined })}
                className={cn(
                  'flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
                  active
                    ? 'border-brand bg-brand-soft/50 text-brand-text dark:bg-brand/15'
                    : 'border-transparent bg-subtle text-fg-secondary hover:bg-muted',
                )}
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: `rgb(${item.brand})` }}
                  className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-white"
                >
                  {active && <Check size={9} strokeWidth={3} />}
                </span>
                <span className="truncate text-[11.5px] font-medium">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Custom HEX Color Picker */}
        <div className="mt-2 flex flex-wrap items-center gap-2 rounded-lg bg-subtle px-2.5 py-2">
          <label className="relative inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-md border border-line-strong">
            <input
              type="color"
              aria-label="选择自定义主题色"
              value={generateBrandPaletteFromHex(hexDraft) ? (hexDraft.startsWith('#') ? hexDraft : `#${hexDraft}`) : '#165dff'}
              onChange={(e) => applyHex(e.target.value)}
              className="absolute inset-0 h-8 w-8 -translate-x-1 -translate-y-1 cursor-pointer border-0 bg-transparent p-0"
            />
          </label>
          <input
            type="text"
            aria-label="自定义 HEX 主题色"
            value={hexDraft}
            onChange={(e) => applyHex(e.target.value)}
            placeholder="#165DFF"
            className="h-6 w-24 rounded-md border border-transparent bg-surface px-2 font-mono text-[11px] uppercase text-fg outline-none focus:border-brand"
          />
          <div className="flex items-center gap-1">
            {HEX_QUICK_SWATCHES.map((hex) => (
              <button
                key={hex}
                type="button"
                aria-label={`自定义色 ${hex}`}
                onClick={() => applyHex(hex)}
                style={{ backgroundColor: hex }}
                className={cn(
                  'h-4 w-4 rounded-full border border-black/15 transition-transform hover:scale-110',
                  current.accentHex?.toLowerCase() === hex && 'ring-2 ring-fg/50 ring-offset-1 ring-offset-surface',
                )}
              />
            ))}
          </div>
          {current.accentHex && (
            <button
              type="button"
              onClick={() => commit({ accentHex: undefined })}
              aria-label="清除自定义颜色"
              className="ml-auto inline-flex h-5 w-5 items-center justify-center rounded text-fg-muted hover:bg-muted hover:text-fg"
            >
              <X size={12} />
            </button>
          )}
        </div>
      </div>

      {/* 4. Surface Neutral Palette */}
      <div>
        <div className={sectionLabel}>
          <span>表面中性底色</span>
          <span className="text-[11px] font-normal text-fg-muted">
            {SURFACE_PRESETS[current.surface].label}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
          {(Object.keys(SURFACE_PRESETS) as SurfacePresetKey[]).map((key) => {
            const def = SURFACE_PRESETS[key];
            const pal = resolvedMode === 'dark' ? def.dark : def.light;
            const active = current.surface === key;
            return (
              <button
                key={key}
                type="button"
                data-testid={`theme-surface-${key}`}
                aria-pressed={active}
                onClick={() => commit({ surface: key })}
                className={cn(
                  'flex flex-col items-start gap-1.5 rounded-lg border p-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
                  active
                    ? 'border-brand bg-brand-soft/50 dark:bg-brand/15'
                    : 'border-transparent bg-subtle hover:bg-muted',
                )}
              >
                <div className="flex w-full items-center gap-1">
                  <span
                    style={{ backgroundColor: `rgb(${pal.canvas})`, borderColor: `rgb(${pal.borderStrong})` }}
                    className="h-4 flex-1 rounded-sm border"
                  />
                  <span
                    style={{ backgroundColor: `rgb(${pal.surface})`, borderColor: `rgb(${pal.borderStrong})` }}
                    className="h-4 flex-1 rounded-sm border"
                  />
                  <span
                    style={{ backgroundColor: `rgb(${pal.muted})`, borderColor: `rgb(${pal.borderStrong})` }}
                    className="h-4 flex-1 rounded-sm border"
                  />
                </div>
                <span className={cn('text-[11px] font-medium', active ? 'text-brand-text' : 'text-fg-secondary')}>
                  {def.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. Border Radius Scale */}
      <div>
        <div className={sectionLabel}>
          <span>圆角阶梯</span>
          <span className="font-mono text-[11px] font-medium text-fg-muted">
            {RADIUS_PRESETS[current.radius].label} · {RADIUS_PRESETS[current.radius].px}
          </span>
        </div>
        <div className="grid grid-cols-5 gap-1.5">
          {(Object.keys(RADIUS_PRESETS) as RadiusPreset[]).map((key) => {
            const item = RADIUS_PRESETS[key];
            const active = current.radius === key;
            return (
              <button
                key={key}
                type="button"
                data-testid={`theme-radius-${key}`}
                aria-pressed={active}
                onClick={() => commit({ radius: key })}
                className={cn(
                  'flex flex-col items-center gap-1.5 rounded-lg border px-1.5 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
                  active
                    ? 'border-brand bg-brand-soft/50 text-brand-text dark:bg-brand/15'
                    : 'border-transparent bg-subtle text-fg-secondary hover:bg-muted',
                )}
              >
                <span
                  aria-hidden="true"
                  style={{ borderTopLeftRadius: item.md }}
                  className={cn(
                    'h-4 w-5 border-l-2 border-t-2',
                    active ? 'border-brand' : 'border-fg-muted/70',
                  )}
                />
                <span className="text-[10.5px] font-medium">{item.px}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 6. Density / Spacing & Control Size */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <div className={sectionLabel}>
            <span>边距密度</span>
            <span className="font-mono text-[10.5px] font-normal text-fg-muted">
              {DENSITY_PRESETS[current.density].padCard}
            </span>
          </div>
          <Segmented
            size="sm"
            block
            value={current.density}
            onValueChange={(v) => commit({ density: v as DensityPreset })}
            options={[
              { value: 'compact', label: '紧凑', testId: 'theme-density-compact' },
              { value: 'comfortable', label: '标准', testId: 'theme-density-comfortable' },
              { value: 'spacious', label: '宽松', testId: 'theme-density-spacious' },
            ]}
          />
        </div>

        <div>
          <div className={sectionLabel}>
            <span>控件默认尺寸</span>
            <span className="font-mono text-[10.5px] font-normal uppercase text-fg-muted">
              {current.size}
            </span>
          </div>
          <Segmented
            size="sm"
            block
            value={current.size}
            onValueChange={(v) => commit({ size: v as Size })}
            options={[
              { value: 'sm', label: 'SM' },
              { value: 'md', label: 'MD' },
              { value: 'lg', label: 'LG' },
            ]}
          />
        </div>
      </div>

      {/* 7. Border Clarity, Surface Elevation, Font & Motion */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <div className={sectionLabel}>
            <span>边框清晰度</span>
          </div>
          <Segmented
            size="sm"
            block
            value={current.borderStyle}
            onValueChange={(v) => commit({ borderStyle: v as BorderStylePreset })}
            options={[
              { value: 'subtle', label: '柔和' },
              { value: 'default', label: '标准' },
              { value: 'strong', label: '高对比' },
            ]}
          />
        </div>

        <div>
          <div className={sectionLabel}>
            <span>表面质感</span>
          </div>
          <Segmented
            size="sm"
            block
            value={current.elevation}
            onValueChange={(v) => commit({ elevation: v as ElevationPreset })}
            options={[
              { value: 'flat', label: '纯扁平' },
              { value: 'soft', label: '轻柔阴影' },
            ]}
          />
        </div>

        <div>
          <div className={sectionLabel}>
            <span>字体栈</span>
          </div>
          <Segmented
            size="sm"
            block
            value={current.font}
            onValueChange={(v) => commit({ font: v as FontPreset })}
            options={(Object.keys(FONT_PRESETS) as FontPreset[]).map((key) => ({
              value: key,
              label: key === 'sans' ? '精工' : key === 'system' ? '原生' : '等宽',
            }))}
          />
        </div>

        <div>
          <div className={sectionLabel}>
            <span>动效节奏</span>
          </div>
          <Segmented
            size="sm"
            block
            value={current.motion}
            onValueChange={(v) => commit({ motion: v as MotionPreset })}
            options={[
              { value: 'default', label: '标准' },
              { value: 'snappy', label: '极速' },
              { value: 'reduced', label: '关闭' },
            ]}
          />
        </div>
      </div>

      {/* 8. Export & Reset Footer (for inline panel) */}
      {!hideExport && variant === 'panel' && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
          <Button
            size="sm"
            variant="ghost"
            leadingIcon={<RotateCcw size={13} />}
            onClick={() => {
              const reset: ThemeConfig = { ...DEFAULT_THEME_CONFIG, mode: current.mode };
              if (onChangeProp) onChangeProp(reset);
              else ctx.setConfig?.(reset);
            }}
          >
            恢复默认
          </Button>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="secondary"
              leadingIcon={copiedKind === 'json' ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
              onClick={() => void handleCopy('json')}
            >
              {copiedKind === 'json' ? '已复制 JSON' : '复制配置'}
            </Button>
            <Button
              size="sm"
              variant="primary"
              leadingIcon={copiedKind === 'css' ? <Check size={13} /> : <Copy size={13} />}
              onClick={() => void handleCopy('css')}
            >
              {copiedKind === 'css' ? '已复制 CSS' : '复制 CSS 变量'}
            </Button>
          </div>
        </div>
      )}
    </div>
  );

  if (variant === 'drawer') {
    return (
      <Drawer
        open={open}
        onOpenChange={onOpenChange}
        side="right"
        size="md"
        testId={testId ?? 'theme-customizer-drawer'}
        title={
          <span className="inline-flex items-center gap-2">
            <Palette size={16} className="text-brand-text" />
            <span>{title}</span>
          </span>
        }
        description={description}
        footer={
          !hideExport ? (
            <div className="flex w-full items-center justify-between gap-2">
              <Button
                size="sm"
                variant="ghost"
                leadingIcon={<RotateCcw size={13} />}
                onClick={() => {
              const reset: ThemeConfig = { ...DEFAULT_THEME_CONFIG, mode: current.mode };
              if (onChangeProp) onChangeProp(reset);
              else ctx.setConfig?.(reset);
            }}
              >
                恢复默认
              </Button>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  leadingIcon={copiedKind === 'json' ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                  onClick={() => void handleCopy('json')}
                >
                  {copiedKind === 'json' ? '已复制' : '复制 JSON'}
                </Button>
                <Button
                  size="sm"
                  variant="primary"
                  leadingIcon={copiedKind === 'css' ? <Check size={13} /> : <Copy size={13} />}
                  onClick={() => void handleCopy('css')}
                >
                  {copiedKind === 'css' ? '已复制' : '复制 CSS'}
                </Button>
              </div>
            </div>
          ) : undefined
        }
      >
        {body}
      </Drawer>
    );
  }

  return (
    <div className={cn('tk-surface rounded-xl p-tk-card', className)}>
      {body}
    </div>
  );
}
