import { type CSSProperties, type ReactNode } from 'react';
import { type AiPanelProps } from './AiPanel';
export type AiAssistantMode = 'closed' | 'floating' | 'docked';
export declare const DEFAULT_AI_DOCK_WIDTH = 380;
export declare const MIN_AI_DOCK_WIDTH = 320;
export declare const MAX_AI_DOCK_WIDTH = 640;
export interface AiAssistantRenderContext {
    mode: Exclude<AiAssistantMode, 'closed'>;
    docked: boolean;
    onToggleDock?: () => void;
    onClose: () => void;
}
export interface AiAssistantShellProps {
    /** 受控展开模式：closed（悬浮图标） / floating（右下角浮窗） / docked（停靠右侧可调宽） */
    mode?: AiAssistantMode;
    defaultMode?: AiAssistantMode;
    onModeChange?: (mode: AiAssistantMode) => void;
    /** 点击悬浮图标后默认展开形态（默认 floating） */
    openMode?: 'floating' | 'docked';
    /** 停靠右侧时的宽度（受控或默认 380px） */
    dockWidth?: number;
    defaultDockWidth?: number;
    minDockWidth?: number;
    maxDockWidth?: number;
    onDockWidthChange?: (width: number) => void;
    /**
     * 定位作用域：
     * - `fixed`（默认）：悬浮图标与浮窗固定在视口右下角，停靠态作为右侧弹性栏渲染（与绘界 DiagramForge 相同）
     * - `contained`：包裹 `children` 工作区，悬浮图标与浮窗限定在容器内，停靠态推挤右侧分栏（适用于嵌入画布与预览沙箱）
     */
    position?: 'fixed' | 'contained';
    /** 悬浮触发器形态：pill（图标 + 文案胶囊，移动端自动降级为圆形图标）或 icon（纯圆形图标） */
    launcherVariant?: 'pill' | 'icon';
    launcherTitle?: string;
    launcherSubtitle?: string;
    /** AI 正在后台运行时在悬浮图标右上角显示绿色呼吸点 */
    streaming?: boolean;
    /** 收起为悬浮图标时是否保持内部面板挂载以保留输入草稿与流式会话（默认 true） */
    keepMounted?: boolean;
    /** 隐藏整个助手入口（如演示/全屏模式） */
    hidden?: boolean;
    /** 直接透传给内置 <AiPanel /> 的属性（与 renderPanel 二选一） */
    panelProps?: AiPanelProps;
    /** 自定义面板渲染函数（可完全替换内部面板，仍保留零卸载浮窗/停靠切换与拖拽调宽） */
    renderPanel?: (ctx: AiAssistantRenderContext) => ReactNode;
    /** `position="contained"` 时的主业务画布内容 */
    children?: ReactNode;
    className?: string;
    panelClassName?: string;
    style?: CSSProperties;
    testId?: string;
}
/**
 * 绘界（DiagramForge）标准三态 AI 对话助手容器：
 * - `closed`：右下角悬浮唤醒胶囊 / 圆形图标（含后台运行呼吸指示点）
 * - `floating`：右下角圆角浮窗，支持一键「停靠到右侧」；移动端自动以居中悬浮浮层展示
 * - `docked`：固定停靠右侧栏（默认 380px），左侧边缘支持拖拽与键盘调整宽度、双击恢复默认，支持一键「切换为浮窗」
 *
 * 浮窗与停靠态共享同一 React 节点位置，切换停靠状态不会卸载内部面板、不会打断流式对话。
 */
export declare function AiAssistantShell({ mode: modeProp, defaultMode, onModeChange, openMode, dockWidth: dockWidthProp, defaultDockWidth, minDockWidth, maxDockWidth, onDockWidthChange, position, launcherVariant, launcherTitle, launcherSubtitle, streaming, keepMounted, hidden, panelProps, renderPanel, children, className, panelClassName, style, testId, }: AiAssistantShellProps): import("react").JSX.Element | null;
