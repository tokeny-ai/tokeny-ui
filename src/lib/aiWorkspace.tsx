import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

/* ─────────────────────────────────────────────────────────────────────────────
 * AiWorkspace — Framework-agnostic Context & Action Bridge for Embedded AI
 *
 * Lets any business component (DataTable, Form, Canvas, Document Editor) expose
 * live context chips and safe, schema-typed frontend actions (with optional
 * human-in-the-loop approval & undo) to AiPanel, AiApprovalBar, and WebMCP/LLM
 * tool callers — with zero backend lock-in.
 * ───────────────────────────────────────────────────────────────────────────── */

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
  invokeAction: (
    name: string,
    args?: Record<string, unknown>,
    options?: { bypassApproval?: boolean; description?: string },
  ) => Promise<AiPendingAction | null>;
  approveAction: (pendingId: string) => Promise<void>;
  rejectAction: (pendingId: string) => void;
  approveAll: () => Promise<void>;
  rejectAll: () => void;
  undoExecution: (executionId: string) => Promise<void>;
  /** 导出标准 JSON Schema 工具清单（兼容 MCP / WebMCP / OpenAI / Anthropic Tools） */
  getToolDefinitions: () => AiToolDefinition[];
}

const AiWorkspaceContext = createContext<AiWorkspaceValue | null>(null);

export interface AiWorkspaceProviderProps {
  children: ReactNode;
  /** 初始静态上下文（可选） */
  initialContexts?: AiWorkspaceContextEntry[];
  /** 动作执行完成回调（可用于埋点或向后端回传 tool_result） */
  onActionSettled?: (record: AiPendingAction) => void;
}

let actionSeq = 1;

export function AiWorkspaceProvider({
  children,
  initialContexts = [],
  onActionSettled,
}: AiWorkspaceProviderProps) {
  const [contextMap, setContextMap] = useState<Record<string, AiWorkspaceContextEntry>>(() => {
    const map: Record<string, AiWorkspaceContextEntry> = {};
    for (const item of initialContexts) map[item.id] = item;
    return map;
  });
  const [actionMap, setActionMap] = useState<Record<string, AiWorkspaceAction>>({});
  const actionMapRef = useRef<Record<string, AiWorkspaceAction>>({});
  actionMapRef.current = actionMap;

  const [pendingActions, setPendingActions] = useState<AiPendingAction[]>([]);
  const pendingRef = useRef<AiPendingAction[]>([]);
  pendingRef.current = pendingActions;

  const [recentExecutions, setRecentExecutions] = useState<AiPendingAction[]>([]);
  const recentRef = useRef<AiPendingAction[]>([]);
  recentRef.current = recentExecutions;

  const settledRef = useRef(onActionSettled);
  settledRef.current = onActionSettled;

  const registerContext = useCallback((entry: AiWorkspaceContextEntry) => {
    setContextMap((prev) => ({ ...prev, [entry.id]: entry }));
    return () => {
      setContextMap((prev) => {
        if (!(entry.id in prev)) return prev;
        const next = { ...prev };
        delete next[entry.id];
        return next;
      });
    };
  }, []);

  const registerAction = useCallback((action: AiWorkspaceAction) => {
    setActionMap((prev) => ({ ...prev, [action.name]: action }));
    return () => {
      setActionMap((prev) => {
        if (prev[action.name] !== action) return prev;
        const next = { ...prev };
        delete next[action.name];
        return next;
      });
    };
  }, []);

  const executeRecord = useCallback(async (record: AiPendingAction) => {
    const action = actionMapRef.current[record.actionName];
    if (!action) {
      const failed: AiPendingAction = {
        ...record,
        status: 'error',
        errorMessage: `未找到已注册动作：${record.actionName}`,
      };
      setPendingActions((prev) => prev.filter((item) => item.id !== record.id));
      setRecentExecutions((prev) => [failed, ...prev].slice(0, 12));
      settledRef.current?.(failed);
      return failed;
    }

    setPendingActions((prev) =>
      prev.map((item) => (item.id === record.id ? { ...item, status: 'running' } : item)),
    );

    try {
      const result = await action.handler(record.args);
      const applied: AiPendingAction = {
        ...record,
        status: 'applied',
        resultSummary: result?.summary ?? `已执行「${action.title}」`,
        undo: result?.undo,
      };
      setPendingActions((prev) => prev.filter((item) => item.id !== record.id));
      setRecentExecutions((prev) => [applied, ...prev].slice(0, 12));
      settledRef.current?.(applied);
      return applied;
    } catch (err) {
      const failed: AiPendingAction = {
        ...record,
        status: 'error',
        errorMessage: err instanceof Error ? err.message : String(err),
      };
      setPendingActions((prev) => prev.filter((item) => item.id !== record.id));
      setRecentExecutions((prev) => [failed, ...prev].slice(0, 12));
      settledRef.current?.(failed);
      return failed;
    }
  }, []);

  const invokeAction = useCallback(
    async (
      name: string,
      args: Record<string, unknown> = {},
      options?: { bypassApproval?: boolean; description?: string },
    ): Promise<AiPendingAction | null> => {
      const action = actionMapRef.current[name];
      if (!action) return null;

      const record: AiPendingAction = {
        id: `ai-act-${actionSeq++}`,
        actionName: action.name,
        title: action.title,
        description: options?.description ?? action.description,
        args,
        createdAt: Date.now(),
        status: 'pending',
      };

      if (action.requiresApproval && !options?.bypassApproval) {
        setPendingActions((prev) => [...prev, record]);
        return record;
      }

      return executeRecord(record);
    },
    [executeRecord],
  );

  const approveAction = useCallback(
    async (pendingId: string) => {
      const target = pendingRef.current.find((item) => item.id === pendingId);
      if (!target || target.status === 'running') return;
      await executeRecord(target);
    },
    [executeRecord],
  );

  const rejectAction = useCallback((pendingId: string) => {
    const target = pendingRef.current.find((item) => item.id === pendingId);
    if (!target) return;
    setPendingActions((prev) => prev.filter((item) => item.id !== pendingId));
    const rejected: AiPendingAction = { ...target, status: 'rejected' };
    setRecentExecutions((prev) => [rejected, ...prev].slice(0, 12));
    settledRef.current?.(rejected);
  }, []);

  const approveAll = useCallback(async () => {
    const snapshot = [...pendingRef.current];
    for (const item of snapshot) {
      if (item.status === 'pending') {
        await executeRecord(item);
      }
    }
  }, [executeRecord]);

  const rejectAll = useCallback(() => {
    const snapshot = [...pendingRef.current];
    if (snapshot.length === 0) return;
    setPendingActions([]);
    const rejectedItems = snapshot.map((item) => ({ ...item, status: 'rejected' as const }));
    setRecentExecutions((prev) => [...rejectedItems, ...prev].slice(0, 12));
    for (const item of rejectedItems) settledRef.current?.(item);
  }, []);

  const undoExecution = useCallback(async (executionId: string) => {
    const target = recentRef.current.find((item) => item.id === executionId);
    if (!target?.undo) return;
    await target.undo();
    setRecentExecutions((prev) =>
      prev.map((item) =>
        item.id === executionId
          ? { ...item, undo: undefined, resultSummary: `${item.resultSummary ?? item.title}（已撤回）` }
          : item,
      ),
    );
  }, []);

  const contexts = useMemo(
    () =>
      Object.values(contextMap).sort(
        (a, b) => (b.priority ?? 0) - (a.priority ?? 0) || a.id.localeCompare(b.id),
      ),
    [contextMap],
  );

  const actions = useMemo(() => Object.values(actionMap), [actionMap]);

  const getToolDefinitions = useCallback((): AiToolDefinition[] => {
    return Object.values(actionMapRef.current).map((action) => ({
      name: action.name,
      title: action.title,
      description: action.description,
      inputSchema: action.parameters ?? { type: 'object', properties: {} },
      requiresApproval: Boolean(action.requiresApproval),
    }));
  }, []);

  const value = useMemo<AiWorkspaceValue>(
    () => ({
      contexts,
      actions,
      pendingActions,
      recentExecutions,
      registerContext,
      registerAction,
      invokeAction,
      approveAction,
      rejectAction,
      approveAll,
      rejectAll,
      undoExecution,
      getToolDefinitions,
    }),
    [
      contexts,
      actions,
      pendingActions,
      recentExecutions,
      registerContext,
      registerAction,
      invokeAction,
      approveAction,
      rejectAction,
      approveAll,
      rejectAll,
      undoExecution,
      getToolDefinitions,
    ],
  );

  return <AiWorkspaceContext.Provider value={value}>{children}</AiWorkspaceContext.Provider>;
}

/** 读取可选的 AiWorkspace 上下文（在 Provider 外安全返回 null） */
export function useAiWorkspaceOptional(): AiWorkspaceValue | null {
  return useContext(AiWorkspaceContext);
}

/** 读取 AiWorkspace 上下文（必须在 AiWorkspaceProvider 内部使用） */
export function useAiWorkspace(): AiWorkspaceValue {
  const ctx = useContext(AiWorkspaceContext);
  if (!ctx) {
    throw new Error('useAiWorkspace must be used within an <AiWorkspaceProvider>.');
  }
  return ctx;
}

function safeStableKey(value: unknown): string {
  if (value === undefined) return '';
  if (value === null || typeof value !== 'object') return String(value);
  try {
    return JSON.stringify(value);
  } catch {
    return 'non-serializable';
  }
}

/**
 * 声明当前业务组件暴露给 AI 的上下文（如当前选中节点、表格勾选行、编辑段落）。
 * 组件挂载时自动注册，字段变化时实时同步，卸载时自动清理；
 * 自动对内联 data 对象/数组做结构稳定性对比，调用方无需手动 useMemo。
 */
export function useAiContext(entry: AiWorkspaceContextEntry | null | undefined, enabled = true) {
  const ws = useAiWorkspaceOptional();
  const registerContext = ws?.registerContext;

  const id = entry?.id;
  const label = entry?.label;
  const value = entry?.value ?? '';
  const data = entry?.data;
  const priority = entry?.priority;

  const dataRef = useRef(data);
  dataRef.current = data;
  const dataKey = safeStableKey(data);

  useEffect(() => {
    if (!registerContext || !enabled || !id || !label) return;
    return registerContext({ id, label, value, data: dataRef.current, priority });
  }, [registerContext, enabled, id, label, value, dataKey, priority]);
}

/**
 * 向当前 AiWorkspace 注册一个可被 AI Agent / 生成式卡片调用的安全前端动作。
 * 自动使用稳定 ref 持有最新 handler 与 parameters，调用方直接传内联字面量也不会触发重复注册。
 */
export function useAiAction<TArgs extends Record<string, unknown> = Record<string, unknown>>(
  action: AiWorkspaceAction<TArgs>,
  enabled = true,
) {
  const ws = useAiWorkspaceOptional();
  const registerAction = ws?.registerAction;
  const handlerRef = useRef(action.handler);
  handlerRef.current = action.handler;
  const paramsRef = useRef(action.parameters);
  paramsRef.current = action.parameters;

  const { name, title, description, parameters, requiresApproval } = action;
  const paramsKey = safeStableKey(parameters);

  useEffect(() => {
    if (!registerAction || !enabled) return;
    return registerAction({
      name,
      title,
      description,
      parameters: paramsRef.current,
      requiresApproval,
      handler: (args) => handlerRef.current(args as TArgs),
    });
  }, [registerAction, enabled, name, title, description, paramsKey, requiresApproval]);
}
