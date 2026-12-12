import type { ThemeMode } from '../lib/types';
import { type SelectOption } from './Select';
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
/**
 * 精致 AI 绘画面板：
 * - 提示词编辑 + 一键润色/清空
 * - 多图参考图上传（自动释放 Blob URL）
 * - 带真实等比矩形框的可视化比例选择器
 * - 风格预设 + 可平滑折叠的高级参数（张数 / 步数 / 引导系数 / 随机种子）
 * - 最近生成结果画廊（选中 / 应用到画布 / 下载 / 复用提示词）
 */
export declare function AiImagePanel({ theme, title, subtitle, points, costPerRun, quotaExhausted, onRecharge, model, modelOptions, onModelChange, prompt, defaultPrompt, onPromptChange, onEnhancePrompt, aspectRatio, aspectOptions, onAspectRatioChange, stylePresets, references, onReferencesChange, results, onSelectResult, onApplyResult, onDownloadResult, busy, progress, onGenerate, className, }: AiImagePanelProps): import("react").JSX.Element;
