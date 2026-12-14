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
export declare const TOKENY_CONNECTORS: Record<TokenyConnectorMeta['appId'], TokenyConnectorMeta>;
export declare const TOKENY_DOWNLOAD_URL = "https://tokeny-ai.com/download";
/** 构造与官网 GoMarketDetail 完全一致的 Tokeny 客户端深链 */
export declare function buildTokenyConnectURL(id: number, versionId: number, kind?: 'mcp' | 'skill'): string;
/** 监测浏览器是否在 windowMs 内将焦点交接给本地 Tokeny 客户端（与官网 watchClientLaunch 同算法） */
export declare function watchTokenyClientLaunch(onMissing: () => void, windowMs?: number): () => void;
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
export declare function ConnectTokenyButton({ appId, connectorId, versionId, mcpUrl, variant, iconOnly, label, downloadUrl, testId, className, }: ConnectTokenyButtonProps): import("react").JSX.Element;
