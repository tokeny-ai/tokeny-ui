import { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Check,
  Cpu,
  Gauge,
  LayoutGrid,
  RefreshCw,
  Server,
  Sparkles,
} from 'lucide-react';
import {
  AvatarGroup,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  DataTable,
  DateRangePicker,
  Descriptions,
  Drawer,
  KanbanBoard,
  Progress,
  Segmented,
  Select,
  Statistic,
  Switch,
  TemplateGallery,
  Timeline,
  useToast,
  type KanbanCardItem,
  type KanbanColumnData,
  type TableColumn,
  type TemplateGalleryItem,
  type Tone,
} from '../../src';

/* ============================================================================
 * 场景：敏捷研发看板与模板协作工作台（KanbanBoard + TemplateGallery + 详情抽屉）
 * ============================================================================ */

const INITIAL_KANBAN: KanbanColumnData[] = [
  {
    id: 'backlog',
    title: '待规划',
    color: '#94a3b8',
    canAdd: true,
    items: [
      {
        id: 'k1',
        title: 'AI 生成式 UI 支持折叠指标组',
        description: '补充 metrics 块多列自适应与移动端堆叠规范。',
        tag: 'AI 2.0',
        tagTone: 'brand',
        dueText: '12/22',
        assignee: '陈默',
      },
      {
        id: 'k2',
        title: '国际化多语言包（en-US / ja-JP）',
        description: '抽取日期选择器与分页器内置文案至 LocaleProvider。',
        tag: '架构',
        tagTone: 'neutral',
        dueText: '12/28',
        assignee: '苏晚',
      },
    ],
  },
  {
    id: 'doing',
    title: '开发中',
    color: '#165dff',
    canAdd: true,
    items: [
      {
        id: 'k3',
        title: '主题编辑器多格式导出与对比度校验',
        description: '支持 JSON / CSS / TS 一键下载及 WCAG AA 实时检测。',
        tag: '设计系统',
        tagTone: 'brand',
        dueText: '今日截止',
        assignee: '林澈',
      },
      {
        id: 'k4',
        title: '绘界标准三态 AI 副驾驶壳层',
        description: '实现悬浮胶囊、右下角浮窗与右侧拖拽调宽停靠零卸载切换。',
        tag: '高优',
        tagTone: 'danger',
        dueText: '明日',
        assignee: '周宁',
      },
    ],
  },
  {
    id: 'review',
    title: '待验收',
    color: '#f59e0b',
    canAdd: false,
    items: [
      {
        id: 'k5',
        title: '纯中性明暗双色阶与无边框填充控件',
        description: '对标 Arco Design 完成全组件视觉降噪与字重克制。',
        tag: '体验优化',
        tagTone: 'warning',
        dueText: '验收中',
        assignee: '苏晚',
      },
    ],
  },
  {
    id: 'done',
    title: '已上线',
    color: '#10b981',
    canAdd: false,
    items: [
      {
        id: 'k6',
        title: 'Input 组合框对齐修复与侧栏零截断',
        description: '全部 58 个侧栏导航项在 1440px 下无任何省略号截断。',
        tag: '已发布',
        tagTone: 'success',
        dueText: '已完成',
        assignee: '林澈',
      },
    ],
  },
];

const WORKSPACE_TEMPLATES: TemplateGalleryItem[] = [
  {
    id: 'tpl-sprint',
    name: '双周敏捷迭代排期看板',
    category: '项目管理',
    description: '预置待规划 / 开发中 / 待验收 / 已上线四列与自动燃尽追踪。',
    tags: ['Scrum', '研发协同'],
    badge: '推荐',
    preview: (
      <div className="flex h-full w-full items-center justify-center gap-2 bg-subtle p-4">
        <div className="h-20 flex-1 rounded-md border border-line bg-surface p-2 space-y-1.5">
          <div className="h-2 w-10 rounded bg-brand/60" />
          <div className="h-2.5 w-full rounded bg-muted" />
          <div className="h-2.5 w-3/4 rounded bg-muted" />
        </div>
        <div className="h-20 flex-1 rounded-md border border-brand/50 bg-surface p-2 space-y-1.5">
          <div className="h-2 w-12 rounded bg-emerald-500/70" />
          <div className="h-2.5 w-full rounded bg-muted" />
          <div className="h-2.5 w-2/3 rounded bg-muted" />
        </div>
      </div>
    ),
  },
  {
    id: 'tpl-crm',
    name: 'B2B 客户线索与商机漏斗',
    category: 'CRM 销售',
    description: '覆盖线索获取、方案演示、商务报价与签约回款全生命周期。',
    tags: ['线索管理', '季度预测'],
    badge: '热门',
    preview: (
      <div className="flex h-full w-full flex-col justify-center gap-1.5 bg-subtle p-4">
        <div className="h-3 w-full rounded bg-brand/75" />
        <div className="h-3 w-4/5 rounded bg-brand/55" />
        <div className="h-3 w-3/5 rounded bg-brand/35" />
        <div className="h-3 w-2/5 rounded bg-emerald-500/70" />
      </div>
    ),
  },
  {
    id: 'tpl-sop',
    name: '产品发布与灰度上线 SOP',
    category: '运维发布',
    description: '包含构建自检、安全扫描、灰度放量与回滚演练清单。',
    tags: ['DevOps', '发布门禁'],
    preview: (
      <div className="flex h-full w-full flex-col justify-center gap-2 bg-subtle p-4">
        {[100, 78, 45].map((pct) => (
          <div key={pct} className="flex items-center gap-2">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
            </div>
            <span className="font-mono text-[10px] text-fg-dim">{pct}%</span>
          </div>
        ))}
      </div>
    ),
  },
];

export function KanbanWorkspaceScene() {
  const toast = useToast();
  const [sprint, setSprint] = useState<string | null>('s24');
  const [view, setView] = useState<'board' | 'templates'>('board');
  const [columns, setColumns] = useState<KanbanColumnData[]>(INITIAL_KANBAN);
  const [activeCard, setActiveCard] = useState<{ card: KanbanCardItem; colId: string } | null>(null);
  const [activeTemplateId, setActiveTemplateId] = useState('tpl-sprint');

  const totalTasks = columns.reduce((sum, c) => sum + c.items.length, 0);
  const doneTasks = columns.find((c) => c.id === 'done')?.items.length ?? 0;
  const donePct = Math.round((doneTasks / Math.max(1, totalTasks)) * 100);

  const handleMoveCard = (cardId: string, fromCol: string, toCol: string) => {
    if (fromCol === toCol) return;
    setColumns((prev) => {
      let moved: KanbanCardItem | null = null;
      const stripped = prev.map((col) => {
        if (col.id !== fromCol) return col;
        const found = col.items.find((item) => item.id === cardId) ?? null;
        if (found) moved = found;
        return { ...col, items: col.items.filter((item) => item.id !== cardId) };
      });
      if (!moved) return prev;
      return stripped.map((col) =>
        col.id === toCol ? { ...col, items: [moved!, ...col.items] } : col,
      );
    });
    toast.push({ tone: 'success', title: '任务状态已流转' });
  };

  const handleAddCard = (columnId: string, title: string) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId
          ? {
              ...col,
              items: [
                ...col.items,
                {
                  id: `k-${Date.now()}`,
                  title,
                  tag: '新需求',
                  tagTone: 'brand',
                  dueText: '本周',
                  assignee: '林澈',
                },
              ],
            }
          : col,
      ),
    );
    toast.push({ tone: 'success', title: `已添加任务「${title}」` });
  };

  return (
    <div data-scene="kanban" className="space-y-5">
      {/* Sprint Header Bar */}
      <Card>
        <CardContent className="pt-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="w-52">
                <Select
                  size="sm"
                  value={sprint}
                  onValueChange={setSprint}
                  options={[
                    { value: 's24', label: 'Sprint 24 · 设计系统升级' },
                    { value: 's25', label: 'Sprint 25 · 国际化与主题市场' },
                  ]}
                />
              </div>
              <div className="w-44">
                <Progress value={donePct} label={`已完成 ${doneTasks}/${totalTasks}`} tone="success" size="sm" />
              </div>
              <AvatarGroup people={[{ name: '林澈' }, { name: '陈默' }, { name: '苏晚' }, { name: '周宁' }]} />
            </div>

            <Segmented
              size="sm"
              value={view}
              onValueChange={(v) => setView(v as 'board' | 'templates')}
              options={[
                { value: 'board', label: '拖拽看板', icon: <LayoutGrid size={13} /> },
                { value: 'templates', label: '模板画廊', icon: <Sparkles size={13} /> },
              ]}
            />
          </div>
        </CardContent>
      </Card>

      {view === 'board' ? (
        <KanbanBoard
          columns={columns}
          onMoveCard={handleMoveCard}
          onAddCard={handleAddCard}
          onCardClick={(card, colId) => setActiveCard({ card, colId })}
        />
      ) : (
        <TemplateGallery
          templates={WORKSPACE_TEMPLATES}
          activeId={activeTemplateId}
          searchable
          columns={3}
          onSelect={(tpl) => {
            setActiveTemplateId(tpl.id);
            setView('board');
            toast.push({ tone: 'success', title: `已应用模板「${tpl.name}」` });
          }}
          onPreview={(tpl) => toast.push({ title: `预览模板：${tpl.name}` })}
        />
      )}

      <Drawer
        open={Boolean(activeCard)}
        onOpenChange={(open) => !open && setActiveCard(null)}
        title={activeCard?.card.title ?? '任务详情'}
        description={activeCard ? `负责人：${activeCard.card.assignee ?? '未指派'}` : undefined}
        footer={
          <div className="flex w-full justify-end gap-2">
            <Button variant="secondary" onClick={() => setActiveCard(null)}>关闭</Button>
            <Button
              variant="primary"
              onClick={() => {
                if (activeCard && activeCard.colId !== 'done') {
                  handleMoveCard(activeCard.card.id, activeCard.colId, 'done');
                }
                setActiveCard(null);
              }}
            >
              标记为已上线
            </Button>
          </div>
        }
      >
        {activeCard && (
          <div className="space-y-4">
            <Descriptions
              columns={1}
              items={[
                { key: 'tag', label: '分类标签', value: <Badge size="sm" tone={activeCard.card.tagTone ?? 'neutral'}>{activeCard.card.tag ?? '常规'}</Badge> },
                { key: 'assignee', label: '负责人', value: activeCard.card.assignee ?? '未指派' },
                { key: 'due', label: '截止时间', value: activeCard.card.dueText ?? '未排期' },
                { key: 'desc', label: '详细说明', value: activeCard.card.description ?? '暂无补充说明' },
              ]}
            />
          </div>
        )}
      </Drawer>
    </div>
  );
}

/* ============================================================================
 * 场景：数据分析与运维监控台（BI 趋势图 + 集群环形监控 + 实时告警处置表）
 * ============================================================================ */

interface IncidentRow {
  id: string;
  service: string;
  severity: 'P0 严重' | 'P1 告警' | 'P2 提示';
  summary: string;
  latency: string;
  status: '待处理' | '已确认' | '已恢复';
  time: string;
}

const INITIAL_INCIDENTS: IncidentRow[] = [
  { id: 'inc-1', service: 'ai-gateway-cn-east', severity: 'P1 告警', summary: '上游模型流式首字耗时 P99 升至 1.82s', latency: '1,820ms', status: '待处理', time: '4 分钟前' },
  { id: 'inc-2', service: 'mysql-replica-02', severity: 'P2 提示', summary: '只读副本主从同步延迟短暂波动至 320ms', latency: '320ms', status: '已确认', time: '19 分钟前' },
  { id: 'inc-3', service: 'sso-edge-worker', severity: 'P0 严重', summary: '华南出口节点 TLS 握手超时重试（已自动切流）', latency: '94ms', status: '已恢复', time: '1 小时前' },
];

const TRAFFIC_SERIES: Record<'1h' | '24h' | '7d', Array<{ label: string; qps: number; p99: number }>> = {
  '1h': [
    { label: '12:20', qps: 62, p99: 38 },
    { label: '12:30', qps: 74, p99: 42 },
    { label: '12:40', qps: 81, p99: 45 },
    { label: '12:50', qps: 94, p99: 58 },
    { label: '13:00', qps: 88, p99: 49 },
    { label: '13:10', qps: 92, p99: 44 },
    { label: '13:20', qps: 79, p99: 36 },
  ],
  '24h': [
    { label: '00:00', qps: 28, p99: 24 },
    { label: '04:00', qps: 19, p99: 20 },
    { label: '08:00', qps: 56, p99: 35 },
    { label: '12:00', qps: 86, p99: 48 },
    { label: '16:00', qps: 96, p99: 54 },
    { label: '20:00', qps: 78, p99: 41 },
    { label: '23:00', qps: 49, p99: 29 },
  ],
  '7d': [
    { label: '周一', qps: 72, p99: 39 },
    { label: '周二', qps: 81, p99: 43 },
    { label: '周三', qps: 89, p99: 47 },
    { label: '周四', qps: 94, p99: 51 },
    { label: '周五', qps: 91, p99: 46 },
    { label: '周六', qps: 54, p99: 31 },
    { label: '周日', qps: 48, p99: 28 },
  ],
};

export function AnalyticsObservabilityScene() {
  const toast = useToast();
  const [windowKey, setWindowKey] = useState<'1h' | '24h' | '7d'>('24h');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [dateRange, setDateRange] = useState<[string | null, string | null]>(['2026-12-09', '2026-12-16']);
  const [incidents, setIncidents] = useState<IncidentRow[]>(INITIAL_INCIDENTS);

  const bars = TRAFFIC_SERIES[windowKey];

  const columns: TableColumn<IncidentRow>[] = [
    { key: 'service', header: '服务节点', cellClassName: 'font-mono text-xs font-medium text-fg' },
    {
      key: 'severity',
      header: '级别',
      render: (r) => (
        <Badge
          size="sm"
          tone={r.severity.startsWith('P0') ? 'danger' : r.severity.startsWith('P1') ? 'warning' : 'info'}
        >
          {r.severity}
        </Badge>
      ),
    },
    { key: 'summary', header: '事件摘要' },
    { key: 'latency', header: '当前耗时', align: 'right', cellClassName: 'font-mono tabular-nums text-xs' },
    {
      key: 'status',
      header: '处置态',
      marker: (r) => ({
        tone: (r.status === '已恢复' ? 'success' : r.status === '已确认' ? 'brand' : 'danger') as Tone,
        label: r.status,
      }),
    },
    { key: 'time', header: '发生时间', align: 'right', cellClassName: 'text-xs text-fg-muted' },
  ];

  return (
    <div data-scene="analytics" className="space-y-5">
      {/* Top Time & Telemetry Toolbar */}
      <Card>
        <CardContent className="pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Segmented
                size="sm"
                value={windowKey}
                onValueChange={(v) => setWindowKey(v as '1h' | '24h' | '7d')}
                options={[
                  { value: '1h', label: '近 1 小时' },
                  { value: '24h', label: '近 24 小时' },
                  { value: '7d', label: '近 7 天' },
                ]}
              />
              <div className="w-[260px]">
                <DateRangePicker size="sm" value={dateRange} onChange={setDateRange} />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Switch size="sm" checked={autoRefresh} onChange={setAutoRefresh} label="15s 自动刷新" />
              <Button
                size="sm"
                variant="secondary"
                leadingIcon={<RefreshCw size={13} />}
                onClick={() => toast.push({ title: '监控指标已拉取最新采样点' })}
              >
                刷新
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 4 Telemetry KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Statistic
          label="网关总吞吐"
          value={windowKey === '1h' ? '4,820' : windowKey === '24h' ? '5,640' : '5,190'}
          suffix="req/s"
          delta="+14.2% 峰值平稳"
          sparkline={[3600, 4100, 4450, 4980, 5320, 5640]}
          icon={<Activity size={14} />}
        />
        <Statistic
          label="接口 P99 延迟"
          value={windowKey === '1h' ? '142' : windowKey === '24h' ? '128' : '135'}
          suffix="ms"
          delta="-18ms 较昨日"
          sparkline={[175, 162, 154, 148, 136, 128]}
          icon={<Gauge size={14} />}
        />
        <Statistic
          label="5xx 错误率"
          value="0.018"
          suffix="%"
          delta="低于 0.05% 红线"
          sparkline={[0.04, 0.03, 0.025, 0.02, 0.019, 0.018]}
          icon={<AlertTriangle size={14} />}
        />
        <Statistic
          label="活跃计算实例"
          value="42"
          suffix="节点"
          delta="全部在线"
          deltaTone="neutral"
          sparkline={[36, 38, 38, 40, 42, 42]}
          icon={<Server size={14} />}
        />
      </div>

      {/* Main Chart + Cluster Health Gauges */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <Card className="xl:col-span-8">
          <CardHeader>
            <div>
              <CardTitle>全链路吞吐量与延迟分布</CardTitle>
              <CardDescription>深色柱为请求吞吐占比（%），浅色柱为 P99 相对水位（自动跟随当前主题品牌色）</CardDescription>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-fg-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-brand" /> 吞吐水位
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-brand/30" /> P99 延迟
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid h-[210px] grid-cols-7 items-end gap-3 rounded-lg bg-subtle/50 px-4 pb-3 pt-6">
              {bars.map((b) => (
                <div key={b.label} className="flex h-full flex-col items-center justify-end gap-2">
                  <div className="flex h-full w-full items-end justify-center gap-1.5">
                    <div
                      title={`吞吐水位 ${b.qps}%`}
                      style={{ height: `${b.qps}%` }}
                      className="w-3.5 rounded-t bg-brand transition-all duration-300 sm:w-4"
                    />
                    <div
                      title={`P99 水位 ${b.p99}%`}
                      style={{ height: `${b.p99}%` }}
                      className="w-3.5 rounded-t bg-brand/30 transition-all duration-300 sm:w-4"
                    />
                  </div>
                  <span className="font-mono text-[10.5px] text-fg-muted">{b.label}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="xl:col-span-4">
          <CardHeader>
            <div>
              <CardTitle>核心集群健康度</CardTitle>
              <CardDescription>CPU / 内存 / 推理 GPU / 磁盘水位</CardDescription>
            </div>
            <Cpu size={15} className="text-brand-text" />
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 py-2">
              <div className="flex flex-col items-center">
                <Progress variant="circle" size="md" value={54} tone="brand" label="CPU" />
              </div>
              <div className="flex flex-col items-center">
                <Progress variant="circle" size="md" value={68} tone="success" label="内存" />
              </div>
              <div className="flex flex-col items-center">
                <Progress variant="circle" size="md" value={84} tone="warning" label="GPU 算力" />
              </div>
              <div className="flex flex-col items-center">
                <Progress variant="circle" size="md" value={41} tone="brand" label="存储" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Incidents Table + Timeline */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <DataTable
            columns={columns}
            data={incidents}
            actions={(r) =>
              r.status === '待处理' ? (
                <Button
                  size="sm"
                  variant="soft"
                  leadingIcon={<Check size={12} />}
                  onClick={() => {
                    setIncidents((prev) =>
                      prev.map((item) => (item.id === r.id ? { ...item, status: '已确认' } : item)),
                    );
                    toast.push({ tone: 'success', title: `已认领并确认告警 ${r.service}` });
                  }}
                >
                  确认
                </Button>
              ) : (
                <span className="text-xs text-fg-dim">已处理</span>
              )
            }
          />
        </div>

        <Card className="xl:col-span-4">
          <CardHeader>
            <CardTitle>自动自愈执行轨迹</CardTitle>
          </CardHeader>
          <CardContent>
            <Timeline
              items={[
                { id: 'e1', title: '检测到 ai-gateway 首字延迟抖动', time: '4 分钟前', tone: 'warning', active: true },
                { id: 'e2', title: '流量调度器自动分流 30% 至备用通道', time: '3 分钟前', tone: 'brand' },
                { id: 'e3', title: '华南出口节点 TLS 握手恢复正常', time: '52 分钟前', tone: 'success' },
              ]}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
