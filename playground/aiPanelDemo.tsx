import { useState } from 'react';
import {
  FileText,
  GitBranch,
  Layers,
  ShieldCheck,
  Sparkles,
  Trash2,
  Wand2,
} from 'lucide-react';
import {
  AiAssistantShell,
  AiPanel,
  AiSettingsDrawer,
  Badge,
  Segmented,
  useToast,
  type AiAssistantMode,
  type AiByokConfig,
  type AiCopilotSession,
  type AiMessage,
  type AiStarterPrompt,
} from '../src';
import { DemoBox } from './demos';

const DEMO_STARTERS: AiStarterPrompt[] = [
  {
    title: '高并发微服务架构图',
    description: '接入层网关、核心集群、Redis/Kafka、主从库与监控链路',
    prompt: '为当前系统生成一套高可用云原生微服务架构方案，补充限流与异地容灾。',
    icon: <Layers size={13} />,
  },
  {
    title: '8 维架构健康度体检',
    description: '自动扫描单点故障、缓存击穿风险与链路超时配置',
    prompt: '对当前画布执行 8 维架构体检，列出单点风险并给出修复建议。',
    icon: <ShieldCheck size={13} />,
  },
  {
    title: '导出架构设计文档 (ADR)',
    description: '结合选中节点自动汇总技术选型、数据流与回滚策略',
    prompt: '根据当前画布拓扑输出一份结构化架构决策文档（ADR）。',
    icon: <FileText size={13} />,
  },
];

const INITIAL_MESSAGES_BY_SESSION: Record<string, AiMessage[]> = {
  'sess-1': [
    {
      id: 'm-1',
      role: 'user',
      timestamp: '10:42',
      content: '帮我检查当前微服务架构有没有单点故障，并补充 Redis 缓存层。',
    },
    {
      id: 'm-2',
      role: 'assistant',
      timestamp: '10:42',
      content:
        '已完成拓扑扫描与缓存层补全，核心结论如下：\n- **单点风险**：`订单核心服务` 当前为单实例部署，建议扩展为主备双活集群\n- **缓存增强**：已在 `API 网关` 与 `PostgreSQL 主库` 之间接入 `Redis Cluster`，预计降低读库压力 68%',
      steps: [
        {
          id: 'st-1',
          kind: 'thinking',
          label: '已思考',
          status: 'done',
          durationMs: 1200,
          bodyText:
            '正在分析画布 12 个节点与 16 条依赖边：检测到订单核心服务无副本配置，且高频查询直打主库，优先补充 Redis 集群与故障转移链路。',
        },
        {
          id: 'st-2',
          kind: 'tool',
          label: '构建 Redis 分布式缓存与连接边',
          detail: '新增 3 节点 · 4 路由',
          status: 'done',
          addedCount: 3,
          updatedCount: 2,
          durationMs: 420,
          chips: ['Redis Cluster', 'Sentinel 哨兵', '订单服务副本 B'],
        },
        {
          id: 'st-3',
          kind: 'verify',
          label: '8 维架构自检与正交避障校验',
          status: 'done',
          score: 94,
          durationMs: 180,
        },
      ],
      references: [
        { id: 'ref-1', label: '订单核心服务' },
        { id: 'ref-2', label: 'Redis Cluster' },
      ],
      confirmation: {
        title: '一键应用主备双活与熔断策略',
        description: '将在画布中写入主备副本节点并配置默认 800ms 熔断阈值。',
        confirmLabel: '确认写入',
      },
      stats: { added: 3, updated: 2 },
      usage: { model: 'Tokeny Pro', totalTokens: 1180, latencyMs: 1800 },
      undoable: true,
    },
  ],
  'sess-2': [],
};

const CANVAS_NODES = [
  { id: 'gw', label: 'API 网关', meta: 'Kong · 限流熔断', status: '健康' },
  { id: 'order', label: '订单核心服务', meta: 'Go · 主备双活', status: '已优化' },
  { id: 'redis', label: 'Redis Cluster', meta: '3 主 3 从 · 读写分离', status: '新增' },
  { id: 'pg', label: 'PostgreSQL 主从', meta: 'PG 16 · 流复制', status: '健康' },
];

export function AiPanelShowcase() {
  const toast = useToast();
  const [shellMode, setShellMode] = useState<AiAssistantMode>('docked');
  const [dockWidth, setDockWidth] = useState(380);
  const [selectedNodes, setSelectedNodes] = useState<string[]>(['API 网关', '订单核心服务']);
  const [sessions, setSessions] = useState<AiCopilotSession[]>([
    { id: 'sess-1', title: '高并发微服务架构评审', updatedAt: '刚刚', messageCount: 2 },
    { id: 'sess-2', title: '空白新会话（体验推荐卡）', updatedAt: '5 分钟前', messageCount: 0 },
  ]);
  const [activeSessionId, setActiveSessionId] = useState('sess-1');
  const [messagesBySession, setMessagesBySession] = useState<Record<string, AiMessage[]>>(
    INITIAL_MESSAGES_BY_SESSION,
  );
  const [busy, setBusy] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [byok, setByok] = useState<AiByokConfig>({
    provider: 'openai',
    baseUrl: 'https://api.tokeny-ai.com/v1',
    apiKey: 'sk-tokeny-demo-key',
    model: 'tokeny-pro',
  });

  // Secondary sandbox starting from Closed FAB
  const [fabMode, setFabMode] = useState<AiAssistantMode>('closed');
  const [fabMessages, setFabMessages] = useState<AiMessage[]>([]);

  const activeMessages = messagesBySession[activeSessionId] ?? [];

  const handleSend = (text: string) => {
    const userMsg: AiMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      timestamp: '刚刚',
      content: text,
    };
    const replyId = `a-${Date.now() + 1}`;
    const streamingReply: AiMessage = {
      id: replyId,
      role: 'assistant',
      timestamp: '刚刚',
      streaming: true,
      status: 'streaming',
      content: '',
      steps: [
        {
          id: `think-${Date.now()}`,
          kind: 'thinking',
          label: '思考中',
          status: 'running',
          startedAt: Date.now(),
          bodyText: `正在结合选中上下文（${selectedNodes.join('、') || '全量画布'}）拆解执行步骤...`,
        },
      ],
    };

    setMessagesBySession((prev) => ({
      ...prev,
      [activeSessionId]: [...(prev[activeSessionId] ?? []), userMsg, streamingReply],
    }));
    setBusy(true);

    window.setTimeout(() => {
      setMessagesBySession((prev) => ({
        ...prev,
        [activeSessionId]: (prev[activeSessionId] ?? []).map((m) =>
          m.id === replyId
            ? {
                ...m,
                streaming: false,
                status: 'done',
                content: `已针对 **「${text}」** 完成分析与执行：\n- 已同步读取工作区上下文（${selectedNodes.length > 0 ? selectedNodes.join('、') : '整页画布'}）\n- 已自动应用正交布局并生成变更摘要，可随时点击下方「撤销变更」回退。`,
                steps: [
                  {
                    id: `think-done-${Date.now()}`,
                    kind: 'thinking',
                    label: '已思考',
                    status: 'done',
                    durationMs: 760,
                    bodyText: '已完成上下文检索、拓扑校验与增量补丁编排。',
                  },
                  {
                    id: `verify-done-${Date.now()}`,
                    kind: 'verify',
                    label: '结构与可读性自检通过',
                    status: 'done',
                    score: 96,
                    durationMs: 140,
                  },
                ],
                stats: { added: 2, updated: 1 },
                usage: { model: 'Tokeny Pro', totalTokens: 640, latencyMs: 900 },
                undoable: true,
              }
            : m,
        ),
      }));
      setBusy(false);
    }, 900);
  };

  const handleCreateSession = () => {
    const newId = `sess-${Date.now()}`;
    setSessions((prev) => [
      { id: newId, title: `新对话 ${prev.length + 1}`, updatedAt: '刚刚', messageCount: 0 },
      ...prev,
    ]);
    setMessagesBySession((prev) => ({ ...prev, [newId]: [] }));
    setActiveSessionId(newId);
  };

  const toggleNode = (label: string) => {
    setSelectedNodes((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label],
    );
  };

  return (
    <div className="space-y-8">
      {/* DEMO 1: Full DiagramForge Standard 3-State Workspace Shell */}
      <DemoBox
        fullWidth
        title="绘界标准三态 AI 助手工作区（悬浮图标展开 · 右下角浮窗 · 停靠右侧可拖拽调宽）"
        description="点击下方形态切换或面板右上角的「浮窗 / 停靠右侧 / 关闭」按钮，体验零卸载状态切换、左边缘拖拽调宽、多会话切换、无气泡 AI 流、模型切换与工具菜单。"
        code={`<AiAssistantShell
  position="contained"
  mode={mode}
  onModeChange={setMode}
  panelProps={{
    sessions,
    activeSessionId,
    onSwitchSession: setActiveSessionId,
    onCreateSession: createSession,
    messages,
    starterPrompts,
    contextItems: [{ label: '选中节点', value: 'API 网关, 订单服务' }],
    prompts: ['补充高可用主备', '加 Redis 缓存', '补充监控告警'],
    tools: [{ id: 'audit', label: '8 维架构体检', onClick: runAudit }],
    allowImageUpload: true,
    onSend: handleSend,
  }}
>
  <YourWorkspaceCanvas />
</AiAssistantShell>`}
      >
        <div className="space-y-3">
          {/* Interactive Mode & Width Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Segmented
              size="sm"
              value={shellMode}
              onValueChange={(v) => setShellMode(v as AiAssistantMode)}
              options={[
                { value: 'closed', label: '悬浮图标 (Closed)', testId: 'demo-ai-mode-closed' },
                { value: 'floating', label: '右下角浮窗 (Floating)', testId: 'demo-ai-mode-floating' },
                { value: 'docked', label: '固定右侧栏 (Docked)', testId: 'demo-ai-mode-docked' },
              ]}
            />
            <span className="font-mono text-[11px] text-fg-muted">
              {shellMode === 'docked'
                ? `停靠宽度 ${dockWidth}px（可拖拽面板左边缘调整，双击恢复 380px）`
                : shellMode === 'floating'
                  ? '浮窗模式（点击顶栏右侧图标可一键停靠到右侧）'
                  : '已收起为右下角悬浮唤醒按钮（点击展开浮窗）'}
            </span>
          </div>

          {/* Contained DiagramForge-Style Workspace Sandbox */}
          <div className="h-[620px] overflow-hidden rounded-xl border border-line bg-canvas">
            <AiAssistantShell
              testId="demo-ai-shell"
              position="contained"
              mode={shellMode}
              onModeChange={setShellMode}
              dockWidth={dockWidth}
              onDockWidthChange={setDockWidth}
              launcherTitle="AI 助手"
              launcherSubtitle="一句话画图 · 改图"
              panelProps={{
                title: 'Tokeny AI',
                points: 1280,
                onRecharge: () => toast.push({ title: '打开积分充值页' }),
                sessions,
                activeSessionId,
                onSwitchSession: setActiveSessionId,
                onCreateSession: handleCreateSession,
                onRenameSession: (id, nextTitle) =>
                  setSessions((prev) => prev.map((s) => (s.id === id ? { ...s, title: nextTitle } : s))),
                onDeleteSession: (id) => {
                  const remaining = sessions.filter((s) => s.id !== id);
                  if (remaining.length === 0) return;
                  setSessions(remaining);
                  if (activeSessionId === id) setActiveSessionId(remaining[0].id);
                },
                showSettings: true,
                settingsOpen,
                onToggleSettings: () => setSettingsOpen((o) => !o),
                settingsContent: (
                  <AiSettingsDrawer
                    value={byok}
                    onSave={(next) => {
                      setByok(next);
                      setSettingsOpen(false);
                      toast.push({ tone: 'success', title: `已保存模型配置（${next.model}）` });
                    }}
                    onClose={() => setSettingsOpen(false)}
                  />
                ),
                starterPrompts: DEMO_STARTERS,
                contextItems:
                  selectedNodes.length > 0
                    ? [{ label: '选中对象', value: `${selectedNodes.length} 个节点（${selectedNodes.join('、')}）` }]
                    : [],
                onClearContext: () => setSelectedNodes([]),
                prompts: ['补充高可用主备', '加 Redis 缓存', '补充监控告警', '导出 ADR 文档'],
                tools: [
                  {
                    id: 'beautify',
                    label: '一键美化排版与重路由',
                    icon: <Wand2 size={13} className="text-sky-500" />,
                    onClick: () => toast.push({ tone: 'success', title: '已完成自动排版与正交重路由' }),
                  },
                  {
                    id: 'audit',
                    label: '8 维架构健康度体检',
                    icon: <ShieldCheck size={13} className="text-emerald-500" />,
                    onClick: () => handleSend('对当前画布执行 8 维架构体检'),
                  },
                  {
                    id: 'adr',
                    label: '导出架构设计文档 (ADR)',
                    icon: <FileText size={13} className="text-brand-text" />,
                    onClick: () => toast.push({ title: '已生成架构设计文档 (ADR.md)' }),
                  },
                  {
                    id: 'clear',
                    label: '清空当前会话消息',
                    icon: <Trash2 size={13} />,
                    danger: true,
                    onClick: () =>
                      setMessagesBySession((prev) => ({ ...prev, [activeSessionId]: [] })),
                  },
                ],
                allowImageUpload: true,
                messages: activeMessages,
                busy,
                onSend: handleSend,
                onStop: () => setBusy(false),
                onClear: () =>
                  setMessagesBySession((prev) => ({ ...prev, [activeSessionId]: [] })),
                onBranch: (msg) => {
                  const branchId = `branch-${Date.now()}`;
                  const idx = activeMessages.findIndex((m) => m.id === msg.id);
                  const sliced = idx >= 0 ? activeMessages.slice(0, idx + 1) : activeMessages;
                  setSessions((prev) => [
                    { id: branchId, title: '分支会话 · 方案对比', updatedAt: '刚刚', messageCount: sliced.length },
                    ...prev,
                  ]);
                  setMessagesBySession((prev) => ({ ...prev, [branchId]: sliced }));
                  setActiveSessionId(branchId);
                  toast.push({ tone: 'success', title: '已从该消息分支出新会话' });
                },
                onUndoMessage: (msg) => {
                  setMessagesBySession((prev) => ({
                    ...prev,
                    [activeSessionId]: (prev[activeSessionId] ?? []).map((m) =>
                      m.id === msg.id ? { ...m, undone: true } : m,
                    ),
                  }));
                  toast.push({ title: '已撤销本轮 AI 对工作区的变更' });
                },
                onConfirm: (msg) => {
                  setMessagesBySession((prev) => ({
                    ...prev,
                    [activeSessionId]: (prev[activeSessionId] ?? []).map((m) =>
                      m.id === msg.id && m.confirmation
                        ? { ...m, confirmation: { ...m.confirmation, confirmed: true } }
                        : m,
                    ),
                  }));
                  toast.push({ tone: 'success', title: '变更已写入工作区' });
                },
                onReject: () => toast.push({ title: '已取消应用该建议' }),
              }}
            >
              {/* Mock Interactive Architecture Canvas */}
              <div className="flex h-full flex-col justify-between p-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[14px] font-medium text-fg">绘界 · 云原生架构画布（模拟舞台）</div>
                    <div className="mt-0.5 text-xs text-fg-muted">
                      点击下方节点可动态更新 AI 输入框中的选中上下文
                    </div>
                  </div>
                  <Badge size="sm" tone="brand" dot>
                    已选 {selectedNodes.length} 项
                  </Badge>
                </div>

                <div className="my-auto grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {CANVAS_NODES.map((node) => {
                    const selected = selectedNodes.includes(node.label);
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => toggleNode(node.label)}
                        className={`rounded-xl border p-3.5 text-left transition-colors ${
                          selected
                            ? 'border-brand bg-brand-soft/45 dark:bg-brand/15'
                            : 'border-line bg-surface hover:border-line-strong'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[13px] font-medium text-fg">{node.label}</span>
                          <Badge size="sm" tone={selected ? 'brand' : 'neutral'}>
                            {selected ? '已选中' : node.status}
                          </Badge>
                        </div>
                        <div className="mt-1 text-xs text-fg-muted">{node.meta}</div>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between border-t border-line pt-3 text-[11px] text-fg-dim">
                  <span>提示：将面板切换为「浮窗」或「悬浮图标」查看完整交互闭环</span>
                  <span className="inline-flex items-center gap-1">
                    <GitBranch size={11} />
                    <span>Zero-Remount 停靠切换</span>
                  </span>
                </div>
              </div>
            </AiAssistantShell>
          </div>
        </div>
      </DemoBox>

      {/* DEMO 2: Floating FAB Launcher Sandbox (starts Closed) + Empty Starter Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <DemoBox
          title="悬浮图标展开体验（默认收起态 FAB）"
          description="点击右下角「AI 助手」悬浮胶囊即可展开为圆角浮窗，并支持一键停靠到右侧或再次收起。"
          code={`<AiAssistantShell
  position="contained"
  defaultMode="closed"
  launcherTitle="AI 助手"
  launcherSubtitle="随时提问 · 智能协助"
  panelProps={{ starterPrompts, messages, onSend }}
>
  <WorkspaceContent />
</AiAssistantShell>`}
        >
          <div className="h-[460px] overflow-hidden rounded-xl border border-line bg-canvas">
            <AiAssistantShell
              testId="demo-fab-shell"
              position="contained"
              mode={fabMode}
              onModeChange={setFabMode}
              defaultDockWidth={320}
              minDockWidth={280}
              launcherTitle="AI 助手"
              launcherSubtitle="点击展开浮窗"
              streaming={false}
              panelProps={{
                title: 'Tokeny AI',
                starterPrompts: DEMO_STARTERS.slice(0, 2),
                messages: fabMessages,
                onSend: (text) =>
                  setFabMessages((prev) => [
                    ...prev,
                    { id: `fu-${Date.now()}`, role: 'user', timestamp: '刚刚', content: text },
                    {
                      id: `fa-${Date.now() + 1}`,
                      role: 'assistant',
                      timestamp: '刚刚',
                      content: `收到指令 **「${text}」**，可点击右上角停靠图标将当前对话直接固定到右侧栏，对话内容不会丢失。`,
                    },
                  ]),
              }}
            >
              <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand-text dark:bg-brand/15">
                  <Sparkles size={18} />
                </span>
                <div className="text-[14px] font-medium text-fg">右下角悬浮图标随时唤醒</div>
                <p className="mt-1.5 max-w-[260px] text-xs leading-relaxed text-fg-muted">
                  点击右下角悬浮按钮即可展开对话浮窗；展开后点击顶栏停靠图标可无缝固定到右侧。
                </p>
              </div>
            </AiAssistantShell>
          </div>
        </DemoBox>

        <DemoBox
          title="空会话推荐卡片态（Standalone AiPanel）"
          description="首次打开或新建会话时展示结构化推荐场景卡片，降低用户冷启动输入门槛。"
          code={`<AiPanel
  title="Tokeny AI"
  starterPrompts={starterPrompts}
  allowImageUpload
  onSend={handleSend}
/>`}
        >
          <div className="h-[460px] overflow-hidden rounded-xl border border-line">
            <AiPanel
              title="Tokeny AI"
              subtitle="新对话"
              starterPrompts={DEMO_STARTERS}
              allowImageUpload
              onSend={(t) => toast.push({ tone: 'brand', title: `已触发推荐场景：${t.slice(0, 18)}...` })}
            />
          </div>
        </DemoBox>
      </div>
    </div>
  );
}
