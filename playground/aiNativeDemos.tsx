import { useMemo, useRef, useState } from 'react';
import {
  CheckSquare,
  Code2,
  FileText,
  ListChecks,
  Sparkles,
  Wand2,
} from 'lucide-react';
import {
  AI_BLOCK_CATALOG_SCHEMA,
  AiApprovalBar,
  AiBlockRenderer,
  AiDraftHighlight,
  AiGhostInput,
  AiSelectionToolbar,
  AiThoughtChain,
  AiWorkspaceProvider,
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CodeBlock,
  DEFAULT_THEME_CONFIG,
  Input,
  Progress,
  Segmented,
  Statistic,
  Switch,
  Textarea,
  ThemeCustomizer,
  ThemeProvider,
  parseAiBlocks,
  useAiAction,
  useAiContext,
  useAiWorkspace,
  useToast,
  type AiBlockNode,
  type ThemeConfig,
} from '../src';
import { DemoBox } from './demos';

interface DemoTaskRow {
  id: string;
  title: string;
  owner: string;
  priority: 'P0' | 'P1' | 'P2';
  status: '待处理' | '进行中' | '已完成';
}

const INITIAL_TASKS: DemoTaskRow[] = [
  { id: 'T-101', title: '打通统一积分网关 402 回调', owner: '林澈', priority: 'P0', status: '进行中' },
  { id: 'T-102', title: '落地容器级自适应导航抽屉', owner: '陈默', priority: 'P0', status: '待处理' },
  { id: 'T-103', title: '补齐深色主题 5 阶扁平色板', owner: '周岚', priority: 'P1', status: '已完成' },
];

function EmbeddedAiWorkspaceInner() {
  const toast = useToast();
  const ws = useAiWorkspace();

  const [tasks, setTasks] = useState<DemoTaskRow[]>(INITIAL_TASKS);
  const [selectedIds, setSelectedIds] = useState<string[]>(['T-101', 'T-102']);
  const [nlQuery, setNlQuery] = useState('高优');
  const [filterPriority, setFilterPriority] = useState<'ALL' | 'P0' | 'P1'>('ALL');
  const [aiBusy, setAiBusy] = useState(false);

  // Draft highlight demo
  const [summaryText, setSummaryText] = useState(
    '本周优先完成 402 积分网关与容器级自适应壳层验收，整体交付风险受控，预计周四提测。',
  );
  const [draftActive, setDraftActive] = useState(true);
  const previousSummary = '本周完成积分网关和导航栏优化，周五前上线。';

  // Selection toolbar demo
  const selectionCardRef = useRef<HTMLDivElement>(null);
  const [toolbarOpen, setToolbarOpen] = useState(false);
  const [selectedParagraph, setSelectedParagraph] = useState(
    '序格 2.1 版本将引入 AI 排期基线建议与受控变更审批，所有由 AI 修改的节点均支持一键回滚与版本留痕。',
  );

  // Register live contexts into AiWorkspaceProvider
  useAiContext(
    {
      id: 'active-module',
      label: '当前模块',
      value: '序格 · 迭代排期',
      priority: 20,
    },
    true,
  );
  useAiContext(
    {
      id: 'selected-tasks',
      label: '选中任务',
      value: `${selectedIds.length} 项 (${selectedIds.join(', ') || '无'})`,
      data: tasks.filter((t) => selectedIds.includes(t.id)),
      priority: 10,
    },
    true,
  );

  // Register safe frontend actions (directly executable or approval-gated)
  useAiAction({
    name: 'filter_tasks',
    title: '按条件筛选任务',
    description: '根据自然语言解析优先级筛选条件并更新列表视图',
    requiresApproval: false,
    parameters: {
      type: 'object',
      properties: {
        priority: { type: 'string', enum: ['ALL', 'P0', 'P1'], description: '目标优先级' },
      },
      required: ['priority'],
    },
    handler: ({ priority }) => {
      const next = (priority === 'P0' || priority === 'P1' ? priority : 'ALL') as 'ALL' | 'P0' | 'P1';
      setFilterPriority(next);
      return { summary: `已切换任务筛选：${next === 'ALL' ? '全部优先级' : `仅 ${next}`}` };
    },
  });

  useAiAction({
    name: 'mark_selected_done',
    title: '批量标记选中任务为已完成',
    description: '将当前选中的高优任务统一流转为已完成态，支持一键撤回',
    requiresApproval: true,
    parameters: {
      type: 'object',
      properties: {
        ids: { type: 'array', description: '待更新任务 ID 列表' },
      },
      required: ['ids'],
    },
    handler: ({ ids }) => {
      const targetIds = Array.isArray(ids) ? (ids as string[]) : selectedIds;
      const snapshot = tasks;
      setTasks((prev) =>
        prev.map((item) => (targetIds.includes(item.id) ? { ...item, status: '已完成' } : item)),
      );
      return {
        summary: `已将 ${targetIds.length} 项任务标记为「已完成」`,
        undo: () => {
          setTasks(snapshot);
          toast.push({ tone: 'neutral', title: '已撤回批量任务变更' });
        },
      };
    },
  });

  const visibleTasks = useMemo(
    () => (filterPriority === 'ALL' ? tasks : tasks.filter((t) => t.priority === filterPriority)),
    [tasks, filterPriority],
  );

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const runNlFilter = async (text: string) => {
    setAiBusy(true);
    const wantsP0 = text.includes('高优') || text.toUpperCase().includes('P0');
    const res = await ws.invokeAction('filter_tasks', { priority: wantsP0 ? 'P0' : 'ALL' });
    setAiBusy(false);
    if (res?.resultSummary) {
      toast.push({ tone: 'brand', title: res.resultSummary });
    }
  };

  const triggerApprovalAction = async () => {
    if (selectedIds.length === 0) {
      toast.push({ tone: 'warning', title: '请先勾选至少一条任务' });
      return;
    }
    await ws.invokeAction('mark_selected_done', { ids: selectedIds });
    toast.push({ tone: 'info', title: 'AI 已提交变更请求，请在上方审批条确认' });
  };

  const toolSchemaJson = useMemo(() => JSON.stringify(ws.getToolDefinitions(), null, 2), [ws]);

  return (
    <div className="space-y-4">
      {/* Live Workspace Context Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-subtle/50 px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-fg-muted">
            <Sparkles size={12} className="text-brand" />
            实时注入 AI 上下文：
          </span>
          {ws.contexts.map((ctx) => (
            <span
              key={ctx.id}
              data-slot="ai-context-chip"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2 py-0.5 text-[11px]"
            >
              <span className="text-fg-dim">{ctx.label}</span>
              <span className="font-semibold text-fg">{ctx.value}</span>
            </span>
          ))}
        </div>
        <Button size="sm" variant="primary" onClick={() => void triggerApprovalAction()}>
          模拟 AI 发起批量变更
        </Button>
      </div>

      {/* Human-in-the-loop Approval & Undo Bar */}
      <AiApprovalBar testId="demo-ai-approval-bar" />

      {/* Natural Language Ghost Input */}
      <div className="space-y-2">
        <AiGhostInput
          testId="demo-ai-ghost-input"
          value={nlQuery}
          onChange={setNlQuery}
          suggestion="高优先级（P0）任务"
          loading={aiBusy}
          aiLabel="AI 筛选"
          onAcceptSuggestion={(merged) => toast.push({ tone: 'neutral', title: `已采纳补全：${merged}` })}
          onSubmit={(val) => void runNlFilter(val)}
          onAiTrigger={(val) => void runNlFilter(val)}
        />
        <div className="flex items-center justify-between text-[11px] text-fg-muted">
          <span>
            按 <kbd className="rounded border border-line bg-subtle px-1 font-mono text-[10px]">Tab</kbd> 采纳灰字补全，按回车或点击「AI 筛选」直接派发已注册动作。
          </span>
          {filterPriority !== 'ALL' && (
            <button
              type="button"
              onClick={() => setFilterPriority('ALL')}
              className="font-semibold text-brand hover:underline"
            >
              重置筛选（当前仅 {filterPriority}）
            </button>
          )}
        </div>
      </div>

      {/* Selectable Business Task List */}
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="divide-y divide-line">
          {visibleTasks.map((task) => {
            const checked = selectedIds.includes(task.id);
            return (
              <button
                key={task.id}
                type="button"
                onClick={() => toggleSelect(task.id)}
                className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-subtle/60"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] font-bold ${
                      checked
                        ? 'border-brand bg-brand text-brand-foreground'
                        : 'border-line-strong bg-surface text-transparent'
                    }`}
                  >
                    ✓
                  </span>
                  <span className="font-mono text-[11px] text-fg-dim">{task.id}</span>
                  <span className="truncate text-xs font-medium text-fg">{task.title}</span>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <Badge size="sm" tone={task.priority === 'P0' ? 'danger' : 'neutral'}>
                    {task.priority}
                  </Badge>
                  <Badge
                    size="sm"
                    tone={
                      task.status === '已完成'
                        ? 'success'
                        : task.status === '进行中'
                          ? 'brand'
                          : 'neutral'
                    }
                  >
                    {task.status}
                  </Badge>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Draft Highlight & Selection Toolbar side-by-side */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-fg">AiDraftHighlight · AI 草稿溯源与一键撤回</span>
            {!draftActive && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setSummaryText(
                    '本周优先完成 402 积分网关与容器级自适应壳层验收，整体交付风险受控，预计周四提测。',
                  );
                  setDraftActive(true);
                }}
              >
                重新模拟 AI 改写
              </Button>
            )}
          </div>
          <AiDraftHighlight
            testId="demo-ai-draft"
            active={draftActive}
            label="AI 润色草稿"
            previousSummary={previousSummary}
            onAccept={() => {
              setDraftActive(false);
              toast.push({ tone: 'success', title: '已采纳 AI 润色文案' });
            }}
            onReject={() => {
              setSummaryText(previousSummary);
              setDraftActive(false);
              toast.push({ tone: 'neutral', title: '已撤回至人工原稿' });
            }}
          >
            <Textarea
              rows={3}
              value={summaryText}
              onChange={(e) => setSummaryText(e.target.value)}
            />
          </AiDraftHighlight>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-fg">AiSelectionToolbar · 选区就近浮栏</span>
            <Button
              size="sm"
              variant="soft"
              leadingIcon={<Wand2 size={12} />}
              onClick={() => setToolbarOpen((v) => !v)}
            >
              {toolbarOpen ? '收起浮栏' : '唤起选区 AI 浮栏'}
            </Button>
          </div>
          <div
            ref={selectionCardRef}
            onClick={() => setToolbarOpen(true)}
            className="cursor-pointer rounded-xl border border-line bg-surface p-3.5 text-xs leading-relaxed text-fg-secondary transition-colors hover:border-brand/50"
          >
            <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-fg-muted">
              <FileText size={12} className="text-brand" />
              <span>点击此段落唤起 Contextual AI Toolbar</span>
            </div>
            <p className="text-fg">{selectedParagraph}</p>
          </div>
          <AiSelectionToolbar
            testId="demo-ai-selection-toolbar"
            open={toolbarOpen}
            onClose={() => setToolbarOpen(false)}
            anchorRef={selectionCardRef}
            actions={[
              {
                id: 'polish',
                label: '更精炼',
                icon: <Sparkles size={12} />,
                onSelect: () => {
                  setSelectedParagraph(
                    '序格 2.1 新增 AI 基线排期与受控审批，支持一键回滚与版本追溯。',
                  );
                  toast.push({ tone: 'brand', title: '已精炼选区文案' });
                },
              },
              {
                id: 'tasks',
                label: '拆为子任务',
                icon: <ListChecks size={12} />,
                onSelect: () => toast.push({ tone: 'success', title: '已从段落提取 3 条可执行子任务' }),
              },
            ]}
            onAsk={(inst) => toast.push({ tone: 'brand', title: `执行选区指令：${inst}` })}
          />
        </div>
      </div>

      {/* Standalone Thought Chain */}
      <AiThoughtChain
        testId="demo-ai-thought-chain"
        defaultOpen
        durationMs={1240}
        steps={[
          {
            id: 's1',
            title: '读取 AiWorkspace 选中任务上下文',
            detail: '识别到 2 条 P0 任务（T-101, T-102）及当前模块「序格 · 迭代排期」',
            kind: 'search',
            status: 'done',
            durationMs: 180,
          },
          {
            id: 's2',
            title: '调用工具 check_release_risk',
            detail: '扫描关键路径依赖与成员负载，未发现阻塞冲突',
            kind: 'tool',
            status: 'done',
            durationMs: 640,
            payload: '{ "module": "phasegrid", "selected": ["T-101", "T-102"], "riskScore": 0.14 }',
          },
          {
            id: 's3',
            title: '生成受控批量更新提案',
            detail: '因动作声明 requiresApproval=true，已路由至 AiApprovalBar 等待人工确认',
            kind: 'write',
            status: 'done',
            durationMs: 420,
          },
        ]}
      />

      {/* Exported WebMCP / Agent Tool Definitions */}
      <details className="rounded-xl border border-line bg-surface">
        <summary className="flex cursor-pointer list-none items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-fg-secondary hover:text-fg">
          <span className="inline-flex items-center gap-1.5">
            <Code2 size={13} className="text-brand" />
            自动导出的标准 Tool Schema（WebMCP / MCP / LLM Tools 通用 · 共 {ws.actions.length} 个动作）
          </span>
          <Badge size="sm" tone="info">
            JSON Schema
          </Badge>
        </summary>
        <div className="border-t border-line p-3">
          <CodeBlock code={toolSchemaJson} language="json" filename="workspace-tools.schema.json" />
        </div>
      </details>
    </div>
  );
}

const GEN_UI_PRESETS: Record<'health' | 'proposal', AiBlockNode[]> = {
  health: [
    {
      type: 'thought',
      id: 't-health',
      title: '已完成工作区健康度多维扫描',
      status: 'done',
      durationMs: 920,
      steps: [
        { id: '1', title: '聚合 12 个活跃项目进度', status: 'done', durationMs: 310 },
        { id: '2', title: '识别临期关键路径与资源过载', status: 'done', durationMs: 610 },
      ],
    },
    {
      type: 'metrics',
      id: 'm-kpi',
      columns: 3,
      items: [
        { label: '按期交付率', value: '94.2', suffix: '%', delta: '+4.8% 较上周', deltaTone: 'success', sparkline: [84, 86, 88, 91, 92, 94.2] },
        { label: 'AI 辅助生成占比', value: '68', suffix: '%', delta: '+12% 本月', deltaTone: 'success', sparkline: [41, 46, 52, 58, 63, 68] },
        { label: '高优风险项', value: 2, delta: '需 48h 内处理', deltaTone: 'danger', sparkline: [5, 4, 4, 3, 2, 2] },
      ],
    },
    {
      type: 'alert',
      id: 'a-risk',
      tone: 'warning',
      title: '发现 2 项关键路径节点存在资源冲突',
      description: '「统一积分网关压测」与「多端抽屉验收」均分配至同一负责人，建议由 AI 一键重排。',
      action: { label: '一键重排', action: 'rebalance_schedule', variant: 'primary' },
    },
    {
      type: 'table',
      id: 'tbl-risks',
      title: '重点关注节点（点击行派发动作）',
      rowAction: 'inspect_task',
      columns: [
        { key: 'code', label: '编号' },
        { key: 'name', label: '任务名称' },
        { key: 'owner', label: '负责人' },
        { key: 'status', label: '风险等级', badge: true, align: 'right' },
      ],
      rows: [
        { code: 'PG-204', name: '统一积分网关 402 压测', owner: '林澈', status: 'P0 临期' },
        { code: 'DF-118', name: '绘界矢量导出内存峰值治理', owner: '陈默', status: 'P1 关注' },
      ],
    },
    {
      type: 'progress',
      id: 'p-milestones',
      items: [
        { label: 'M1 · 设计系统扁平化重构', value: 100, tone: 'success' },
        { label: 'M2 · AI-Native 业务套件接入', value: 82, tone: 'brand' },
        { label: 'M3 · 生产灰度与全量发布', value: 36, tone: 'warning' },
      ],
    },
    {
      type: 'product-badge',
      id: 'custom-1',
      product: 'Tokeny 矩阵定制块',
      note: '通过 customRenderers 扩展产品专属卡片，同时复用同一套白名单协议。',
    },
  ],
  proposal: [
    {
      type: 'card',
      id: 'c-overview',
      title: 'Q4 迭代基线自动调优方案',
      description: '由 Agent 结合当前工作区依赖关系生成，严格映射 @tokeny/ui 原生组件。',
      badge: 'A2UI / JSON-Render',
      badgeTone: 'brand',
      children: [
        {
          type: 'descriptions',
          columns: 2,
          items: [
            { label: '影响范围', value: '3 个里程碑 · 5 条任务' },
            { label: '预计压缩工期', value: '2.5 个工作日' },
            { label: '置信度评估', value: '96%（零跨团队阻塞）', span: 2 },
          ],
        },
        {
          type: 'proposal',
          title: '排期基线变更提案',
          baseRevision: 'Rev.18',
          impactSummary: '建议将 T-102 提前至周三上午并补充自动化回归验证',
          status: 'pending',
          applyAction: 'apply_proposal',
          rejectAction: 'reject_proposal',
          changes: [
            { op: 'update', summary: '调整「容器级自适应导航抽屉」截止时间至 12/16' },
            { op: 'add', summary: '新增「AI BlockRenderer 流式容错单测」任务节点' },
            { op: 'milestone', summary: '锁定 M2 验收里程碑为 12/18 18:00' },
          ],
        },
      ],
      actions: [
        { label: '导出方案摘要', action: 'export_plan', variant: 'secondary' },
        { label: '打开甘特对比', action: 'open_gantt', variant: 'primary' },
      ],
    },
  ],
};

export function AiNativeDemoSection({ id }: { id: string }) {
  const toast = useToast();
  const [preset, setPreset] = useState<'health' | 'proposal'>('health');
  const [jsonDraft, setJsonDraft] = useState(() => JSON.stringify(GEN_UI_PRESETS.health, null, 2));
  const [streaming, setStreaming] = useState(false);
  const [scopedTheme, setScopedTheme] = useState<ThemeConfig>({
    ...DEFAULT_THEME_CONFIG,
    mode: 'dark',
    surface: 'midnight',
    brandPreset: 'teal',
    radius: 'sm',
    density: 'compact',
  });

  const parsedBlocks = useMemo(() => parseAiBlocks(jsonDraft), [jsonDraft]);

  const switchPreset = (next: 'health' | 'proposal') => {
    setPreset(next);
    setJsonDraft(JSON.stringify(GEN_UI_PRESETS[next], null, 2));
  };

  if (id === 'theme-system') {
    return (
      <div className="grid grid-cols-1 gap-5">
        <DemoBox
          fullWidth
          title="独立局部主题沙箱（ThemeProvider + ThemeCustomizer）"
          description="支持在页面任意子树嵌套独立主题（不影响外层页面），也可通过 syncDocument 驱动全站主题持久化。"
          code={`const { config, setConfig } = usePersistedTheme();
<ThemeProvider config={config} onConfigChange={setConfig} syncDocument>
  <App />
  <ThemeCustomizer variant="drawer" open={open} onOpenChange={setOpen} />
</ThemeProvider>`}
        >
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
            <div className="xl:col-span-5">
              <ThemeCustomizer
                value={scopedTheme}
                onChange={setScopedTheme}
                variant="panel"
                testId="scoped-theme-customizer"
              />
            </div>
            <div className="xl:col-span-7">
              <ThemeProvider
                config={scopedTheme}
                onConfigChange={setScopedTheme}
                className="rounded-2xl border border-line p-tk-panel"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold text-fg">局部主题预览容器</div>
                      <div className="text-xs text-fg-muted">
                        此容器独立应用左侧配置，不影响外层 Playground 主题
                      </div>
                    </div>
                    <Badge size="sm" tone="brand">
                      {scopedTheme.surface} · {scopedTheme.radius} · {scopedTheme.density}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Statistic label="响应延迟 P95" value="42" suffix="ms" delta="-18% 优化" sparkline={[68, 61, 55, 50, 46, 42]} />
                    <Statistic label="活跃工作区" value="1,284" delta="+124 本月" sparkline={[920, 980, 1050, 1140, 1210, 1284]} />
                  </div>

                  <Card>
                    <CardHeader>
                      <div>
                        <CardTitle>发布配置卡片</CardTitle>
                        <CardDescription>观察卡片圆角、内边距、边框对比度与字体栈的实时联动变化。</CardDescription>
                      </div>
                      <Badge size="sm" tone="success">
                        就绪
                      </Badge>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Input label="项目标识" defaultValue="tokeny-precision-studio" />
                      <Alert tone="brand" title="支持任意 HEX 主题色自动双主题校准" />
                      <Progress label="构建进度" value={84} tone="brand" />
                    </CardContent>
                    <CardFooter>
                      <Button variant="secondary">重置</Button>
                      <Button variant="primary">确认发布</Button>
                    </CardFooter>
                  </Card>
                </div>
              </ThemeProvider>
            </div>
          </div>
        </DemoBox>
      </div>
    );
  }

  if (id === 'ai-embedded') {
    return (
      <div className="grid grid-cols-1 gap-5">
        <DemoBox
          fullWidth
          title="AiWorkspaceProvider + 业务内嵌 AI 原语（上下文桥 / 幽灵补全 / 草稿溯源 / 选区浮栏 / 受控审批）"
          description="不再把 AI 局限在右侧聊天窗：页面通过 useAiContext / useAiAction 声明状态与安全动作，AI 可自然嵌入筛选框、表单字段、文本选区与批量审批流，所有写入均支持采纳与一键撤回。"
          code={`<AiWorkspaceProvider>
  <AiApprovalBar />
  <AiGhostInput value={q} onChange={setQ} suggestion="高优先级（P0）任务" onAiTrigger={runFilter} />
  <AiDraftHighlight active={isDraft} previousSummary={oldText} onAccept={accept} onReject={revert}>
    <Textarea value={text} onChange={setText} />
  </AiDraftHighlight>
</AiWorkspaceProvider>`}
        >
          <AiWorkspaceProvider
            onActionSettled={(rec) => {
              if (rec.status === 'applied') {
                toast.push({ tone: 'success', title: rec.resultSummary ?? `已执行 ${rec.title}` });
              } else if (rec.status === 'rejected') {
                toast.push({ tone: 'neutral', title: `已拒绝「${rec.title}」` });
              }
            }}
          >
            <EmbeddedAiWorkspaceInner />
          </AiWorkspaceProvider>
        </DemoBox>
      </div>
    );
  }

  if (id === 'ai-generative-ui') {
    return (
      <div className="grid grid-cols-1 gap-5">
        <DemoBox
          fullWidth
          title="AiBlockRenderer · 组件受限生成式 UI（对齐 A2UI / json-render 理念）"
          description="模型只输出轻量 JSON 意图数组，前端严格通过 @tokeny/ui 白名单组件安全渲染（零 raw HTML / 零样式漂移），支持流式容错、自定义业务块扩展与动作派发。"
          code={`const blocks = parseAiBlocks(agentJsonOutput);
<AiBlockRenderer
  blocks={blocks}
  streaming={isStreaming}
  onAction={(action, payload) => dispatch(action, payload)}
/>`}
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Segmented
                size="sm"
                value={preset}
                onValueChange={(v) => switchPreset(v as 'health' | 'proposal')}
                options={[
                  { value: 'health', label: '项目健康诊断报告' },
                  { value: 'proposal', label: '排期变更审批提案' },
                ]}
              />
              <div className="flex items-center gap-3">
                <Switch
                  size="sm"
                  checked={streaming}
                  onChange={setStreaming}
                  label="模拟流式生成骨架"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
              <div className="space-y-2 xl:col-span-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-fg">Agent 输出 JSON（可实时编辑）</span>
                  <Badge size="sm" tone={parsedBlocks.length > 0 ? 'success' : 'warning'}>
                    {parsedBlocks.length} 个有效块
                  </Badge>
                </div>
                <Textarea
                  rows={18}
                  value={jsonDraft}
                  onChange={(e) => setJsonDraft(e.target.value)}
                  className="font-mono text-[11.5px] leading-relaxed"
                />
              </div>

              <div className="space-y-2 xl:col-span-7">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-fg">原生组件实时渲染结果</span>
                  <span className="text-[11px] text-fg-muted">点击按钮或表格行查看动作派发</span>
                </div>
                <div className="rounded-2xl border border-line bg-canvas p-4">
                  <AiBlockRenderer
                    testId="demo-ai-block-renderer"
                    blocks={parsedBlocks}
                    streaming={streaming}
                    customRenderers={{
                      'product-badge': (node) => (
                        <div className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-brand/50 bg-brand-soft/30 px-3.5 py-2.5 text-xs dark:bg-brand/15">
                          <div className="flex items-center gap-2">
                            <CheckSquare size={14} className="text-brand" />
                            <span className="font-semibold text-fg">{String(node.product ?? '')}</span>
                          </div>
                          <span className="text-[11px] text-fg-secondary">{String(node.note ?? '')}</span>
                        </div>
                      ),
                    }}
                    onAction={(action, payload) => {
                      toast.push({
                        tone: 'brand',
                        title: `触发生成式 UI 动作：${action}`,
                        description: payload ? JSON.stringify(payload) : undefined,
                      });
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </DemoBox>

        <DemoBox
          fullWidth
          title="AI 写代码底座（llms.txt · manifest.json · AI_BLOCK_CATALOG_SCHEMA）"
          description="构建期由 TypeScript AST 自动生成机器可读组件规范与反模式红线，Coding Agent 与后端生成式 UI Agent 共享同一份单一真源。"
          code={`import { AI_BLOCK_CATALOG_SCHEMA } from '@tokeny/ui';
// 构建同时自动产出：
// - @tokeny/ui/llms.txt
// - @tokeny/ui/llms-full.txt
// - @tokeny/ui/manifest.json`}
        >
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="/llms.txt"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3 text-xs font-semibold text-fg transition-colors hover:border-brand hover:text-brand"
              >
                查看 /llms.txt
              </a>
              <a
                href="/llms-full.txt"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3 text-xs font-semibold text-fg transition-colors hover:border-brand hover:text-brand"
              >
                查看 /llms-full.txt
              </a>
              <a
                href="/manifest.json"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3 text-xs font-semibold text-fg transition-colors hover:border-brand hover:text-brand"
              >
                查看 /manifest.json
              </a>
            </div>
            <CodeBlock
              code={JSON.stringify(AI_BLOCK_CATALOG_SCHEMA, null, 2)}
              language="json"
              filename="AI_BLOCK_CATALOG_SCHEMA.json"
            />
          </div>
        </DemoBox>
      </div>
    );
  }

  return null;
}
