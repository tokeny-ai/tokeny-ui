import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, ExternalLink, Plug } from 'lucide-react';
import { cn } from '../lib/cn';
import { Button } from './Button';
import { Dialog } from './Overlay';

export interface TokenyConnectorMeta {
  appId: 'diagramforge' | 'inkgrid' | 'phasegrid' | 'taskgrid';
  name: string;
  slug: string;
  id: number;
  versionId: number;
  mcpUrl: string;
  marketUrl: string;
}

/** Tokeny 官方生态应用 MCP 插件市场权威映射（与官网 tokeny://marketplace/install 协议完全一致） */
export const TOKENY_CONNECTORS: Record<TokenyConnectorMeta['appId'], TokenyConnectorMeta> = {
  diagramforge: {
    appId: 'diagramforge',
    name: '绘界 DiagramForge',
    slug: 'tokeny-diagramforge',
    id: 490,
    versionId: 483,
    mcpUrl: 'https://diagram.tokeny-ai.com/mcp',
    marketUrl: 'https://tokeny-ai.com/mcp/tokeny-diagramforge',
  },
  inkgrid: {
    appId: 'inkgrid',
    name: '墨格报表 InkGrid',
    slug: 'tokeny-inkgrid',
    id: 491,
    versionId: 484,
    mcpUrl: 'https://inkgrid.tokeny-ai.com/mcp',
    marketUrl: 'https://tokeny-ai.com/mcp/tokeny-inkgrid',
  },
  phasegrid: {
    appId: 'phasegrid',
    name: '序格 PhaseGrid',
    slug: 'tokeny-phasegrid',
    id: 492,
    versionId: 485,
    mcpUrl: 'https://phasegrid.tokeny-ai.com/mcp',
    marketUrl: 'https://tokeny-ai.com/mcp/tokeny-phasegrid',
  },
  taskgrid: {
    appId: 'taskgrid',
    name: '事格 TaskGrid',
    slug: 'tokeny-taskgrid',
    id: 494,
    versionId: 487,
    mcpUrl: 'https://taskgrid.tokeny-ai.com/mcp',
    marketUrl: 'https://tokeny-ai.com/mcp/tokeny-taskgrid',
  },
};

export const TOKENY_DOWNLOAD_URL = 'https://tokeny-ai.com/download';

/** 构造与官网 GoMarketDetail 完全一致的 Tokeny 客户端深链 */
export function buildTokenyConnectURL(id: number, versionId: number, kind: 'mcp' | 'skill' = 'mcp'): string {
  const params = new URLSearchParams({
    kind,
    id: String(id),
    versionId: String(versionId),
  });
  return `tokeny://marketplace/install?${params.toString()}`;
}

/** 监测浏览器是否在 windowMs 内将焦点交接给本地 Tokeny 客户端（与官网 watchClientLaunch 同算法） */
export function watchTokenyClientLaunch(onMissing: () => void, windowMs = 2000): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }
  let handed = false;
  const onBlur = () => {
    handed = true;
  };
  const onVisibility = () => {
    if (document.visibilityState === 'hidden') handed = true;
  };
  const stop = () => {
    window.clearTimeout(timer);
    window.removeEventListener('blur', onBlur);
    window.removeEventListener('pagehide', onBlur);
    document.removeEventListener('visibilitychange', onVisibility);
  };
  window.addEventListener('blur', onBlur);
  window.addEventListener('pagehide', onBlur);
  document.addEventListener('visibilitychange', onVisibility);
  const timer = window.setTimeout(() => {
    stop();
    if (!handed && document.visibilityState === 'visible' && document.hasFocus()) {
      onMissing();
    }
  }, windowMs);
  return stop;
}

export interface ConnectTokenyButtonProps {
  /** 应用标识（自动解析对应的官方 MCP 插件 ID、版本与地址） */
  appId: TokenyConnectorMeta['appId'];
  /** 可选覆盖插件资源 ID */
  connectorId?: number;
  /** 可选覆盖插件发布版本 ID */
  versionId?: number;
  /** 可选覆盖 MCP 服务地址（用于降级弹窗展示复制） */
  mcpUrl?: string;
  /** 按钮显示形态：pill（顶栏紧凑胶囊）| button（常规按钮）| card（设置/MCP 面板醒目卡片） */
  variant?: 'pill' | 'button' | 'card';
  /** 顶栏窄屏仅显示图标 */
  iconOnly?: boolean;
  /** 自定义文案，默认“连接 Tokeny” */
  label?: string;
  /** 下载客户端地址，默认 https://tokeny-ai.com/download */
  downloadUrl?: string;
  testId?: string;
  className?: string;
}

/**
 * 一键调起 Tokeny 桌面端并连接当前生态应用的官方 MCP 服务。
 * 协议与官网插件详情页 100% 一致（tokeny://marketplace/install?kind=mcp&id=...&versionId=...），
 * 若 2 秒内未检测到客户端唤起，自动弹出下载与手动 MCP 连接引导弹窗。
 */
export function ConnectTokenyButton({
  appId,
  connectorId,
  versionId,
  mcpUrl,
  variant = 'pill',
  iconOnly = false,
  label,
  downloadUrl = TOKENY_DOWNLOAD_URL,
  testId = 'connect-tokeny-btn',
  className,
}: ConnectTokenyButtonProps) {
  const meta = TOKENY_CONNECTORS[appId];
  const resolvedId = connectorId ?? meta.id;
  const resolvedVersionId = versionId ?? meta.versionId;
  const resolvedMcpUrl = mcpUrl || meta.mcpUrl;
  const deepLink = buildTokenyConnectURL(resolvedId, resolvedVersionId, 'mcp');

  const [fallbackOpen, setFallbackOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const stopWatchRef = useRef<(() => void) | null>(null);

  useEffect(() => () => stopWatchRef.current?.(), []);

  const handleLaunch = () => {
    stopWatchRef.current?.();
    stopWatchRef.current = watchTokenyClientLaunch(() => {
      setFallbackOpen(true);
    }, 2000);
  };

  const handleCopyMcp = async () => {
    try {
      await navigator.clipboard.writeText(resolvedMcpUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore clipboard denied */
    }
  };

  const btnText = label ?? (variant === 'card' ? '在 Tokeny 中连接' : '连接 Tokeny');

  const fallbackDialog = (
    <Dialog
      open={fallbackOpen}
      onOpenChange={setFallbackOpen}
      size="sm"
      title={`在 Tokeny 中连接「${meta.name}」`}
      description="如果浏览器没有自动调起 Tokeny 桌面端，请确认已安装 Tokeny 客户端，或点击下方重新调起。"
      footer={
        <div className="flex flex-wrap items-center justify-end gap-2">
          <Button variant="ghost" size="sm" onClick={() => setFallbackOpen(false)}>
            关闭
          </Button>
          <a
            href={downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-fg transition hover:bg-muted"
          >
            <Download size={13} />
            <span>免费下载 Tokeny</span>
          </a>
          <a
            href={deepLink}
            onClick={handleLaunch}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-brand px-3 text-xs font-semibold text-white transition hover:bg-brand-hover"
          >
            <Plug size={13} />
            <span>重新调起 Tokeny</span>
          </a>
        </div>
      }
    >
      <div className="flex flex-col gap-3 text-xs text-fg-muted">
        <div className="rounded-xl border border-border bg-subtle p-3">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span className="font-medium text-fg">官方 MCP 服务地址（支持 OAuth 2.1 一键授权）</span>
            <button
              type="button"
              onClick={handleCopyMcp}
              className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-fg transition hover:bg-muted"
            >
              {copied ? <Check size={12} className="text-emerald-600 dark:text-emerald-400" /> : <Copy size={12} />}
              <span>{copied ? '已复制' : '复制'}</span>
            </button>
          </div>
          <code className="block break-all rounded-lg bg-surface px-2.5 py-1.5 font-mono text-[11px] text-fg">
            {resolvedMcpUrl}
          </code>
        </div>
        <div className="flex items-center justify-between text-[11px]">
          <span>也可在 Tokeny 桌面端「插件 → 市场」中直接搜索连接。</span>
          <a
            href={meta.marketUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 font-medium text-brand-text hover:underline"
          >
            <span>插件详情</span>
            <ExternalLink size={11} />
          </a>
        </div>
      </div>
    </Dialog>
  );

  if (variant === 'card') {
    return (
      <>
        <div
          className={cn(
            'flex flex-col gap-3 rounded-xl border border-amber-200/80 bg-amber-50/70 p-4 dark:border-amber-500/30 dark:bg-amber-500/10 sm:flex-row sm:items-center sm:justify-between',
            className,
          )}
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-sm font-semibold text-fg">
              <Plug size={15} className="shrink-0 text-amber-600 dark:text-amber-400" />
              <span>一键连接到 Tokeny 桌面端</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-fg-muted">
              通过 OAuth 2.1 在线授权直接连接当前空间，无需手动复制 API Key，即可在 Tokeny 对话中直接读写并操作「{meta.name}」。
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={deepLink}
              onClick={handleLaunch}
              data-testid={testId}
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg bg-amber-500 px-3.5 text-xs font-semibold text-white shadow-xs transition hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/50"
            >
              <Plug size={14} />
              <span>{btnText}</span>
            </a>
          </div>
        </div>
        {fallbackDialog}
      </>
    );
  }

  if (variant === 'button') {
    return (
      <>
        <a
          href={deepLink}
          onClick={handleLaunch}
          data-testid={testId}
          title={`在 Tokeny 桌面端一键连接「${meta.name}」MCP 服务`}
          className={cn(
            'inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-amber-300/80 bg-amber-500 px-3 text-xs font-semibold text-white transition hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/50',
            className,
          )}
        >
          <Plug size={13} className="shrink-0" />
          {!iconOnly && <span>{btnText}</span>}
        </a>
        {fallbackDialog}
      </>
    );
  }

  // Default: compact 32px header pill aligned with CreditsPill & TokenyUserMenu
  return (
    <>
      <a
        href={deepLink}
        onClick={handleLaunch}
        data-testid={testId}
        title={`在 Tokeny 桌面端一键连接「${meta.name}」MCP 服务`}
        className={cn(
          'inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-brand-border/80 bg-brand-soft/75 px-3 text-xs font-semibold text-brand-text transition hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 dark:border-brand/40 dark:bg-brand/15 dark:text-brand-text dark:hover:bg-brand/25',
          iconOnly && 'w-8 justify-center px-0',
          className,
        )}
      >
        <Plug size={13} className="shrink-0" />
        {!iconOnly && <span>{btnText}</span>}
      </a>
      {fallbackDialog}
    </>
  );
}
