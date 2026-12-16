import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Download,
  FileCode2,
  FileJson,
  FileType,
  Layers,
  Monitor,
  Moon,
  Palette,
  Plus,
  RotateCcw,
  Search,
  Settings2,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Trash2,
  Type,
  Upload,
  X,
} from 'lucide-react';
import { cn } from '../lib/cn';
import {
  DEFAULT_THEME_CONFIG,
  DENSITY_PRESETS,
  FONT_PRESETS,
  RADIUS_PRESETS,
  SURFACE_PRESETS,
  THEME_PRESETS,
  downloadThemeFile,
  formatThemeCss,
  formatThemeJson,
  formatThemeTs,
  generateBrandPaletteFromHex,
  getContrastRatio,
  hexToRgbTriplet,
  parseThemeConfigFile,
  resolveThemeCssVars,
  rgbTripletToHex,
  slugifyThemeFilename,
  type BorderStylePreset,
  type BrandPresetKey,
  type DensityPreset,
  type ElevationPreset,
  type FontPreset,
  type MotionPreset,
  type RadiusPreset,
  type SurfaceOverrideKey,
  type SurfacePresetKey,
  type ThemeConfig,
  type ThemePresetKey,
} from '../lib/themeSystem';
import { BRAND_PRESETS, type Size, type ThemeMode } from '../lib/types';
import { copyTextToClipboard } from '../lib/webPlatform';
import { Badge, Tag } from './Badge';
import { Button, ButtonGroup, IconButton } from './Button';
import { DatePicker } from './Calendar';
import { Checkbox, Slider, Switch } from './Controls';
import {
  Alert,
  Avatar,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Progress,
  Statistic,
} from './DataDisplay';
import { Input, NumberInput, Textarea } from './Input';
import { CodeBlock } from './Layout';
import { Segmented } from './Navigation';
import { Dialog, Drawer } from './Overlay';
import { Select } from './Select';
import { useTokenyTheme } from './ThemeProvider';

export interface ThemeEditorProps {
  /** 受控主题配置；缺省时自动绑定外层 <ThemeProvider config={...} onConfigChange={...}> */
  value?: ThemeConfig;
  onChange?: (next: ThemeConfig) => void;
  /** 导出或导入完成后的可选回调（可用于接入 Toast 提示） */
  onNotice?: (message: string, tone?: 'success' | 'danger' | 'info') => void;
  className?: string;
  testId?: string;
}

type EditorTab = 'colors' | 'layout' | 'style' | 'export';
type PreviewScene = 'workspace' | 'forms' | 'tokens';
type ExportFormat = 'json' | 'css' | 'ts';

const HEX_QUICK_SWATCHES = ['#165DFF', '#0EA5E9', '#10B981', '#F59E0B', '#EC4899', '#18181B'];

const SURFACE_OVERRIDE_FIELDS: Array<{
  key: SurfaceOverrideKey;
  label: string;
  cssVar: string;
}> = [
  { key: 'canvas', label: '画布底色 Canvas', cssVar: '--tkui-canvas' },
  { key: 'surface', label: '卡片表面 Surface', cssVar: '--tkui-surface' },
  { key: 'subtle', label: '次级表面 Subtle', cssVar: '--tkui-subtle' },
  { key: 'muted', label: '填充控件 Muted', cssVar: '--tkui-muted' },
  { key: 'border', label: '分隔边框 Border', cssVar: '--tkui-border' },
  { key: 'fg', label: '主文字 Foreground', cssVar: '--tkui-fg' },
];

function formatContrastBadge(ratio: number): { label: string; tone: 'success' | 'warning' | 'danger' } {
  if (ratio >= 7) return { label: `${ratio}:1 · AAA`, tone: 'success' };
  if (ratio >= 4.5) return { label: `${ratio}:1 · AA`, tone: 'success' };
  if (ratio >= 3) return { label: `${ratio}:1 · AA大字`, tone: 'warning' };
  return { label: `${ratio}:1 · 偏低`, tone: 'danger' };
}

export function ThemeEditor({
  value: valueProp,
  onChange: onChangeProp,
  onNotice,
  className,
  testId = 'theme-editor',
}: ThemeEditorProps) {
  const ctx = useTokenyTheme();
  const current = valueProp ?? ctx.config;
  const resolvedMode = ctx.resolvedTheme;

  const commit = (patch: Partial<ThemeConfig>) => {
    const next: ThemeConfig = { ...current, ...patch };
    if (onChangeProp) onChangeProp(next);
    else ctx.setConfig?.(next);
  };

  const replaceAll = (next: ThemeConfig) => {
    if (onChangeProp) onChangeProp(next);
    else ctx.setConfig?.(next);
  };

  const [editorTab, setEditorTab] = useState<EditorTab>('colors');
  const [previewScene, setPreviewScene] = useState<PreviewScene>('workspace');
  const [advancedSurfaceOpen, setAdvancedSurfaceOpen] = useState(false);

  // Export & Import modals
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState<ExportFormat>('json');
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [importDraft, setImportDraft] = useState('');
  const [importError, setImportError] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Live preview interactive overlay states
  const [previewDialogOpen, setPreviewDialogOpen] = useState(false);
  const [previewDrawerOpen, setPreviewDrawerOpen] = useState(false);
  const [previewToggle, setPreviewToggle] = useState(true);
  const [previewSlider, setPreviewSlider] = useState(68);
  const [previewTab, setPreviewTab] = useState('all');

  // Local hex draft synced with active brand color
  const activeBrandHex = useMemo(() => {
    if (current.accentHex) return current.accentHex.toUpperCase();
    const preset = BRAND_PRESETS[current.brandPreset] ?? BRAND_PRESETS.blue;
    return rgbTripletToHex(preset.brand);
  }, [current.accentHex, current.brandPreset]);

  const [hexDraft, setHexDraft] = useState(activeBrandHex);
  useEffect(() => {
    setHexDraft(activeBrandHex);
  }, [activeBrandHex]);

  const applyBrandHex = (raw: string) => {
    setHexDraft(raw);
    if (generateBrandPaletteFromHex(raw)) {
      const normalized = raw.startsWith('#') ? raw.toUpperCase() : `#${raw.toUpperCase()}`;
      commit({ accentHex: normalized });
    }
  };

  // Resolved CSS vars for current mode + both modes (for WCAG & tokens inspection)
  const lightVars = useMemo(() => resolveThemeCssVars(current, 'light'), [current]);
  const darkVars = useMemo(() => resolveThemeCssVars(current, 'dark'), [current]);
  const activeVars = resolvedMode === 'dark' ? darkVars : lightVars;

  const activeRadiusNum = useMemo(
    () =>
      typeof current.customRadiusPx === 'number'
        ? current.customRadiusPx
        : Number.parseInt(RADIUS_PRESETS[current.radius].md, 10) || 0,
    [current.customRadiusPx, current.radius],
  );

  const activeHeightNum = useMemo(
    () =>
      typeof current.customControlHeightPx === 'number'
        ? current.customControlHeightPx
        : Number.parseInt(DENSITY_PRESETS[current.density].controlMd, 10) || 32,
    [current.customControlHeightPx, current.density],
  );

  const activePaddingNum = useMemo(
    () =>
      typeof current.customCardPaddingPx === 'number'
        ? current.customCardPaddingPx
        : Number.parseInt(DENSITY_PRESETS[current.density].padCard, 10) || 16,
    [current.customCardPaddingPx, current.density],
  );

  const activePresetId = (Object.keys(THEME_PRESETS) as ThemePresetKey[]).find((key) => {
    const p = THEME_PRESETS[key].config;
    return (
      !current.accentHex &&
      !current.surfaceOverrides &&
      current.customRadiusPx === undefined &&
      current.customControlHeightPx === undefined &&
      current.customCardPaddingPx === undefined &&
      !current.customFontFamily &&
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

  // Contrast checks
  const brandBtnContrast = useMemo(
    () => getContrastRatio(activeVars['--tkui-brand-fg'], activeVars['--tkui-brand']),
    [activeVars],
  );
  const brandTextContrast = useMemo(
    () => getContrastRatio(activeVars['--tkui-brand-text'], activeVars['--tkui-surface']),
    [activeVars],
  );
  const fgCanvasContrast = useMemo(
    () => getContrastRatio(activeVars['--tkui-fg'], activeVars['--tkui-canvas']),
    [activeVars],
  );

  // Surface override updater for current resolved mode
  const setSurfaceOverride = (key: SurfaceOverrideKey, hex: string | undefined) => {
    const prevAll = current.surfaceOverrides ?? {};
    const prevMode = { ...(prevAll[resolvedMode] ?? {}) };
    if (!hex) {
      delete prevMode[key];
    } else if (hexToRgbTriplet(hex)) {
      prevMode[key] = hex.startsWith('#') ? hex.toUpperCase() : `#${hex.toUpperCase()}`;
    } else {
      return;
    }
    const nextAll = { ...prevAll };
    if (Object.keys(prevMode).length > 0) nextAll[resolvedMode] = prevMode;
    else delete nextAll[resolvedMode];

    commit({
      surfaceOverrides: Object.keys(nextAll).length > 0 ? nextAll : undefined,
    });
  };

  const hasCustomSurfaceOverrides = Boolean(
    current.surfaceOverrides &&
      (Object.keys(current.surfaceOverrides.light ?? {}).length > 0 ||
        Object.keys(current.surfaceOverrides.dark ?? {}).length > 0),
  );

  // Export generation
  const themeName = current.name?.trim() || 'tokeny-theme';
  const fileSlug = slugifyThemeFilename(themeName);

  const exportOutputs = useMemo(
    () => ({
      json: {
        filename: `${fileSlug}.json`,
        mime: 'application/json;charset=utf-8',
        language: 'json',
        label: 'JSON 配置文件',
        desc: '包含完整 ThemeConfig 与浅/深双主题令牌快照，可随时重新导入本编辑器继续微调。',
        content: formatThemeJson(current, { name: themeName }),
      },
      css: {
        filename: `${fileSlug}.css`,
        mime: 'text/css;charset=utf-8',
        language: 'css',
        label: 'CSS 变量样式表',
        desc: '零 JS 依赖，在全局样式中引入于 @tokeny/ui/styles.css 之后即可全站生效。',
        content: formatThemeCss(current, { name: themeName }),
      },
      ts: {
        filename: `${fileSlug}.ts`,
        mime: 'text/typescript;charset=utf-8',
        language: 'ts',
        label: 'TypeScript 模块',
        desc: '强类型 ThemeConfig 导出，直接传入 <ThemeProvider config={themeConfig} />。',
        content: formatThemeTs(current, { name: themeName }),
      },
    }),
    [current, fileSlug, themeName],
  );

  const handleDownload = (fmt: ExportFormat) => {
    const item = exportOutputs[fmt];
    downloadThemeFile(item.content, item.filename, item.mime);
    onNotice?.(`已导出配置文件 ${item.filename}`, 'success');
  };

  const handleCopy = async (fmt: ExportFormat) => {
    const item = exportOutputs[fmt];
    const ok = await copyTextToClipboard(item.content);
    if (ok) {
      setCopiedKey(fmt);
      window.setTimeout(() => setCopiedKey(null), 1600);
      onNotice?.(`已复制 ${item.filename} 内容到剪贴板`, 'success');
    }
  };

  const applyImportedText = (raw: string) => {
    const res = parseThemeConfigFile(raw);
    if (!res.ok) {
      setImportError(res.error);
      return;
    }
    replaceAll(res.config);
    setImportError(null);
    setImportModalOpen(false);
    setImportDraft('');
    onNotice?.(`已导入主题配置${res.name ? `「${res.name}」` : ''}`, 'success');
  };

  const handleFilePicked = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      applyImportedText(text);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const sectionTitle = 'mb-2.5 flex items-center justify-between text-[13px] font-medium text-fg';

  return (
    <div data-slot="theme-editor" data-testid={testId} className={cn('space-y-6', className)}>
      {/* Hidden native JSON file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        aria-label="上传主题 JSON 配置文件"
        onChange={handleFilePicked}
        className="hidden"
      />

      {/* Studio Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand text-brand-foreground"
            >
              <Palette size={17} />
            </span>
            <div>
              <h1 className="text-[20px] font-semibold tracking-tight text-fg">主题编辑器</h1>
              <p className="text-xs text-fg-muted">
                实时配置色彩、圆角、控件高度、表面底色与字体，一键导出 JSON / CSS / TS 主题文件
              </p>
            </div>
          </div>

          <div className="hidden h-7 w-px bg-line xl:block" />

          {/* Theme Name inline input */}
          <div className="flex items-center gap-2">
            <label htmlFor="tk-theme-name-input" className="text-xs text-fg-muted">
              主题名称
            </label>
            <input
              id="tk-theme-name-input"
              data-testid="theme-editor-name"
              type="text"
              value={current.name ?? ''}
              onChange={(e) => commit({ name: e.target.value || undefined })}
              placeholder="tokeny-theme"
              className="h-tk-sm w-40 rounded-lg border border-transparent bg-muted px-2.5 text-xs font-medium text-fg outline-none transition-colors placeholder:text-fg-dim hover:bg-line/70 focus:border-brand focus:bg-surface"
            />
          </div>
        </div>

        {/* Studio Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant="ghost"
            data-testid="theme-editor-reset"
            leadingIcon={<RotateCcw size={13} />}
            onClick={() => {
              replaceAll({ ...DEFAULT_THEME_CONFIG, mode: current.mode });
              onNotice?.('已恢复默认主题配置', 'info');
            }}
          >
            恢复默认
          </Button>
          <Button
            size="sm"
            variant="secondary"
            data-testid="theme-editor-import-btn"
            leadingIcon={<Upload size={13} />}
            onClick={() => {
              setImportError(null);
              setImportModalOpen(true);
            }}
          >
            导入配置
          </Button>
          <Button
            size="sm"
            variant="primary"
            data-testid="theme-editor-export-btn"
            leadingIcon={<Download size={13} />}
            onClick={() => setExportModalOpen(true)}
          >
            导出配置文件
          </Button>
        </div>
      </div>

      {/* Main Split Workbench */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* LEFT: Categorized Configurator */}
        <div className="tk-surface flex flex-col overflow-hidden rounded-xl lg:sticky lg:top-[80px] lg:col-span-5 xl:col-span-4">
          {/* Config Category Switcher */}
          <div className="border-b border-line p-3">
            <Segmented
              size="sm"
              block
              value={editorTab}
              onValueChange={(v) => setEditorTab(v as EditorTab)}
              options={[
                { value: 'colors', label: '色彩', icon: <Palette size={13} />, testId: 'editor-tab-colors' },
                { value: 'layout', label: '圆角间距', icon: <SlidersHorizontal size={13} />, testId: 'editor-tab-layout' },
                { value: 'style', label: '排印质感', icon: <Type size={13} />, testId: 'editor-tab-style' },
                { value: 'export', label: '导出文件', icon: <Download size={13} />, testId: 'editor-tab-export' },
              ]}
            />
          </div>

          <div className="max-h-[calc(100vh-195px)] space-y-5 overflow-y-auto p-4 tk-scrollbar">
            {/* TAB 1: COLORS & PRESETS */}
            {editorTab === 'colors' && (
              <>
                {/* Named Theme Presets */}
                <div>
                  <div className={sectionTitle}>
                    <span>风格预设</span>
                    <span className="text-[11px] font-normal text-fg-muted">一键套用整套基调</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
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
                          data-testid={`editor-preset-${key}`}
                          aria-pressed={active}
                          onClick={() =>
                            commit({
                              ...preset.config,
                              surfaceOverrides: undefined,
                              customRadiusPx: undefined,
                              customControlHeightPx: undefined,
                              customCardPaddingPx: undefined,
                              customFontFamily: undefined,
                            })
                          }
                          className={cn(
                            'flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
                            active
                              ? 'border-brand bg-brand-soft/50 dark:bg-brand/15'
                              : 'border-transparent bg-subtle hover:bg-muted',
                          )}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1 text-xs font-medium text-fg">
                              <span className="truncate">{preset.label}</span>
                              {active && <Check size={11} className="shrink-0 text-brand-text" />}
                            </div>
                            <div className="mt-0.5 truncate text-[10.5px] text-fg-muted">{preset.tagline}</div>
                          </div>
                          <span
                            aria-hidden="true"
                            style={{
                              backgroundColor: `rgb(${surf.canvas})`,
                              borderColor: `rgb(${surf.borderStrong})`,
                              borderRadius: rad,
                            }}
                            className="flex h-7 w-9 shrink-0 items-center justify-center gap-0.5 border p-0.5"
                          >
                            <span
                              style={{ backgroundColor: `rgb(${brandRgb})`, borderRadius: rad }}
                              className="h-3 w-3"
                            />
                            <span
                              style={{ backgroundColor: `rgb(${surf.surface})`, borderRadius: rad }}
                              className="h-3 w-3 border border-black/10"
                            />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Color Mode */}
                <div>
                  <div className={sectionTitle}>
                    <span>明暗模式</span>
                    <span className="font-mono text-[10.5px] uppercase text-fg-dim">{current.mode}</span>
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

                {/* Brand Accent Color + Auto Ramp + WCAG */}
                <div>
                  <div className={sectionTitle}>
                    <span>品牌主题色</span>
                    <span className="font-mono text-[11px] font-normal text-fg-muted">
                      {activeBrandHex}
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
                          data-testid={`editor-brand-${key}`}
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
                          <span className="truncate text-[11.5px] font-medium">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Custom HEX Color Picker */}
                  <div className="mt-2 flex flex-wrap items-center gap-2 rounded-lg bg-subtle px-2.5 py-2">
                    <label className="relative inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-md border border-line-strong">
                      <input
                        type="color"
                        aria-label="选择自定义品牌色"
                        value={generateBrandPaletteFromHex(hexDraft) ? (hexDraft.startsWith('#') ? hexDraft : `#${hexDraft}`) : '#165DFF'}
                        onChange={(e) => applyBrandHex(e.target.value)}
                        className="absolute inset-0 h-8 w-8 -translate-x-1 -translate-y-1 cursor-pointer border-0 bg-transparent p-0"
                      />
                    </label>
                    <input
                      type="text"
                      data-testid="editor-brand-hex"
                      aria-label="自定义 HEX 品牌色"
                      value={hexDraft}
                      onChange={(e) => applyBrandHex(e.target.value)}
                      placeholder="#165DFF"
                      className="h-6 w-24 rounded-md border border-transparent bg-surface px-2 font-mono text-[11px] uppercase text-fg outline-none focus:border-brand"
                    />
                    <div className="flex items-center gap-1">
                      {HEX_QUICK_SWATCHES.map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          aria-label={`自定义色 ${hex}`}
                          onClick={() => applyBrandHex(hex)}
                          style={{ backgroundColor: hex }}
                          className={cn(
                            'h-4 w-4 rounded-full border border-black/15 transition-transform hover:scale-110',
                            current.accentHex?.toUpperCase() === hex &&
                              'ring-2 ring-fg/50 ring-offset-1 ring-offset-surface',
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

                  {/* Auto-Generated Brand Ramp & Contrast Strip */}
                  <div className="mt-2 space-y-1.5 rounded-lg bg-subtle p-2.5">
                    <div className="grid grid-cols-5 gap-1">
                      {[
                        { label: 'Soft', rgb: activeVars['--tkui-brand-soft'] },
                        { label: 'Hover', rgb: activeVars['--tkui-brand-hover'] },
                        { label: 'Brand', rgb: activeVars['--tkui-brand'] },
                        { label: 'Deep', rgb: activeVars['--tkui-brand-deep'] },
                        { label: 'Text', rgb: activeVars['--tkui-brand-text'] },
                      ].map((step) => (
                        <div key={step.label} className="space-y-1 text-center">
                          <div
                            style={{ backgroundColor: `rgb(${step.rgb})` }}
                            className="h-5 w-full rounded border border-black/10 dark:border-white/10"
                          />
                          <div className="text-[10px] text-fg-muted">{step.label}</div>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-1.5 pt-1 text-[11px] text-fg-muted">
                      <span>按钮文字对比度</span>
                      <Badge size="sm" tone={formatContrastBadge(brandBtnContrast).tone}>
                        {formatContrastBadge(brandBtnContrast).label}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Neutral Surface Palettes */}
                <div>
                  <div className={sectionTitle}>
                    <span>中性表面色板</span>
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
                          data-testid={`editor-surface-${key}`}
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
                              className="h-3.5 flex-1 rounded-sm border"
                            />
                            <span
                              style={{ backgroundColor: `rgb(${pal.surface})`, borderColor: `rgb(${pal.borderStrong})` }}
                              className="h-3.5 flex-1 rounded-sm border"
                            />
                            <span
                              style={{ backgroundColor: `rgb(${pal.muted})`, borderColor: `rgb(${pal.borderStrong})` }}
                              className="h-3.5 flex-1 rounded-sm border"
                            />
                          </div>
                          <span className={cn('text-[11px] font-medium', active ? 'text-brand-text' : 'text-fg-secondary')}>
                            {def.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Advanced Per-Token Surface Overrides */}
                  <div className="mt-2.5 rounded-lg bg-subtle">
                    <button
                      type="button"
                      onClick={() => setAdvancedSurfaceOpen((o) => !o)}
                      className="flex w-full items-center justify-between px-3 py-2 text-left text-xs font-medium text-fg-secondary transition-colors hover:text-fg"
                    >
                      <span className="flex items-center gap-1.5">
                        <span>高级表面色微调（当前：{resolvedMode === 'dark' ? '深色' : '浅色'}）</span>
                        {hasCustomSurfaceOverrides && (
                          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                        )}
                      </span>
                      <ChevronDown
                        size={14}
                        className={cn('transition-transform duration-150', advancedSurfaceOpen && 'rotate-180')}
                      />
                    </button>

                    {advancedSurfaceOpen && (
                      <div className="space-y-2 border-t border-line px-3 py-2.5">
                        {SURFACE_OVERRIDE_FIELDS.map((field) => {
                          const overriddenHex = current.surfaceOverrides?.[resolvedMode]?.[field.key];
                          const resolvedHex = overriddenHex ?? rgbTripletToHex(activeVars[field.cssVar]);
                          return (
                            <div key={field.key} className="flex items-center justify-between gap-2">
                              <span className="text-[11.5px] text-fg-secondary">{field.label}</span>
                              <div className="flex items-center gap-1.5">
                                <label className="relative inline-flex h-5 w-5 shrink-0 cursor-pointer overflow-hidden rounded border border-line-strong">
                                  <input
                                    type="color"
                                    aria-label={field.label}
                                    value={resolvedHex}
                                    onChange={(e) => setSurfaceOverride(field.key, e.target.value)}
                                    className="absolute inset-0 h-7 w-7 -translate-x-1 -translate-y-1 cursor-pointer border-0 bg-transparent p-0"
                                  />
                                </label>
                                <span className="w-[62px] font-mono text-[11px] uppercase text-fg-muted">
                                  {resolvedHex}
                                </span>
                                {overriddenHex && (
                                  <button
                                    type="button"
                                    aria-label={`重置 ${field.label}`}
                                    onClick={() => setSurfaceOverride(field.key, undefined)}
                                    className="inline-flex h-5 w-5 items-center justify-center rounded text-fg-muted hover:bg-muted hover:text-fg"
                                  >
                                    <RotateCcw size={11} />
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            {/* TAB 2: RADIUS & SPACING */}
            {editorTab === 'layout' && (
              <>
                {/* Border Radius Presets + Fine Slider */}
                <div>
                  <div className={sectionTitle}>
                    <span>圆角阶梯</span>
                    <span className="font-mono text-[11px] font-normal text-fg-muted">
                      {current.customRadiusPx !== undefined ? `自定义 ${current.customRadiusPx}px` : `${RADIUS_PRESETS[current.radius].label} · ${RADIUS_PRESETS[current.radius].px}`}
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {(Object.keys(RADIUS_PRESETS) as RadiusPreset[]).map((key) => {
                      const item = RADIUS_PRESETS[key];
                      const active = current.customRadiusPx === undefined && current.radius === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          data-testid={`editor-radius-${key}`}
                          aria-pressed={active}
                          onClick={() => commit({ radius: key, customRadiusPx: undefined })}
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

                  <div className="mt-3 rounded-lg bg-subtle p-3">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-xs text-fg-secondary">精细圆角微调（基准控件）</span>
                      {current.customRadiusPx !== undefined && (
                        <button
                          type="button"
                          onClick={() => commit({ customRadiusPx: undefined })}
                          className="text-[11px] text-brand-text hover:underline"
                        >
                          还原预设
                        </button>
                      )}
                    </div>
                    <Slider
                      value={activeRadiusNum}
                      min={0}
                      max={16}
                      step={1}
                      unit="px"
                      onChange={(val) => commit({ customRadiusPx: val })}
                    />
                    <div className="mt-2 flex items-center justify-between font-mono text-[10.5px] text-fg-dim">
                      <span>xs {activeVars['--tkui-radius-xs']}</span>
                      <span>md {activeVars['--tkui-radius-md']}</span>
                      <span>lg {activeVars['--tkui-radius-lg']}</span>
                      <span>xl {activeVars['--tkui-radius-xl']}</span>
                    </div>
                  </div>
                </div>

                {/* Density Presets + Fine Height & Padding Sliders */}
                <div>
                  <div className={sectionTitle}>
                    <span>边距密度</span>
                    <span className="font-mono text-[11px] font-normal text-fg-muted">
                      {DENSITY_PRESETS[current.density].label}
                    </span>
                  </div>
                  <Segmented
                    size="sm"
                    block
                    value={current.density}
                    onValueChange={(v) =>
                      commit({
                        density: v as DensityPreset,
                        customControlHeightPx: undefined,
                        customCardPaddingPx: undefined,
                      })
                    }
                    options={[
                      { value: 'compact', label: '紧凑', testId: 'editor-density-compact' },
                      { value: 'comfortable', label: '标准', testId: 'editor-density-comfortable' },
                      { value: 'spacious', label: '宽松', testId: 'editor-density-spacious' },
                    ]}
                  />

                  <div className="mt-3 space-y-3 rounded-lg bg-subtle p-3">
                    <div>
                      <div className="mb-1 flex items-center justify-between">
                        <span className="text-xs text-fg-secondary">标准控件高度（MD）</span>
                        <span className="flex items-center gap-2">
                          <span className="font-mono text-[11px] text-fg-muted">
                            {activeVars['--tkui-control-h-sm']} / {activeVars['--tkui-control-h-md']} / {activeVars['--tkui-control-h-lg']}
                          </span>
                          {current.customControlHeightPx !== undefined && (
                            <button
                              type="button"
                              onClick={() => commit({ customControlHeightPx: undefined })}
                              className="text-[11px] text-brand-text hover:underline"
                            >
                              还原
                            </button>
                          )}
                        </span>
                      </div>
                      <Slider
                        value={activeHeightNum}
                        min={26}
                        max={42}
                        step={1}
                        unit="px"
                        onChange={(val) => commit({ customControlHeightPx: val })}
                      />
                    </div>

                    <div className="border-t border-line pt-3">
                      <div className="mb-1 flex items-center justify-between">
                        <span className="text-xs text-fg-secondary">卡片内边距（Card Padding）</span>
                        <span className="flex items-center gap-2">
                          <span className="font-mono text-[11px] text-fg-muted">{activeVars['--tkui-pad-card']}</span>
                          {current.customCardPaddingPx !== undefined && (
                            <button
                              type="button"
                              onClick={() => commit({ customCardPaddingPx: undefined })}
                              className="text-[11px] text-brand-text hover:underline"
                            >
                              还原
                            </button>
                          )}
                        </span>
                      </div>
                      <Slider
                        value={activePaddingNum}
                        min={8}
                        max={28}
                        step={2}
                        unit="px"
                        onChange={(val) => commit({ customCardPaddingPx: val })}
                      />
                    </div>
                  </div>
                </div>

                {/* Default Control Size */}
                <div>
                  <div className={sectionTitle}>
                    <span>全局控件默认尺寸</span>
                    <span className="font-mono text-[11px] uppercase text-fg-muted">{current.size}</span>
                  </div>
                  <Segmented
                    size="sm"
                    block
                    value={current.size}
                    onValueChange={(v) => commit({ size: v as Size })}
                    options={[
                      { value: 'sm', label: `SM (${activeVars['--tkui-control-h-sm']})` },
                      { value: 'md', label: `MD (${activeVars['--tkui-control-h-md']})` },
                      { value: 'lg', label: `LG (${activeVars['--tkui-control-h-lg']})` },
                    ]}
                  />
                </div>
              </>
            )}

            {/* TAB 3: BORDER, ELEVATION, FONT & MOTION */}
            {editorTab === 'style' && (
              <>
                <div>
                  <div className={sectionTitle}>
                    <span>边框清晰度</span>
                    <span className="font-mono text-[11px] text-fg-muted">{current.borderStyle}</span>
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
                  <div className={sectionTitle}>
                    <span>卡片表面质感</span>
                    <span className="font-mono text-[11px] text-fg-muted">{current.elevation}</span>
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
                  <div className={sectionTitle}>
                    <span>字体栈</span>
                    <span className="text-[11px] font-normal text-fg-muted">
                      {current.customFontFamily ? '自定义' : FONT_PRESETS[current.font].label}
                    </span>
                  </div>
                  <Segmented
                    size="sm"
                    block
                    value={current.font}
                    onValueChange={(v) => commit({ font: v as FontPreset, customFontFamily: undefined })}
                    options={[
                      { value: 'sans', label: '精工无衬线' },
                      { value: 'system', label: '系统原生' },
                      { value: 'mono', label: '工程等宽' },
                    ]}
                  />
                  <div className="mt-2.5">
                    <Input
                      size="sm"
                      label="自定义 CSS font-family（可选）"
                      placeholder='如 "PingFang SC", "Inter", sans-serif'
                      value={current.customFontFamily ?? ''}
                      clearable
                      onChange={(e) => commit({ customFontFamily: e.target.value || undefined })}
                    />
                  </div>
                </div>

                <div>
                  <div className={sectionTitle}>
                    <span>动效节奏</span>
                    <span className="font-mono text-[11px] text-fg-muted">{current.motion}</span>
                  </div>
                  <Segmented
                    size="sm"
                    block
                    value={current.motion}
                    onValueChange={(v) => commit({ motion: v as MotionPreset })}
                    options={[
                      { value: 'default', label: '标准' },
                      { value: 'snappy', label: '极速' },
                      { value: 'reduced', label: '关闭动效' },
                    ]}
                  />
                </div>
              </>
            )}

            {/* TAB 4: QUICK EXPORT & IMPORT */}
            {editorTab === 'export' && (
              <div className="space-y-3">
                <div className="rounded-lg bg-subtle p-3">
                  <div className="text-xs font-medium text-fg">导出文件命名</div>
                  <p className="mt-1 text-[11.5px] text-fg-muted">
                    修改顶部「主题名称」即可自动同步文件名，当前将导出为{' '}
                    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-brand-text">
                      {fileSlug}.*
                    </code>
                  </p>
                </div>

                {(
                  [
                    { key: 'json' as const, icon: <FileJson size={16} className="text-brand-text" /> },
                    { key: 'css' as const, icon: <FileCode2 size={16} className="text-brand-text" /> },
                    { key: 'ts' as const, icon: <FileType size={16} className="text-brand-text" /> },
                  ] as const
                ).map(({ key, icon }) => {
                  const out = exportOutputs[key];
                  return (
                    <div
                      key={key}
                      className="rounded-lg border border-line bg-surface p-3 space-y-2.5"
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-brand-soft/70 dark:bg-brand/15">
                          {icon}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[13px] font-medium text-fg">{out.label}</span>
                            <code className="truncate font-mono text-[10.5px] text-fg-dim">
                              {out.filename}
                            </code>
                          </div>
                          <p className="mt-0.5 text-[11.5px] leading-relaxed text-fg-muted">{out.desc}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          leadingIcon={copiedKey === key ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                          onClick={() => void handleCopy(key)}
                        >
                          {copiedKey === key ? '已复制' : '复制'}
                        </Button>
                        <Button
                          size="sm"
                          variant="secondary"
                          data-testid={`editor-download-${key}`}
                          leadingIcon={<Download size={13} />}
                          onClick={() => handleDownload(key)}
                        >
                          下载 {key.toUpperCase()}
                        </Button>
                      </div>
                    </div>
                  );
                })}

                <div className="border-t border-line pt-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-medium text-fg">从配置文件恢复</div>
                      <div className="text-[11px] text-fg-muted">支持上传已导出的 `.json` 文件或粘贴配置</div>
                    </div>
                    <Button
                      size="sm"
                      variant="secondary"
                      leadingIcon={<Upload size={13} />}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      选择 JSON
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Live Multi-Scene Interactive Preview Workbench */}
        <div className="space-y-4 lg:col-span-7 xl:col-span-8">
          {/* Preview Scene Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Segmented
              size="sm"
              value={previewScene}
              onValueChange={(v) => setPreviewScene(v as PreviewScene)}
              options={[
                { value: 'workspace', label: '综合工作台预览', testId: 'preview-scene-workspace' },
                { value: 'forms', label: '表单与浮层预览', testId: 'preview-scene-forms' },
                { value: 'tokens', label: '色阶与令牌预览', testId: 'preview-scene-tokens' },
              ]}
            />

            <div className="flex items-center gap-2 text-xs text-fg-muted">
              <span className="hidden rounded-md bg-subtle px-2 py-1 font-mono text-[11px] sm:inline-block">
                {SURFACE_PRESETS[current.surface].label} · R {activeVars['--tkui-radius-md']} · H {activeVars['--tkui-control-h-md']}
              </span>
              <Button
                size="sm"
                variant="secondary"
                leadingIcon={resolvedMode === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
                onClick={() => commit({ mode: resolvedMode === 'dark' ? 'light' : 'dark' })}
              >
                {resolvedMode === 'dark' ? '切浅色' : '切深色'}
              </Button>
            </div>
          </div>

          {/* SCENE 1: Enterprise Workspace Preview */}
          {previewScene === 'workspace' && (
            <div className="space-y-4">
              {/* KPI Metrics Row */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                <Statistic
                  label="本周需求交付"
                  value="94.6"
                  suffix="%"
                  delta="+5.2% 较上周"
                  sparkline={[82, 85, 88, 90, 92, 94.6]}
                />
                <Statistic
                  label="AI 协同生成"
                  value="1,284"
                  delta="+18.4% 本月"
                  sparkline={[620, 740, 890, 960, 1120, 1284]}
                />
                <Statistic
                  label="控件规格实时映射"
                  value={activeVars['--tkui-control-h-md']}
                  delta={`圆角 ${activeVars['--tkui-radius-md']} · 内边距 ${activeVars['--tkui-pad-card']}`}
                  deltaTone="neutral"
                />
              </div>

              {/* Workspace Action & Filter Card */}
              <Card>
                <CardHeader>
                  <div>
                    <CardTitle>产品迭代看板预览</CardTitle>
                    <CardDescription>
                      所有按钮、无边框输入框、标签、进度条与数据表格均实时响应左侧配置。
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="secondary" leadingIcon={<Settings2 size={13} />}>
                      筛选视图
                    </Button>
                    <Button size="sm" variant="primary" leadingIcon={<Plus size={13} />}>
                      新建任务
                    </Button>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Filter bar */}
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
                    <div className="sm:col-span-5">
                      <Input
                        leadingIcon={<Search size={14} />}
                        placeholder="搜索任务、负责人或标签..."
                        clearable
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <Select
                        defaultValue="active"
                        options={[
                          { value: 'active', label: '进行中（默认）' },
                          { value: 'review', label: '待验收评审' },
                          { value: 'done', label: '已归档完成' },
                        ]}
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <Segmented
                        block
                        value={previewTab}
                        onValueChange={setPreviewTab}
                        options={[
                          { value: 'all', label: '全部' },
                          { value: 'mine', label: '指派给我' },
                        ]}
                      />
                    </div>
                  </div>

                  {/* Mini Table */}
                  <div className="overflow-x-auto rounded-lg border border-line">
                    <table className="w-full min-w-[460px] border-collapse text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-line bg-subtle text-xs font-medium text-fg-muted">
                          <th className="px-3.5 py-2.5">工作项</th>
                          <th className="px-3.5 py-2.5">负责人</th>
                          <th className="px-3.5 py-2.5">状态</th>
                          <th className="px-3.5 py-2.5 text-right">进度</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {[
                          { title: '主题系统 JSON / CSS / TS 多格式导出', owner: '林澈', status: '进行中', tone: 'brand' as const, pct: 86 },
                          { title: '纯中性双主题色彩与对比度校验', owner: '陈默', status: '已完成', tone: 'success' as const, pct: 100 },
                          { title: '多端自适应导航与容器抽屉回归', owner: '苏晚', status: '评审中', tone: 'warning' as const, pct: 64 },
                        ].map((row) => (
                          <tr key={row.title} className="transition-colors hover:bg-subtle/60">
                            <td className="px-3.5 py-2.5 font-medium text-fg">{row.title}</td>
                            <td className="px-3.5 py-2.5">
                              <span className="inline-flex items-center gap-2 text-fg-secondary">
                                <Avatar name={row.owner} size="sm" />
                                <span>{row.owner}</span>
                              </span>
                            </td>
                            <td className="px-3.5 py-2.5">
                              <Badge size="sm" tone={row.tone} dot>
                                {row.status}
                              </Badge>
                            </td>
                            <td className="px-3.5 py-2.5 text-right">
                              <div className="ml-auto flex w-28 items-center gap-2">
                                <Progress value={row.pct} tone={row.tone} className="flex-1" />
                                <span className="w-8 font-mono text-[11px] tabular-nums text-fg-muted">
                                  {row.pct}%
                                </span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Button & Badge Matrix */}
                  <div className="space-y-3 border-t border-line pt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <Button variant="primary" leadingIcon={<Sparkles size={14} />}>主按钮</Button>
                      <Button variant="secondary">次按钮</Button>
                      <Button variant="outline">线框按钮</Button>
                      <Button variant="soft">柔和强调</Button>
                      <Button variant="ghost">幽灵按钮</Button>
                      <Button variant="danger" leadingIcon={<Trash2 size={14} />}>危险操作</Button>
                      <ButtonGroup>
                        <Button size="sm" variant="secondary">日</Button>
                        <Button size="sm" variant="secondary">周</Button>
                        <Button size="sm" variant="secondary">月</Button>
                      </ButtonGroup>
                      <IconButton label="更多设置" variant="secondary" size="sm">
                        <Settings2 size={14} />
                      </IconButton>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="brand" dot>品牌态</Badge>
                      <Badge tone="success" dot>正常</Badge>
                      <Badge tone="warning" dot>待处理</Badge>
                      <Badge tone="danger" dot>告警</Badge>
                      <Tag tone="brand">Design Token</Tag>
                      <Tag tone="neutral">Enterprise Flat</Tag>
                    </div>
                  </div>

                  <Alert
                    tone="brand"
                    title="所见即所得：当前主题已同步应用于全站与导出文件"
                    description="满意后点击右上角「导出配置文件」，即可下载 .json / .css / .ts 并直接引入你的业务项目。"
                  />
                </CardContent>
              </Card>
            </div>
          )}

          {/* SCENE 2: Forms & Overlays Preview */}
          {previewScene === 'forms' && (
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <div>
                    <CardTitle>表单录入与交互浮层预览</CardTitle>
                    <CardDescription>
                      测试输入框聚焦态、选择器、日期选择器、开关与滑块在当前主题下的手感和比例。
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="secondary" onClick={() => setPreviewDrawerOpen(true)}>
                      预览 Drawer
                    </Button>
                    <Button size="sm" variant="primary" onClick={() => setPreviewDialogOpen(true)}>
                      预览 Dialog
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <Input label="项目名称" defaultValue="Tokeny 品牌视觉系统" clearable />
                    <Select
                      label="部署环境"
                      defaultValue="prod"
                      options={[
                        { value: 'prod', label: '生产集群（Production）' },
                        { value: 'staging', label: '预发灰度（Staging）' },
                        { value: 'dev', label: '本地研发（Development）' },
                      ]}
                    />
                    <DatePicker label="目标上线日期" defaultValue="2026-12-24" />
                    <NumberInput label="并发限流配额" defaultValue={120} min={10} max={1000} step={10} suffix="QPS" />
                  </div>

                  <Textarea
                    label="发布说明"
                    rows={3}
                    defaultValue="应用最新自定义主题配置，统一圆角阶梯与深浅双主题表面对比度。"
                  />

                  <div className="grid grid-cols-1 gap-4 rounded-lg bg-subtle p-3.5 sm:grid-cols-2">
                    <div className="space-y-2.5">
                      <Switch
                        checked={previewToggle}
                        onChange={setPreviewToggle}
                        label="自动同步深浅色主题至顶层浮层"
                      />
                      <Checkbox defaultChecked label="导出时附带双主题 CSS Variables 快照" />
                    </div>
                    <Slider
                      label="灰度发布流量比例"
                      value={previewSlider}
                      min={0}
                      max={100}
                      unit="%"
                      onChange={setPreviewSlider}
                    />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="ghost">重置表单</Button>
                  <Button variant="secondary" onClick={() => setPreviewDialogOpen(true)}>
                    预览弹窗确认
                  </Button>
                  <Button variant="primary" onClick={() => setExportModalOpen(true)}>
                    导出当前主题
                  </Button>
                </CardFooter>
              </Card>
            </div>
          )}

          {/* SCENE 3: Tokens, Contrast & Live Code */}
          {previewScene === 'tokens' && (
            <div className="space-y-4">
              {/* Semantic Swatches */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  { name: 'bg-brand', varKey: '--tkui-brand', cls: 'bg-brand text-brand-foreground' },
                  { name: 'bg-brand-soft', varKey: '--tkui-brand-soft', cls: 'bg-brand-soft text-brand-text' },
                  { name: 'text-brand-text', varKey: '--tkui-brand-text', cls: 'bg-surface border border-line text-brand-text' },
                  { name: 'bg-canvas', varKey: '--tkui-canvas', cls: 'bg-canvas text-fg border border-line' },
                  { name: 'bg-surface', varKey: '--tkui-surface', cls: 'bg-surface text-fg border border-line' },
                  { name: 'bg-muted', varKey: '--tkui-muted', cls: 'bg-muted text-fg border border-line' },
                ].map((tok) => (
                  <div key={tok.name} className="overflow-hidden rounded-lg border border-line bg-surface">
                    <div className={`flex h-14 items-end justify-between p-2.5 font-mono text-[11px] font-medium ${tok.cls}`}>
                      <span>{tok.name}</span>
                      <span className="opacity-85">{rgbTripletToHex(activeVars[tok.varKey])}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 font-mono text-[10.5px] text-fg-muted">
                      <span className="truncate">{tok.varKey}</span>
                      <span className="shrink-0 whitespace-nowrap">{activeVars[tok.varKey]}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* WCAG Contrast & Height / Radius Specimens */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="tk-surface rounded-lg p-tk-card space-y-2.5">
                  <div className="text-[13px] font-medium text-fg">WCAG 2.1 可读性实时校验</div>
                  {[
                    { label: '主按钮前景色 / 品牌底色', ratio: brandBtnContrast },
                    { label: '品牌文字 / 卡片表面', ratio: brandTextContrast },
                    { label: '正文主文字 / 画布底色', ratio: fgCanvasContrast },
                  ].map((row) => {
                    const badge = formatContrastBadge(row.ratio);
                    return (
                      <div key={row.label} className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-fg-secondary">{row.label}</span>
                        <Badge size="sm" tone={badge.tone}>
                          {badge.label}
                        </Badge>
                      </div>
                    );
                  })}
                </div>

                <div className="tk-surface rounded-lg p-tk-card space-y-2.5">
                  <div className="text-[13px] font-medium text-fg">当前控件高度阶梯</div>
                  <div className="grid grid-cols-3 items-end gap-2.5 pt-1">
                    {[
                      { label: 'SM', px: activeVars['--tkui-control-h-sm'], cls: 'h-tk-sm' },
                      { label: 'MD', px: activeVars['--tkui-control-h-md'], cls: 'h-tk-md' },
                      { label: 'LG', px: activeVars['--tkui-control-h-lg'], cls: 'h-tk-lg' },
                    ].map((h) => (
                      <div
                        key={h.label}
                        className={cn(
                          'flex items-center justify-center whitespace-nowrap rounded-lg bg-brand px-2 font-mono text-[11px] font-medium text-brand-foreground',
                          h.cls,
                        )}
                      >
                        {h.label} · {h.px}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Live Code Snapshot */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Segmented
                    size="sm"
                    value={exportFormat}
                    onValueChange={(v) => setExportFormat(v as ExportFormat)}
                    options={[
                      { value: 'json', label: 'JSON 配置' },
                      { value: 'css', label: 'CSS 变量' },
                      { value: 'ts', label: 'TS 模块' },
                    ]}
                  />
                  <Button
                    size="sm"
                    variant="secondary"
                    leadingIcon={<Download size={13} />}
                    onClick={() => handleDownload(exportFormat)}
                  >
                    下载 {exportOutputs[exportFormat].filename}
                  </Button>
                </div>
                <CodeBlock
                  code={exportOutputs[exportFormat].content}
                  language={exportOutputs[exportFormat].language}
                  filename={exportOutputs[exportFormat].filename}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* EXPORT THEME CONFIG MODAL */}
      <Dialog
        open={exportModalOpen}
        onOpenChange={setExportModalOpen}
        size="lg"
        testId="theme-export-dialog"
        title={
          <span className="inline-flex items-center gap-2">
            <Download size={16} className="text-brand-text" />
            <span>导出主题配置文件</span>
          </span>
        }
        description="支持导出为 JSON（可重新导入编辑）、CSS 变量样式表或强类型 TypeScript 配置文件。"
        footer={
          <div className="flex w-full flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs text-fg-muted">
              目标文件：{exportOutputs[exportFormat].filename}
            </span>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="secondary"
                leadingIcon={
                  copiedKey === exportFormat ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />
                }
                onClick={() => void handleCopy(exportFormat)}
              >
                {copiedKey === exportFormat ? '已复制代码' : '复制内容'}
              </Button>
              <Button
                size="sm"
                variant="primary"
                data-testid="theme-export-confirm-download"
                leadingIcon={<Download size={13} />}
                onClick={() => handleDownload(exportFormat)}
              >
                下载 {exportOutputs[exportFormat].filename}
              </Button>
            </div>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <Input
                size="sm"
                label="主题名称（决定导出文件名）"
                value={current.name ?? ''}
                onChange={(e) => commit({ name: e.target.value || undefined })}
                placeholder="tokeny-theme"
              />
            </div>
            <div className="sm:col-span-7 flex flex-col justify-end">
              <div className="mb-1.5 text-[13px] text-fg-secondary">导出格式</div>
              <Segmented
                size="sm"
                block
                value={exportFormat}
                onValueChange={(v) => setExportFormat(v as ExportFormat)}
                options={[
                  { value: 'json', label: 'JSON 配置 (.json)', testId: 'export-fmt-json' },
                  { value: 'css', label: 'CSS 变量 (.css)', testId: 'export-fmt-css' },
                  { value: 'ts', label: 'TS 模块 (.ts)', testId: 'export-fmt-ts' },
                ]}
              />
            </div>
          </div>

          <p className="text-xs text-fg-muted">{exportOutputs[exportFormat].desc}</p>

          <div className="max-h-[340px] overflow-auto rounded-lg border border-line bg-subtle p-3.5 font-mono text-[11.5px] leading-relaxed text-fg-secondary tk-scrollbar">
            <pre>
              <code>{exportOutputs[exportFormat].content}</code>
            </pre>
          </div>
        </div>
      </Dialog>

      {/* IMPORT THEME CONFIG MODAL */}
      <Dialog
        open={importModalOpen}
        onOpenChange={setImportModalOpen}
        size="md"
        testId="theme-import-dialog"
        title={
          <span className="inline-flex items-center gap-2">
            <Upload size={16} className="text-brand-text" />
            <span>导入主题配置文件</span>
          </span>
        }
        description="上传通过主题编辑器导出的 .json 文件，或直接粘贴 ThemeConfig JSON 内容。"
        footer={
          <div className="flex w-full items-center justify-between gap-2">
            <Button
              size="sm"
              variant="secondary"
              leadingIcon={<Upload size={13} />}
              onClick={() => fileInputRef.current?.click()}
            >
              选择本地 .json 文件
            </Button>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="ghost" onClick={() => setImportModalOpen(false)}>
                取消
              </Button>
              <Button
                size="sm"
                variant="primary"
                data-testid="theme-import-apply"
                disabled={!importDraft.trim()}
                onClick={() => applyImportedText(importDraft)}
              >
                解析并应用
              </Button>
            </div>
          </div>
        }
      >
        <div className="space-y-3">
          <Textarea
            label="粘贴 JSON 配置"
            rows={8}
            placeholder={'{\n  "name": "my-theme",\n  "config": { "brandPreset": "blue", "radius": "sm" }\n}'}
            value={importDraft}
            onChange={(e) => {
              setImportDraft(e.target.value);
              if (importError) setImportError(null);
            }}
            error={importError ?? undefined}
          />
        </div>
      </Dialog>

      {/* LIVE OVERLAY PREVIEW DIALOG & DRAWER */}
      <Dialog
        open={previewDialogOpen}
        onOpenChange={setPreviewDialogOpen}
        title="弹窗样式预览"
        description="原生 Top-Layer <dialog> 会自动继承你在主题编辑器中配置的底色、圆角与主色。"
        footer={
          <>
            <Button variant="secondary" onClick={() => setPreviewDialogOpen(false)}>
              关闭
            </Button>
            <Button variant="primary" onClick={() => setPreviewDialogOpen(false)}>
              确认效果
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          <Input label="示例输入框" defaultValue="圆角与聚焦色实时同步" />
          <Alert
            tone="success"
            title="顶层弹窗令牌已对齐"
            description={`当前圆角 ${activeVars['--tkui-radius-lg']}，表面色 ${rgbTripletToHex(activeVars['--tkui-surface'])}`}
          />
        </div>
      </Dialog>

      <Drawer
        open={previewDrawerOpen}
        onOpenChange={setPreviewDrawerOpen}
        side="right"
        size="sm"
        title={
          <span className="inline-flex items-center gap-2">
            <Layers size={15} className="text-brand-text" />
            <span>侧滑抽屉样式预览</span>
          </span>
        }
        description="检查侧滑抽屉在当前主题下的表面对比与内边距节奏。"
        footer={
          <div className="flex w-full justify-end gap-2">
            <Button size="sm" variant="secondary" onClick={() => setPreviewDrawerOpen(false)}>
              关闭
            </Button>
            <Button size="sm" variant="primary" onClick={() => setPreviewDrawerOpen(false)}>
              应用
            </Button>
          </div>
        }
      >
        <div className="space-y-3.5">
          <Input label="配置项名称" defaultValue="全局侧滑抽屉" />
          <Select
            label="对齐方式"
            defaultValue="right"
            options={[
              { value: 'right', label: '右侧滑出' },
              { value: 'left', label: '左侧滑出' },
            ]}
          />
          <Progress label="当前对比度达标率" value={100} tone="success" />
        </div>
      </Drawer>
    </div>
  );
}
