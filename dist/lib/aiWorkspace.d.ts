import { type ReactNode } from 'react';
export interface AiWorkspaceContextEntry {
    id: string;
    label: string;
    value: string;
    /** 可选结构化业务数据（供 Agent/工具调用时读取，不直接渲染到标签） */
    data?: unknown;
    /** 排序权重，数值越大越靠前展示（默认 0） */
    priority?: number;
}
export interface AiActionParameterProperty {
    type: 'string' | 'number' | 'boolean' | 'array' | 'object';
    description?: string;
    enum?: Array<string | number>;
}
export interface AiActionParameterSchema {
    type: 'object';
    properties: Record<string, AiActionParameterProperty>;
    required?: string[];
}
export interface AiActionResult {
    summary?: string;
    data?: unknown;
    /** 可选撤回回调：执行成功后可在 AiApprovalBar / 业务页一键回滚 */
    undo?: () => void | Promise<void>;
}
export interface AiWorkspaceAction<TArgs extends Record<string, unknown> = Record<string, unknown>> {
    name: string;
    title: string;
    description: string;
    parameters?: AiActionParameterSchema;
    /** 高风险/写入类动作设为 true 时先进入待审批队列，经用户确认后再执行 */
    requiresApproval?: boolean;
    handler: (args: TArgs) => AiActionResult | void | Promise<AiActionResult | void>;
}
export interface AiPendingAction {
    id: string;
    actionName: string;
    title: string;
    description?: string;
    args: Record<string, unknown>;
    createdAt: number;
    status: 'pending' | 'running' | 'applied' | 'rejected' | 'error';
    resultSummary?: string;
    errorMessage?: string;
    undo?: () => void | Promise<void>;
}
export interface AiToolDefinition {
    name: string;
    title: string;
    description: string;
    inputSchema: AiActionParameterSchema;
    requiresApproval: boolean;
}
export interface AiWorkspaceValue {
    contexts: AiWorkspaceContextEntry[];
    actions: AiWorkspaceAction[];
    pendingActions: AiPendingAction[];
    recentExecutions: AiPendingAction[];
    registerContext: (entry: AiWorkspaceContextEntry) => () => void;
    registerAction: (action: AiWorkspaceAction) => () => void;
    /** 调度一个已注册动作；若 requiresApproval=true 则自动进入待审批队列 */
    invokeAction: (name: string, args?: Record<string, unknown>, options?: {
        bypassApproval?: boolean;
        description?: string;
    }) => Promise<AiPendingAction | null>;
    approveAction: (pendingId: string) => Promise<void>;
    rejectAction: (pendingId: string) => void;
    approveAll: () => Promise<void>;
    rejectAll: () => void;
    undoExecution: (executionId: string) => Promise<void>;
    /** 导出标准 JSON Schema 工具清单（兼容 MCP / WebMCP / OpenAI / Anthropic Tools） */
    getToolDefinitions: () => AiToolDefinition[];
}
export interface AiWorkspaceProviderProps {
    children: ReactNode;
    /** 初始静态上下文（可选） */
    initialContexts?: AiWorkspaceContextEntry[];
    /** 动作执行完成回调（可用于埋点或向后端回传 tool_result） */
    onActionSettled?: (record: AiPendingAction) => void;
}
export declare function AiWorkspaceProvider({ children, initialContexts, onActionSettled, }: AiWorkspaceProviderProps): import("react").JSX.Element;
/** 读取可选的 AiWorkspace 上下文（在 Provider 外安全返回 null） */
export declare function useAiWorkspaceOptional(): AiWorkspaceValue | null;
/** 读取 AiWorkspace 上下文（必须在 AiWorkspaceProvider 内部使用） */
export declare function useAiWorkspace(): AiWorkspaceValue;
/**
 * 声明当前业务组件暴露给 AI 的上下文（如当前选中节点、表格勾选行、编辑段落）。
 * 组件挂载时自动注册，字段变化时实时同步，卸载时自动清理；
 * 自动对内联 data 对象/数组做结构稳定性对比，调用方无需手动 useMemo。
 */
export declare function useAiContext(entry: AiWorkspaceContextEntry | null | undefined, enabled?: boolean): void;
/**
 * 向当前 AiWorkspace 注册一个可被 AI Agent / 生成式卡片调用的安全前端动作。
 * 自动使用稳定 ref 持有最新 handler 与 parameters，调用方直接传内联字面量也不会触发重复注册。
 */
export declare function useAiAction<TArgs extends Record<string, unknown> = Record<string, unknown>>(action: AiWorkspaceAction<TArgs>, enabled?: boolean): void;
