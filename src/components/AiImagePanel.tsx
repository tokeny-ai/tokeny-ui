import { useEffect, useId, useRef, useState } from 'react';
import {
  ChevronRight,
  Dices,
  Download,
  Eraser,
  ImagePlus,
  LoaderCircle,
  SlidersHorizontal,
  Sparkles,
  WandSparkles,
  X,
  Zap,
} from 'lucide-react';
import { cn } from '../lib/cn';
import type { ThemeMode } from '../lib/types';
import { isImeComposing } from '../lib/webPlatform';
import { Badge } from './Badge';
import { Button } from './Button';
import { Slider } from './Controls';
import { Progress } from './DataDisplay';
import { Select, type SelectOption } from './Select';
import { CreditsPill } from './TokenyShell';

export interface AiImageReference {
  id: string;
  src: string;
  label?: string;
  isBlobUrl?: boolean;
}

export interface AiImageResult {
  id: string;
  src: string;
  prompt?: string;
  aspectRatio?: string;
  selected?: boolean;
}

export interface AiImageAspectOption {
  value: string;
  label: string;
  boxClass: string;
}

export interface AiImageGeneratePayload {
  prompt: string;
  aspectRatio: string;
  style: string;
  model: string;
  count: number;
  steps: number;
  guidance: number;
  seed: number;
}

export interface AiImagePanelProps {
  theme?: ThemeMode;
  title?: string;
  subtitle?: string;
  points?: number;
  costPerRun?: number;
  quotaExhausted?: boolean;
  onRecharge?: () => void;
  model?: string;
  modelOptions?: SelectOption[];
  onModelChange?: (model: string) => void;
  prompt?: string;
  defaultPrompt?: string;
  onPromptChange?: (value: string) => void;
  onEnhancePrompt?: (current: string) => string | void;
  aspectRatio?: string;
  aspectOptions?: AiImageAspectOption[];
  onAspectRatioChange?: (value: string) => void;
  stylePresets?: string[];
  references?: AiImageReference[];
  onReferencesChange?: (refs: AiImageReference[]) => void;
  results?: AiImageResult[];
  onSelectResult?: (result: AiImageResult) => void;
  onApplyResult?: (result: AiImageResult) => void;
  onDownloadResult?: (result: AiImageResult) => void;
  busy?: boolean;
  progress?: number;
  onGenerate?: (payload: AiImageGeneratePayload) => void;
  className?: string;
}

const DEFAULT_ASPECTS: AiImageAspectOption[] = [
  { value: '1:1', label: '1:1', boxClass: 'h-4 w-4' },
  { value: '4:3', label: '4:3', boxClass: 'h-3.5 w-[18px]' },
  { value: '3:4', label: '3:4', boxClass: 'h-[18px] w-3.5' },
  { value: '16:9', label: '16:9', boxClass: 'h-3 w-5' },
  { value: '9:16', label: '9:16', boxClass: 'h-5 w-3' },
];

const DEFAULT_STYLES = ['极简扁平', '3D 玻璃质感', '产品架构图', '科技发布海报', '手绘线稿'];

const DEFAULT_IMAGE_MODELS: SelectOption[] = [
  { value: 'tokeny-image-pro', label: 'Tokeny Image Pro', description: '高细节商业级出图 · 4 积分/次' },
  { value: 'tokeny-image-flash', label: 'Tokeny Image Flash', description: '极速草图与方案探索 · 2 积分/次' },
  { value: 'tokeny-vector', label: 'Tokeny Vector', description: '纯净图标与扁平插画 · 3 积分/次' },
];

/**
 * 精致 AI 绘画面板：
 * - 提示词编辑 + 一键润色/清空
 * - 多图参考图上传（自动释放 Blob URL）
 * - 带真实等比矩形框的可视化比例选择器
 * - 风格预设 + 可平滑折叠的高级参数（张数 / 步数 / 引导系数 / 随机种子）
 * - 最近生成结果画廊（选中 / 应用到画布 / 下载 / 复用提示词）
 */
export function AiImagePanel({
  theme,
  title = 'AI 绘画创作',
  subtitle = '描述画面或上传参考图，生成可直接编辑的视觉资产',
  points = 1280,
  costPerRun = 4,
  quotaExhausted = false,
  onRecharge,
  model,
  modelOptions = DEFAULT_IMAGE_MODELS,
  onModelChange,
  prompt,
  defaultPrompt = '',
  onPromptChange,
  onEnhancePrompt,
  aspectRatio,
  aspectOptions = DEFAULT_ASPECTS,
  onAspectRatioChange,
  stylePresets = DEFAULT_STYLES,
  references,
  onReferencesChange,
  results = [],
  onSelectResult,
  onApplyResult,
  onDownloadResult,
  busy = false,
  progress,
  onGenerate,
  className,
}: AiImagePanelProps) {
  const promptId = useId();
  const seedId = useId();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [innerPrompt, setInnerPrompt] = useState(defaultPrompt);
  const [innerModel, setInnerModel] = useState(modelOptions[0]?.value ?? 'tokeny-image-pro');
  const [innerAspect, setInnerAspect] = useState(aspectOptions[0]?.value ?? '1:1');
  const [style, setStyle] = useState(stylePresets[0] ?? '');
  const [innerRefs, setInnerRefs] = useState<AiImageReference[]>([]);
  const [count, setCount] = useState(2);
  const [steps, setSteps] = useState(28);
  const [guidance, setGuidance] = useState(7.5);
  const [seed, setSeed] = useState(() => Math.floor(100000 + Math.random() * 899999));
  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false,
  );

  useEffect(() => {
    if (theme !== 'system' || typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    setSystemDark(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [theme]);

  const isDarkTheme = theme === 'dark' || (theme === 'system' && systemDark);

  const resolvedPrompt = prompt ?? innerPrompt;
  const resolvedModel = model ?? innerModel;
  const resolvedAspect = aspectRatio ?? innerAspect;
  const resolvedRefs = references ?? innerRefs;

  const refsTrack = useRef(innerRefs);
  refsTrack.current = innerRefs;
  useEffect(() => {
    return () => {
      refsTrack.current.forEach((r) => r.isBlobUrl && URL.revokeObjectURL(r.src));
    };
  }, []);

  const setPromptVal = (val: string) => {
    if (prompt === undefined) setInnerPrompt(val);
    onPromptChange?.(val);
  };

  const handleAddRefs = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const remaining = Math.max(0, 4 - resolvedRefs.length);
    const added: AiImageReference[] = Array.from(files)
      .slice(0, remaining)
      .map((file) => ({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        src: URL.createObjectURL(file),
        label: file.name,
        isBlobUrl: true,
      }));
    const next = [...resolvedRefs, ...added];
    if (references === undefined) setInnerRefs(next);
    onReferencesChange?.(next);
  };

  const handleRemoveRef = (refItem: AiImageReference) => {
    if (refItem.isBlobUrl) URL.revokeObjectURL(refItem.src);
    const next = resolvedRefs.filter((r) => r.id !== refItem.id);
    if (references === undefined) setInnerRefs(next);
    onReferencesChange?.(next);
  };

  const submit = () => {
    const trimmed = resolvedPrompt.trim();
    if (!trimmed || busy || quotaExhausted) return;
    onGenerate?.({
      prompt: trimmed,
      aspectRatio: resolvedAspect,
      style,
      model: resolvedModel,
      count,
      steps,
      guidance,
      seed,
    });
  };

  const currentResult = results.find((r) => r.selected) ?? results[0];

  return (
    <section
      data-theme={theme}
      className={cn(
        isDarkTheme && 'dark',
        'flex h-full min-h-[640px] flex-col overflow-hidden rounded-xl border border-line bg-surface text-fg',
        className,
      )}
    >
      {/* Header */}
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand text-brand-foreground">
            <WandSparkles size={15} />
          </span>
          <div className="min-w-0">
            <div className="truncate text-[13px] font-bold text-fg">{title}</div>
            <div className="truncate text-[11px] text-fg-muted">{subtitle}</div>
          </div>
        </div>
        <CreditsPill points={points} onClick={onRecharge} />
      </header>

      {/* Model bar */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-line bg-subtle/60 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-fg-muted">模型</span>
          <Badge size="sm" tone="brand">
            {costPerRun * count} 积分 / 次
          </Badge>
        </div>
        <div className="w-52">
          <Select
            size="sm"
            value={resolvedModel}
            options={modelOptions}
            onValueChange={(val) => {
              if (!val) return;
              if (model === undefined) setInnerModel(val);
              onModelChange?.(val);
            }}
          />
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 space-y-5 overflow-y-auto px-4 py-4 tk-scrollbar">
        {/* Prompt */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor={promptId} className="text-xs font-semibold text-fg-secondary">
              画面描述
            </label>
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  const enhanced = onEnhancePrompt?.(resolvedPrompt);
                  if (typeof enhanced === 'string') {
                    setPromptVal(enhanced);
                  } else if (resolvedPrompt.trim()) {
                    setPromptVal(`${resolvedPrompt.trim()}，柔和漫射光，高细节质感，干净构图，商业级视觉呈现`);
                  }
                }}
                className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold text-brand transition hover:bg-brand-soft dark:hover:bg-brand/15"
              >
                <Sparkles size={11} />
                润色
              </button>
              {resolvedPrompt && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => setPromptVal('')}
                  className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] text-fg-muted transition hover:bg-muted hover:text-fg"
                >
                  <Eraser size={11} />
                  清空
                </button>
              )}
              <span className="ml-1 font-mono text-[10.5px] tabular-nums text-fg-dim">
                {resolvedPrompt.length}/2000
              </span>
            </div>
          </div>
          <textarea
            id={promptId}
            rows={4}
            maxLength={2000}
            value={resolvedPrompt}
            disabled={busy || quotaExhausted}
            onChange={(event) => setPromptVal(event.target.value)}
            onKeyDown={(event) => {
              if (isImeComposing(event)) return;
              if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
                event.preventDefault();
                submit();
              }
            }}
            placeholder="描述主体、构图、材质、光影与留白区域，例如：极简 SaaS 产品发布主视觉海报，蓝紫色渐层玻璃卡片，顶部留出标题空间..."
            className="w-full resize-none rounded-xl border border-line-strong bg-subtle/50 p-3 text-[13px] leading-relaxed text-fg outline-none transition placeholder:text-fg-dim focus:border-brand focus:bg-surface focus:ring-2 focus:ring-brand/20"
          />
        </div>

        {/* Style Presets */}
        {stylePresets.length > 0 && (
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-fg-secondary">视觉风格</span>
              <span className="text-[11px] text-fg-dim">{style}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {stylePresets.map((preset) => {
                const active = style === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    disabled={busy}
                    onClick={() => setStyle(preset)}
                    className={cn(
                      'rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all duration-150',
                      active
                        ? 'border-brand bg-brand-soft text-brand-text dark:border-brand/60 dark:bg-brand/20'
                        : 'border-line bg-surface text-fg-secondary hover:border-line-strong hover:bg-subtle hover:text-fg',
                    )}
                  >
                    {preset}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Visual Aspect Ratio Selector */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-fg-secondary">画面比例</span>
            <span className="font-mono text-[11px] font-semibold text-fg-muted">{resolvedAspect}</span>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {aspectOptions.map((opt) => {
              const active = resolvedAspect === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  disabled={busy}
                  onClick={() => {
                    if (aspectRatio === undefined) setInnerAspect(opt.value);
                    onAspectRatioChange?.(opt.value);
                  }}
                  className={cn(
                    'flex flex-col items-center justify-center gap-1.5 rounded-xl border py-2.5 transition-all duration-150',
                    active
                      ? 'border-brand bg-brand-soft/80 text-brand-text dark:border-brand/70 dark:bg-brand/20'
                      : 'border-line bg-surface text-fg-muted hover:border-line-strong hover:bg-subtle hover:text-fg',
                  )}
                >
                  <span className="flex h-6 items-center justify-center">
                    <span
                      className={cn(
                        'block rounded-[3px] border-[1.75px] transition-colors',
                        opt.boxClass,
                        active ? 'border-brand bg-brand/15' : 'border-current opacity-65',
                      )}
                    />
                  </span>
                  <span className="font-mono text-[11px] font-semibold leading-none">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Reference Images */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-fg-secondary">参考图（垫图 / 风格参考）</span>
            <span className="font-mono text-[11px] text-fg-dim">{resolvedRefs.length}/4</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {resolvedRefs.map((refItem) => (
              <div
                key={refItem.id}
                className="group relative aspect-square overflow-hidden rounded-xl border border-line bg-subtle"
              >
                <img src={refItem.src} alt={refItem.label ?? '参考图'} className="h-full w-full object-cover" />
                <button
                  type="button"
                  aria-label={`移除 ${refItem.label ?? '参考图'}`}
                  onClick={() => handleRemoveRef(refItem)}
                  className="absolute right-1 top-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-white opacity-0 transition focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white group-hover:opacity-100"
                >
                  <X size={11} />
                </button>
              </div>
            ))}
            {resolvedRefs.length < 4 && (
              <button
                type="button"
                disabled={busy}
                onClick={() => fileInputRef.current?.click()}
                className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-line-strong bg-subtle/50 text-fg-muted transition hover:border-brand hover:bg-brand-soft/40 hover:text-brand"
              >
                <ImagePlus size={17} />
                <span className="text-[10.5px] font-medium">添加参考图</span>
              </button>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            hidden
            multiple
            accept="image/*"
            onChange={(event) => {
              handleAddRefs(event.target.files);
              event.target.value = '';
            }}
          />
        </div>

        {/* Collapsible Advanced Params (native <details> prevents hidden Tab stops) */}
        <details className="tk-collapse-item overflow-hidden rounded-xl border border-line bg-subtle/45">
          <summary className="flex w-full cursor-pointer list-none items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-fg-secondary transition hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/35">
            <span className="inline-flex items-center gap-1.5">
              <SlidersHorizontal size={13} aria-hidden="true" className="text-fg-muted" />
              高级参数
              <span className="font-normal text-fg-dim">
                （{count} 张 · {steps} 步 · CFG {guidance}）
              </span>
            </span>
            <ChevronRight
              size={14}
              aria-hidden="true"
              className="tk-collapse-chevron shrink-0 text-fg-muted transition-transform duration-200"
            />
          </summary>

          <div className="space-y-3.5 border-t border-line px-3.5 py-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-fg-secondary">生成数量</span>
              <div className="inline-flex items-center gap-1">
                {[1, 2, 3, 4].map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={count === n}
                    onClick={() => setCount(n)}
                    className={cn(
                      'h-7 w-7 rounded-lg text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35',
                      count === n
                        ? 'bg-brand text-brand-foreground shadow-tk-xs'
                        : 'border border-line bg-surface text-fg-secondary hover:bg-muted',
                    )}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <Slider label="采样步数 (Steps)" value={steps} min={10} max={50} step={2} onChange={setSteps} />
            <Slider label="提示词引导 (CFG)" value={guidance} min={1} max={15} step={0.5} onChange={setGuidance} />

            <div className="flex items-center justify-between gap-2">
              <label htmlFor={seedId} className="text-xs font-semibold text-fg-secondary">
                随机种子 (Seed)
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  id={seedId}
                  type="number"
                  value={seed}
                  onChange={(event) => setSeed(Number(event.target.value) || 0)}
                  className="h-7 w-24 rounded-lg border border-line-strong bg-surface px-2 text-right font-mono text-xs text-fg outline-none focus:border-brand"
                />
                <button
                  type="button"
                  aria-label="随机生成种子"
                  title="随机种子"
                  onClick={() => setSeed(Math.floor(100000 + Math.random() * 899999))}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-line-strong bg-surface text-fg-muted transition hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35"
                >
                  <Dices size={13} />
                </button>
              </div>
            </div>
          </div>
        </details>

        {/* Progress */}
        {busy && (
          <div className="rounded-xl border border-brand-border bg-brand-soft/40 p-3 dark:border-brand/35 dark:bg-brand/10">
            <Progress value={progress ?? 64} label="正在渲染画面..." />
          </div>
        )}

        {/* Quota bar */}
        {quotaExhausted && (
          <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:border-amber-500/35 dark:bg-amber-500/15 dark:text-amber-200">
            <span className="flex items-center gap-1.5 font-medium">
              <Zap size={14} />
              积分不足，无法继续生成
            </span>
            <Button size="sm" variant="primary" onClick={onRecharge}>
              立即充值
            </Button>
          </div>
        )}

        {/* Recent Results Gallery */}
        {results.length > 0 && (
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-fg-secondary">最近生成</span>
              {currentResult && (
                <button
                  type="button"
                  onClick={() => onDownloadResult?.(currentResult)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
                >
                  <Download size={12} />
                  下载选中
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {results.map((res) => (
                <div
                  key={res.id}
                  onClick={() => onSelectResult?.(res)}
                  className={cn(
                    'group relative cursor-pointer overflow-hidden rounded-xl border bg-subtle transition-all',
                    res.selected
                      ? 'border-brand ring-2 ring-brand/25'
                      : 'border-line hover:border-line-strong',
                  )}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={res.src}
                      alt={res.prompt ?? '生成结果'}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-1 px-2.5 py-2 text-[11px]">
                    <span className="truncate font-medium text-fg-secondary">
                      {res.selected ? '已选中' : (res.aspectRatio ?? '候选图')}
                    </span>
                    <div className="flex items-center gap-1">
                      {onApplyResult && (
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            onApplyResult(res);
                          }}
                          className="rounded-md bg-brand-soft px-1.5 py-0.5 text-[10.5px] font-semibold text-brand-text hover:bg-brand hover:text-brand-foreground dark:bg-brand/20"
                        >
                          应用
                        </button>
                      )}
                      {onDownloadResult && (
                        <button
                          type="button"
                          aria-label="下载此图"
                          onClick={(event) => {
                            event.stopPropagation();
                            onDownloadResult(res);
                          }}
                          className="inline-flex h-6 w-6 items-center justify-center rounded text-fg-muted hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35"
                        >
                          <Download size={11} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Submit */}
      <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-line bg-surface px-4 py-3">
        <span className="text-[11px] text-fg-dim">Ctrl / ⌘ + Enter 立即生成</span>
        <Button
          variant="primary"
          size="md"
          disabled={!resolvedPrompt.trim() || busy || quotaExhausted}
          leadingIcon={busy ? <LoaderCircle size={14} className="animate-spin" /> : <WandSparkles size={14} />}
          onClick={submit}
        >
          {busy ? '生成中...' : `生成 ${count} 张图片`}
        </Button>
      </footer>
    </section>
  );
}
