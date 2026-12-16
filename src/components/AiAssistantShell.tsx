import {
  useEffect,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { Sparkles } from 'lucide-react';
import { cn } from '../lib/cn';
import { useWindowSizeClass } from '../lib/useWindowSizeClass';
import { AiPanel, type AiPanelProps } from './AiPanel';

export type AiAssistantMode = 'closed' | 'floating' | 'docked';

export const DEFAULT_AI_DOCK_WIDTH = 380;
export const MIN_AI_DOCK_WIDTH = 320;
export const MAX_AI_DOCK_WIDTH = 640;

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

function clampWidth(w: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, Math.round(w)));
}

/**
 * 绘界（DiagramForge）标准三态 AI 对话助手容器：
 * - `closed`：右下角悬浮唤醒胶囊 / 圆形图标（含后台运行呼吸指示点）
 * - `floating`：右下角圆角浮窗，支持一键「停靠到右侧」；移动端自动以居中悬浮浮层展示
 * - `docked`：固定停靠右侧栏（默认 380px），左侧边缘支持拖拽与键盘调整宽度、双击恢复默认，支持一键「切换为浮窗」
 *
 * 浮窗与停靠态共享同一 React 节点位置，切换停靠状态不会卸载内部面板、不会打断流式对话。
 */
export function AiAssistantShell({
  mode: modeProp,
  defaultMode = 'closed',
  onModeChange,
  openMode = 'floating',
  dockWidth: dockWidthProp,
  defaultDockWidth = DEFAULT_AI_DOCK_WIDTH,
  minDockWidth = MIN_AI_DOCK_WIDTH,
  maxDockWidth = MAX_AI_DOCK_WIDTH,
  onDockWidthChange,
  position = 'fixed',
  launcherVariant = 'pill',
  launcherTitle = 'AI 助手',
  launcherSubtitle = '一句话处理 · 智能协助',
  streaming = false,
  keepMounted = true,
  hidden = false,
  panelProps,
  renderPanel,
  children,
  className,
  panelClassName,
  style,
  testId,
}: AiAssistantShellProps) {
  const { isCompact } = useWindowSizeClass();
  const [innerMode, setInnerMode] = useState<AiAssistantMode>(defaultMode);
  const [innerWidth, setInnerWidth] = useState<number>(defaultDockWidth);
  const [drag, setDrag] = useState<{ pointerId: number; startX: number; startWidth: number } | null>(null);

  const mode = modeProp ?? innerMode;
  const dockWidth = dockWidthProp ?? innerWidth;
  const isStreaming = Boolean(streaming || panelProps?.busy || panelProps?.status === 'thinking');

  const setMode = (next: AiAssistantMode) => {
    if (modeProp === undefined) setInnerMode(next);
    onModeChange?.(next);
  };

  const setWidth = (raw: number) => {
    const next = clampWidth(raw, minDockWidth, maxDockWidth);
    if (dockWidthProp === undefined) setInnerWidth(next);
    onDockWidthChange?.(next);
  };

  const toggleDock = () => {
    setMode(mode === 'docked' ? 'floating' : 'docked');
  };

  const isContained = position === 'contained';
  const compactFloating = isCompact && !isContained;
  const dockedVisible = !hidden && !compactFloating && mode === 'docked';

  if (drag && !dockedVisible) setDrag(null);
  const resizing = drag !== null;

  useEffect(() => {
    if (!resizing || typeof document === 'undefined') return;
    const prevSelect = document.body.style.userSelect;
    document.body.style.userSelect = 'none';
    return () => {
      document.body.style.userSelect = prevSelect;
    };
  }, [resizing]);

  const useIconOnly = launcherVariant === 'icon' || compactFloating;
  const isClosed = mode === 'closed';
  const isFloating = compactFloating || mode === 'floating';
  const shouldRenderAside = !isClosed || keepMounted;

  const assistantNode = hidden ? null : (
    <>
      {isClosed && (
        <div
          data-slot="ai-launcher"
          className={cn(
            'z-40',
            isContained
              ? 'absolute bottom-5 right-5'
              : compactFloating
                ? 'fixed bottom-[84px] right-3.5'
                : 'fixed bottom-8 right-6',
          )}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-full bg-brand/20 blur-md"
          />
          <button
            type="button"
            data-testid={testId ? `${testId}-launcher` : 'ai-assistant-launcher'}
            title={`打开 ${launcherTitle}`}
            aria-label={`打开 ${launcherTitle}`}
            onClick={() => setMode(openMode)}
            className={cn(
              'group relative flex items-center justify-center rounded-full border border-white/15 bg-brand text-brand-foreground shadow-tk-lg transition-all duration-150 hover:bg-brand-hover active:scale-[0.98]',
              useIconOnly
                ? 'h-12 w-12'
                : 'h-12 gap-2.5 pl-3 pr-5 hover:-translate-y-0.5',
            )}
          >
            {useIconOnly ? (
              <Sparkles size={19} className="shrink-0 transition-transform group-hover:rotate-12" />
            ) : (
              <>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/18">
                  <Sparkles size={15} className="shrink-0 transition-transform group-hover:rotate-12" />
                </span>
                <span className="flex flex-col items-start leading-tight">
                  <span className="text-[13px] font-medium tracking-wide">{launcherTitle}</span>
                  {launcherSubtitle && (
                    <span className="text-[10.5px] opacity-85">{launcherSubtitle}</span>
                  )}
                </span>
              </>
            )}
            {isStreaming && (
              <span
                title="AI 正在运行中"
                className={cn(
                  'absolute flex h-3 w-3',
                  useIconOnly ? '-right-0.5 -top-0.5' : 'right-0.5 top-0',
                )}
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-85" />
                <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-surface bg-emerald-400" />
              </span>
            )}
          </button>
        </div>
      )}

      {!isClosed && compactFloating && (
        <div
          aria-hidden="true"
          onClick={() => setMode('closed')}
          className="fixed inset-0 z-30 bg-black/40 animate-tk-fade-in"
        />
      )}

      {shouldRenderAside && (
        <aside
          data-slot="ai-assistant-panel"
          data-mode={isClosed ? 'closed' : isFloating ? 'floating' : 'docked'}
          aria-hidden={isClosed || undefined}
          data-testid={
            isClosed
              ? undefined
              : testId
                ? `${testId}-${isFloating ? 'floating' : 'docked'}`
                : isFloating
                  ? 'ai-floating-panel'
                  : 'ai-docked-panel'
          }
          aria-label={isFloating ? `${launcherTitle}浮窗` : `${launcherTitle}侧边栏`}
          onPointerDown={!isClosed && isFloating ? (e) => e.stopPropagation() : undefined}
          className={cn(
            isClosed
              ? 'hidden'
              : 'flex flex-col overflow-hidden bg-surface text-fg',
            !isClosed &&
              (compactFloating
                ? 'animate-tk-dialog-in fixed inset-x-3 bottom-3 top-[56px] z-40 rounded-2xl border border-line shadow-tk-lg dark:shadow-tk-dark-lg'
                : isFloating
                  ? cn(
                      'animate-tk-dialog-in z-40 rounded-2xl border border-line shadow-tk-lg dark:shadow-tk-dark-lg',
                      isContained
                        ? 'absolute bottom-5 right-5 h-[min(560px,calc(100%-40px))] w-[min(392px,calc(100%-32px))]'
                        : 'fixed bottom-8 right-6 h-[min(640px,calc(100vh-112px))] w-[404px] max-w-[calc(100vw-24px)]',
                    )
                  : 'relative z-20 h-full min-h-0 shrink-0 border-l border-line'),
            panelClassName,
          )}
          style={isClosed || isFloating ? undefined : { width: dockWidth }}
        >
          {/* Left Edge Resize Handle (Docked Mode Only) */}
          {!isClosed && !isFloating && (
            <div
              role="separator"
              aria-orientation="vertical"
              aria-label="调整 AI 助手宽度"
              aria-valuenow={dockWidth}
              aria-valuemin={minDockWidth}
              aria-valuemax={maxDockWidth}
              tabIndex={0}
              data-testid={testId ? `${testId}-resize-handle` : 'ai-dock-resize-handle'}
              title="拖动调整宽度，双击恢复默认"
              onPointerDown={(e) => {
                if (e.button !== 0) return;
                e.preventDefault();
                e.currentTarget.setPointerCapture(e.pointerId);
                setDrag({ pointerId: e.pointerId, startX: e.clientX, startWidth: dockWidth });
              }}
              onPointerMove={(e) => {
                if (!drag || drag.pointerId !== e.pointerId) return;
                setWidth(drag.startWidth + (drag.startX - e.clientX));
              }}
              onPointerUp={(e) => {
                if (!drag || drag.pointerId !== e.pointerId) return;
                e.currentTarget.releasePointerCapture(e.pointerId);
                setDrag(null);
              }}
              onLostPointerCapture={(e) => {
                if (drag?.pointerId === e.pointerId) setDrag(null);
              }}
              onDoubleClick={() => setWidth(defaultDockWidth)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                  e.preventDefault();
                  setWidth(dockWidth + (e.key === 'ArrowLeft' ? 16 : -16));
                }
              }}
              className="group absolute inset-y-0 -left-[3px] z-30 w-1.5 cursor-col-resize touch-none outline-none"
            >
              <span
                className={cn(
                  'pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 transition-colors',
                  resizing
                    ? 'w-0.5 bg-brand'
                    : 'w-px bg-transparent group-hover:w-0.5 group-hover:bg-brand/70 group-focus-visible:w-0.5 group-focus-visible:bg-brand',
                )}
              />
            </div>
          )}

          <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
            {renderPanel ? (
              renderPanel({
                mode: isFloating ? 'floating' : 'docked',
                docked: !isFloating,
                onToggleDock: compactFloating ? undefined : toggleDock,
                onClose: () => setMode('closed'),
              })
            ) : (
              <AiPanel
                {...panelProps}
                docked={!isFloating}
                onToggleDock={compactFloating ? undefined : (panelProps?.onToggleDock ?? toggleDock)}
                onClose={panelProps?.onClose ?? (() => setMode('closed'))}
                className={cn('min-h-0 rounded-none border-0', panelProps?.className)}
              />
            )}
          </div>
        </aside>
      )}
    </>
  );

  if (isContained) {
    return (
      <div
        data-slot="ai-assistant-shell"
        data-testid={testId}
        style={style}
        className={cn('relative flex h-full w-full min-h-0 overflow-hidden', className)}
      >
        <div className="min-w-0 flex-1 overflow-auto">{children}</div>
        {assistantNode}
      </div>
    );
  }

  return assistantNode;
}
