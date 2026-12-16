import { useState } from 'react';
import {
  Activity,
  AlertCircle,
  Bell,
  Building2,
  Check,
  ClipboardList,
  Copy,
  Database,
  Download,
  FileText,
  FolderKanban,
  Globe,
  Kanban,
  Layers,
  MoreHorizontal,
  Play,
  Plus,
  RefreshCw,
  Search,
  Settings2,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Table2,
  Trash2,
  WandSparkles,
} from 'lucide-react';
import { AdminIntegrationScene } from './scenes/AdminScene';
import { ComplexFormIntegrationScene } from './scenes/ComplexFormScene';
import { WebsiteIntegrationScene } from './scenes/WebsiteScene';
import {
  AnalyticsObservabilityScene,
  KanbanWorkspaceScene,
} from './scenes/WorkspaceExtrasScenes';
import {
  AiImagePanel,
  AiPanel,
  Alert,
  Avatar,
  AvatarGroup,
  Badge,
  Banner,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CheckableTag,
  CheckboxGroup,
  CodeBlock,
  Collapse,
  ColorPicker,
  CopyableText,
  CountBadge,
  DataTable,
  DatePicker,
  DateRangePicker,
  Descriptions,
  Dialog,
  Divider,
  Drawer,
  DropdownMenu,
  EditorShell,
  EmptyState,
  IconButton,
  ImagePreview,
  Input,
  Kbd,
  NumberInput,
  OtpInput,
  Popconfirm,
  Popover,
  Progress,
  RadioGroup,
  Rate,
  Result,
  Segmented,
  Select,
  Skeleton,
  Slider,
  Splitter,
  Statistic,
  Steps,
  Switch,
  Tabs,
  TagInput,
  Textarea,
  Timeline,
  TimePicker,
  Tooltip,
  Tree,
  Upload,
  useToast,
  type AiImageResult,
  type AiMessage,
  type CalendarDateMeta,
  type TableColumn,
  type Tone,
} from '../src';

interface WorkspaceProject {
  id: number;
  code: string;
  name: string;
  product: string;
  owner: string;
  status: '进行中' | '已完成' | '待开始' | '已暂停';
  priority: '高' | '中' | '低';
  progress: number;
  budget: string;
  updated: string;
}

const PROJECTS: WorkspaceProject[] = [
  { id: 1, code: 'PRJ-201', name: '绘界 v3 智能架构拓扑画布', product: '绘界', owner: '图形引擎组', status: '进行中', priority: '高', progress: 78, budget: '¥48,000', updated: '刚刚' },
  { id: 2, code: 'PRJ-202', name: '墨格多端离线知识索引引擎', product: '墨格', owner: '文档协作组', status: '进行中', priority: '高', progress: 64, budget: '¥36,500', updated: '12 分钟前' },
  { id: 3, code: 'PRJ-203', name: '序格跨团队里程碑甘特视图', product: '序格', owner: '项目管理组', status: '已完成', priority: '中', progress: 100, budget: '¥29,000', updated: '昨天' },
  { id: 4, code: 'PRJ-204', name: '光格 AI 批量海报精修管线', product: '光格', owner: '视觉生成组', status: '待开始', priority: '中', progress: 15, budget: '¥52,000', updated: '周一' },
  { id: 5, code: 'PRJ-205', name: 'Tokeny 统一积分网关与 402 闭环', product: '平台底座', owner: '基础架构组', status: '已完成', priority: '高', progress: 100, budget: '¥64,000', updated: '3 天前' },
  { id: 6, code: 'PRJ-206', name: '品牌资产与多主题令牌归档', product: '设计系统', owner: '设计中心', status: '已暂停', priority: '低', progress: 32, budget: '¥18,000', updated: '上周' },
];

const HOLIDAY_META = (iso: string): CalendarDateMeta | undefined => {
  if (iso.endsWith('-12-12')) return { badge: '今', tone: 'brand', tooltip: '当前发布日' };
  if (iso.endsWith('-12-25')) return { badge: '休', tone: 'danger', tooltip: '节假日' };
  if (iso.endsWith('-12-26')) return { badge: '班', tone: 'warning', tooltip: '调休工作日' };
  return undefined;
};

const CANVAS_IMG_A =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420" viewBox="0 0 640 420"><defs><linearGradient id="sa" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4f46e5"/><stop offset="55%" stop-color="#7c3aed"/><stop offset="100%" stop-color="#0ea5e9"/></linearGradient></defs><rect width="640" height="420" fill="url(#sa)"/><rect x="44" y="48" width="260" height="148" rx="20" fill="#fff" fill-opacity="0.18"/><rect x="332" y="48" width="264" height="148" rx="20" fill="#fff" fill-opacity="0.12"/><rect x="44" y="220" width="552" height="152" rx="20" fill="#fff" fill-opacity="0.14"/></svg>`,
  );

const CANVAS_IMG_B =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420" viewBox="0 0 640 420"><defs><linearGradient id="sb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="60%" stop-color="#1e1b4b"/><stop offset="100%" stop-color="#0f766e"/></linearGradient></defs><rect width="640" height="420" fill="url(#sb)"/><circle cx="170" cy="210" r="96" fill="#6366f1" fill-opacity="0.35"/><circle cx="460" cy="210" r="110" fill="#14b8a6" fill-opacity="0.28"/></svg>`,
  );

/* ============================================================================
 * 场景 1：高密度项目控制台（筛选栏对齐 + 复杂表格 + 弹窗嵌套 + 详情抽屉）
 * ============================================================================ */
function ConsoleIntegrationScene() {
  const toast = useToast();
  const [rows, setRows] = useState<WorkspaceProject[]>(PROJECTS);
  const [statusFilter, setStatusFilter] = useState<string[]>(['进行中', '已完成']);
  const [range, setRange] = useState<[string | null, string | null]>(['2026-12-01', '2026-12-25']);
  const [accentHex, setAccentHex] = useState('#4F46E5');
  const [viewMode, setViewMode] = useState('table');
  const [createOpen, setCreateOpen] = useState(false);
  const [detailRow, setDetailRow] = useState<WorkspaceProject | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(4);

  // Dialog form state
  const [newName, setNewName] = useState('');
  const [newProduct, setNewProduct] = useState<string | null>('绘界');
  const [newTags, setNewTags] = useState<string[]>(['Q4 重点', '双主题']);
  const [newDate, setNewDate] = useState<string | null>('2026-12-20');
  const [newRange, setNewRange] = useState<[number, number]>([20, 85]);

  const filtered = rows.filter((r) => statusFilter.length === 0 || statusFilter.includes(r.status));

  const columns: TableColumn<WorkspaceProject>[] = [
    {
      key: 'name',
      header: '项目名称',
      sortable: true,
      width: '28%',
      ellipsis: true,
      render: (r) => (
        <div className="min-w-0">
          <div className="truncate font-semibold text-fg">{r.name}</div>
          <div className="font-mono text-[11px] text-fg-dim">
            {r.code} · {r.product}
          </div>
        </div>
      ),
    },
    { key: 'owner', header: '负责团队', sortable: true },
    {
      key: 'status',
      header: '状态',
      sortable: true,
      filters: [
        { label: '进行中', value: '进行中' },
        { label: '已完成', value: '已完成' },
        { label: '待开始', value: '待开始' },
        { label: '已暂停', value: '已暂停' },
      ],
      marker: (r) => ({
        tone: (
          r.status === '已完成'
            ? 'success'
            : r.status === '已暂停'
              ? 'danger'
              : r.status === '待开始'
                ? 'neutral'
                : 'brand'
        ) as Tone,
        label: r.status,
      }),
    },
    {
      key: 'priority',
      header: '优先级',
      align: 'center',
      marker: (r) => ({
        tone: (r.priority === '高' ? 'danger' : r.priority === '中' ? 'warning' : 'neutral') as Tone,
        variant: 'outline',
        dot: false,
        label: `${r.priority}优`,
      }),
    },
    {
      key: 'progress',
      header: '完成进度',
      sortable: true,
      width: 150,
      render: (r) => (
        <div className="flex w-32 items-center gap-2">
          <Progress
            value={r.progress}
            size="sm"
            tone={r.progress === 100 ? 'success' : r.progress < 30 ? 'warning' : 'brand'}
            className="flex-1"
          />
          <span className="w-9 text-right font-mono text-xs tabular-nums text-fg-muted">
            {r.progress}%
          </span>
        </div>
      ),
    },
    { key: 'budget', header: '预算', align: 'right', cellClassName: 'font-mono tabular-nums' },
  ];

  return (
    <div className="space-y-5" data-scene="console">
      <Banner
        tone="brand"
        icon={<Sparkles size={14} />}
        action={
          <Button size="sm" variant="secondary" onClick={() => setCreateOpen(true)}>
            快速立项
          </Button>
        }
      >
        集成场景 A：多组件高密度控制台 — 验证工具栏同高对齐、表格展开/筛选/汇总、弹窗与抽屉内 Portal 零裁切。
      </Banner>

      {/* 4 联 KPI 卡片（含 SVG 火花图） */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Statistic
          label="活跃项目"
          value={rows.length}
          suffix="个"
          sparkline={[3, 4, 4, 5, 5, 6]}
          delta="较上月 +2"
          icon={<FolderKanban size={14} />}
        />
        <Statistic
          label="平均交付进度"
          value="64.8"
          suffix="%"
          sparkline={[38, 42, 49, 55, 61, 64.8]}
          delta="稳步推进"
          icon={<Sparkles size={14} />}
        />
        <Statistic
          label="本月预算投入"
          prefix="¥"
          value="24.8"
          suffix="万"
          sparkline={[18, 20, 19, 22, 23, 24.8]}
          delta="预算使用率 76%"
          deltaTone="neutral"
          icon={<Database size={14} />}
        />
        <Statistic
          label="风险阻塞项"
          value="1"
          suffix="项"
          sparkline={[4, 3, 3, 2, 1, 1]}
          delta="已下降 75%"
          deltaTone="danger"
          icon={<AlertCircle size={14} />}
        />
      </div>

      {/* 高密度筛选工具栏：同排多控件基线 & 高度一致性压测 */}
      <Card>
        <CardContent className="pt-5">
          <div
            data-align-row="console-toolbar"
            className="flex flex-wrap items-center gap-2.5"
          >
            <div className="w-56">
              <Select
                multiple
                clearable
                placeholder="筛选状态"
                values={statusFilter}
                onValuesChange={(vals) => setStatusFilter(vals)}
                options={[
                  { value: '进行中', label: '进行中' },
                  { value: '已完成', label: '已完成' },
                  { value: '待开始', label: '待开始' },
                  { value: '已暂停', label: '已暂停' },
                ]}
              />
            </div>

            <div className="w-[276px]">
              <DateRangePicker value={range} onChange={setRange} dateMeta={HOLIDAY_META} />
            </div>

            <div className="w-36">
              <ColorPicker value={accentHex} onChange={setAccentHex} />
            </div>

            <Segmented
              value={viewMode}
              onValueChange={setViewMode}
              options={[
                { value: 'table', label: '表格视图' },
                { value: 'cards', label: '卡片视图' },
              ]}
            />

            <div className="ml-auto flex flex-wrap items-center gap-2">
              <ButtonGroup>
                <Tooltip label="刷新列表" shortcut="R">
                  <Button
                    variant="secondary"
                    leadingIcon={<RefreshCw size={14} />}
                    onClick={() => toast.push({ title: '数据已同步至最新' })}
                  >
                    刷新
                  </Button>
                </Tooltip>
                <Button
                  variant="secondary"
                  leadingIcon={<Download size={14} />}
                  onClick={() => toast.push({ title: '已导出当前视图 CSV' })}
                >
                  导出
                </Button>
              </ButtonGroup>

              <Button
                variant="primary"
                leadingIcon={<Plus size={14} />}
                onClick={() => setCreateOpen(true)}
              >
                新建项目
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 主数据区 */}
      {viewMode === 'table' ? (
        <DataTable
          columns={columns}
          data={filtered}
          showIndex
          resizable
          exportable={{ filename: 'tokeny-console-projects.csv' }}
          fullscreenable
          rowSelection
          densitySwitch
          columnSettings
          striped
          stickyActions
          expandable={{
            expandedRowRender: (r) => (
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge tone="brand">{r.product}</Badge>
                  <span>
                    项目编号 <CopyableText text={r.code} /> · 最近更新于 {r.updated}
                  </span>
                </div>
                <Button size="sm" variant="soft" onClick={() => setDetailRow(r)}>
                  打开详情抽屉
                </Button>
              </div>
            ),
          }}
          summary={(visible) => {
            const avg = Math.round(
              visible.reduce((s, item) => s + item.progress, 0) / Math.max(1, visible.length),
            );
            return (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span>汇总：当前展示 {visible.length} 个项目</span>
                <span className="font-mono text-brand">平均完成进度 {avg}%</span>
              </div>
            );
          }}
          batchActions={(selected, clear) => (
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="soft"
                onClick={() => {
                  toast.push({ tone: 'success', title: `已批量推送 ${selected.length} 项到评审队列` });
                  clear();
                }}
              >
                批量评审
              </Button>
            </div>
          )}
          actions={(r) => (
            <>
              <Button size="sm" variant="link" onClick={() => setDetailRow(r)}>
                详情
              </Button>
              <Popconfirm
                title={`确认删除「${r.name}」？`}
                description="删除后仅在当前演示状态移除，刷新页面可恢复。"
                confirmText="确认删除"
                onConfirm={() => {
                  setRows((prev) => prev.filter((item) => item.id !== r.id));
                  toast.push({
                    tone: 'danger',
                    title: `已移除 ${r.code}`,
                    action: {
                      label: '撤销恢复',
                      onClick: () => setRows(PROJECTS),
                    },
                  });
                }}
              >
                <IconButton label={`删除 ${r.name}`} size="sm" variant="ghost">
                  <Trash2 size={14} className="text-red-500" />
                </IconButton>
              </Popconfirm>
              <DropdownMenu
                trigger={
                  <IconButton label={`更多操作 ${r.name}`} size="sm">
                    <MoreHorizontal size={15} />
                  </IconButton>
                }
                items={[
                  { id: 'open', label: '打开详情抽屉', icon: <FileText size={14} />, onSelect: () => setDetailRow(r) },
                  { id: 'copy', label: '复制项目编号', icon: <Copy size={14} />, shortcut: '⌘C', onSelect: () => toast.push({ title: `已复制 ${r.code}` }) },
                  { id: 'share', label: '分享给团队', icon: <Share2 size={14} />, dividerBefore: true, onSelect: () => toast.push({ title: '分享链接已生成' }) },
                ]}
              />
            </>
          )}
          pagination={{
            page,
            pageSize,
            total: filtered.length,
            showTotal: true,
            showQuickJumper: true,
            pageSizeOptions: [4, 6, 10],
            onChange: (p, s) => {
              setPage(p);
              setPageSize(s);
            },
          }}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((r) => (
            <Card key={r.id} interactive onClick={() => setDetailRow(r)}>
              <CardHeader>
                <div className="min-w-0">
                  <CardTitle className="truncate">{r.name}</CardTitle>
                  <CardDescription>
                    {r.code} · {r.owner}
                  </CardDescription>
                </div>
                <Badge tone={r.status === '已完成' ? 'success' : r.status === '已暂停' ? 'danger' : 'brand'} dot>
                  {r.status}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-3">
                <Progress value={r.progress} label="交付进度" />
                <div className="flex items-center justify-between text-xs text-fg-muted">
                  <AvatarGroup people={[{ name: '林一' }, { name: '陈木' }, { name: '周宁' }]} />
                  <span className="font-mono font-semibold text-fg">{r.budget}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* 复杂新建项目弹窗：嵌套多种 Portal 浮层控件验证零裁切 */}
      <Dialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        size="lg"
        title="新建矩阵项目"
        description="弹窗内同时集成组合输入框、Portal 多选下拉、日历选择器、取色器、区间滑块与自动撑高文本域。"
        footer={
          <>
            <Button variant="secondary" onClick={() => setCreateOpen(false)}>
              取消
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                const title = newName.trim() || '新建协同工作空间';
                setRows((prev) => [
                  {
                    id: Date.now(),
                    code: `PRJ-${200 + prev.length + 1}`,
                    name: title,
                    product: newProduct ?? '绘界',
                    owner: '产品团队',
                    status: '进行中',
                    priority: '高',
                    progress: newRange[0],
                    budget: '¥32,000',
                    updated: '刚刚',
                  },
                  ...prev,
                ]);
                setNewName('');
                setCreateOpen(false);
                toast.push({ tone: 'success', title: `项目「${title}」已创建` });
              }}
            >
              确认立项
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
            <Input
              label="项目名称"
              required
              placeholder="例如：绘界 2027 春季版本"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              clearable
              showCount
              maxLength={40}
            />
            <Select
              label="归属产品线"
              required
              searchable
              creatable
              value={newProduct}
              onValueChange={setNewProduct}
              options={[
                { value: '绘界', label: '绘界 DiagramForge' },
                { value: '墨格', label: '墨格 InkGrid' },
                { value: '序格', label: '序格 PhaseGrid' },
                { value: '光格', label: '光格 LumaGrid' },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
            <DatePicker
              label="目标里程碑日期"
              value={newDate}
              onChange={setNewDate}
              dateMeta={HOLIDAY_META}
              hint="支持直接键入日期或点选 12 年/月面板"
            />
            <ColorPicker label="看板标识色" value={accentHex} onChange={setAccentHex} />
          </div>

          <TagInput label="关联标签" value={newTags} onChange={setNewTags} maxTags={6} />

          <Slider
            range
            label="预期里程碑完成区间"
            rangeValue={newRange}
            onRangeChange={setNewRange}
            unit="%"
          />

          <Textarea
            label="交付目标描述"
            autoSize={{ minRows: 2, maxRows: 4 }}
            showCount
            maxLength={200}
            placeholder="简述关键交付物与验收标准..."
          />
        </div>
      </Dialog>

      {/* 项目详情抽屉：嵌套 Descriptions + Tabs + Timeline + DateRangePicker */}
      <Drawer
        open={Boolean(detailRow)}
        onClose={() => setDetailRow(null)}
        size="lg"
        title={detailRow?.name ?? '项目详情'}
        description={detailRow ? `${detailRow.code} · 归属 ${detailRow.product}` : undefined}
        footer={
          <>
            <Button variant="secondary" onClick={() => setDetailRow(null)}>
              关闭
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                toast.push({ tone: 'success', title: '项目属性已保存' });
                setDetailRow(null);
              }}
            >
              保存变更
            </Button>
          </>
        }
      >
        {detailRow && (
          <div className="space-y-5">
            <Descriptions
              columns={2}
              items={[
                { key: 'code', label: '项目编号', value: <CopyableText text={detailRow.code} /> },
                { key: 'owner', label: '负责团队', value: detailRow.owner },
                { key: 'budget', label: '预算额度', value: <span className="font-mono">{detailRow.budget}</span> },
                { key: 'status', label: '当前状态', value: <Badge tone="brand" pulse>{detailRow.status}</Badge> },
              ]}
            />

            <Tabs
              variant="pills"
              items={[
                {
                  value: 'timeline',
                  label: '执行时间轴',
                  content: (
                    <Timeline
                      items={[
                        { id: 't1', title: '架构评审通过', time: '3 天前', tone: 'success' },
                        { id: 't2', title: '组件库联动开发中', time: '进行中', tone: 'brand', active: true },
                        { id: 't3', title: '全量回归验收', time: '下周二', tone: 'neutral' },
                      ]}
                    />
                  ),
                },
                {
                  value: 'config',
                  label: '排期与评分',
                  content: (
                    <div className="space-y-4">
                      <DateRangePicker label="迭代周期" value={range} onChange={setRange} dateMeta={HOLIDAY_META} />
                      <div className="flex items-center justify-between rounded-xl border border-line bg-subtle/60 px-3.5 py-2.5">
                        <span className="text-xs font-semibold text-fg-secondary">当前健康度评分</span>
                        <Rate allowHalf defaultValue={4.5} tooltips={['危险', '偏低', '正常', '良好', '极佳']} />
                      </div>
                    </div>
                  ),
                },
              ]}
            />
          </div>
        )}
      </Drawer>
    </div>
  );
}

/* ============================================================================
 * 场景 2：画布编辑器 + Splitter + 双模 AI 停靠工作台（绘界/光格真实还原）
 * ============================================================================ */
function StudioEditorScene() {
  const toast = useToast();
  const [aiOpen, setAiOpen] = useState(true);
  const [aiTab, setAiTab] = useState<'chat' | 'image'>('chat');
  const [fillHex, setFillHex] = useState('#4F46E5');
  const [opacity, setOpacity] = useState(92);
  const [strokeW, setStrokeW] = useState(2);
  const [snapGrid, setSnapGrid] = useState(true);
  const [previewOpen, setPreviewOpen] = useState(false);

  const [messages, setMessages] = useState<AiMessage[]>([
    { id: 'm1', role: 'user', timestamp: '14:20', content: '帮我把核心网关和三款产品画成分层架构图。' },
    {
      id: 'm2',
      role: 'assistant',
      timestamp: '14:20',
      content: '已生成 3 层标准拓扑：顶部统一网关层、中间产品工作台层、底部双引擎存储层。',
      steps: [
        { id: 's1', label: '分析当前画布 6 个选中节点', status: 'done' },
        { id: 's2', label: '自动对齐正交连线与间距', status: 'done' },
      ],
      confirmation: {
        title: '应用自动排版布局',
        description: '将微调 6 个容器坐标并对齐 8px 网格。',
      },
    },
  ]);

  const [results, setResults] = useState<AiImageResult[]>([
    { id: 'i1', src: CANVAS_IMG_A, aspectRatio: '16:9', prompt: '蓝紫玻璃矩阵主视觉', selected: true },
    { id: 'i2', src: CANVAS_IMG_B, aspectRatio: '16:9', prompt: '黑曜石科技感背景', selected: false },
  ]);

  return (
    <div className="space-y-4" data-scene="editor">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-fg">
            集成场景 B：EditorShell + Splitter + 图层 Tree + 属性栏 + 双模停靠 AI 面板
          </h2>
          <p className="text-xs text-fg-muted">
            验证 48px 顶栏、拖拽分栏、右侧 380px AI 对话/绘画切换、画布灯箱与 28px 底部状态栏在双主题下的协调性。
          </p>
        </div>
        <Segmented
          size="sm"
          value={aiTab}
          onValueChange={(v) => {
            setAiTab(v as 'chat' | 'image');
            setAiOpen(true);
          }}
          options={[
            { value: 'chat', label: 'AI 助手', icon: <Sparkles size={13} /> },
            { value: 'image', label: 'AI 绘画', icon: <WandSparkles size={13} /> },
          ]}
        />
      </div>

      <EditorShell
        documentTitle="Tokeny 矩阵统一架构图.df"
        onBack={() => toast.push({ title: '返回项目列表' })}
        points={1280}
        aiOpen={aiOpen}
        onToggleAi={() => setAiOpen((o) => !o)}
        toolbar={
          <div className="flex items-center gap-1.5">
            <ButtonGroup>
              <Tooltip label="选择工具" shortcut="V">
                <Button size="sm" variant="secondary">选择</Button>
              </Tooltip>
              <Tooltip label="添加容器" shortcut="R">
                <Button size="sm" variant="secondary">矩形</Button>
              </Tooltip>
              <Tooltip label="正交连线" shortcut="L">
                <Button size="sm" variant="secondary">连线</Button>
              </Tooltip>
            </ButtonGroup>
            <Divider orientation="vertical" />
            <Button
              size="sm"
              variant="primary"
              leadingIcon={<Play size={12} />}
              onClick={() => toast.push({ tone: 'success', title: '已进入演示模式' })}
            >
              预览
            </Button>
          </div>
        }
        aiPanel={
          aiTab === 'chat' ? (
            <AiPanel
              className="h-full rounded-none border-0 shadow-none"
              points={1280}
              contextItems={[
                { label: '画布', value: '统一架构图' },
                { label: '选中', value: '3 个节点' },
              ]}
              messages={messages}
              prompts={['一键美化排版', '补齐鉴权连线']}
              onSend={(text) =>
                setMessages((prev) => [
                  ...prev,
                  { id: `u-${Date.now()}`, role: 'user', timestamp: '刚刚', content: text },
                  { id: `a-${Date.now() + 1}`, role: 'assistant', timestamp: '刚刚', content: `已执行「${text}」，画布节点已更新。` },
                ])
              }
              onConfirm={(msg) => {
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === msg.id && m.confirmation
                      ? { ...m, confirmation: { ...m.confirmation, confirmed: true } }
                      : m,
                  ),
                );
                toast.push({ tone: 'success', title: '已应用 AI 自动排版' });
              }}
            />
          ) : (
            <AiImagePanel
              className="h-full rounded-none border-0 shadow-none"
              points={1280}
              defaultPrompt="极简玻璃拟态云架构封面图，暗色蓝紫微光"
              results={results}
              onSelectResult={(r) =>
                setResults((prev) => prev.map((x) => ({ ...x, selected: x.id === r.id })))
              }
              onApplyResult={() => toast.push({ tone: 'success', title: '已插入当前画布背景层' })}
              onGenerate={() => toast.push({ tone: 'brand', title: '已提交 AI 生图任务' })}
            />
          )
        }
        statusLeft={
          <span className="inline-flex items-center gap-2">
            <Badge size="sm" tone="success" pulse>
              已同步
            </Badge>
            <span>节点 12 · 连线 18</span>
          </span>
        }
        statusRight={
          <span className="inline-flex items-center gap-2 font-mono">
            <span>缩放 {opacity}%</span>
            <span>·</span>
            <span>网格 {snapGrid ? 'ON' : 'OFF'}</span>
          </span>
        }
        className="h-[640px]"
      >
        <Splitter
          defaultRatio={30}
          minRatio={22}
          maxRatio={48}
          className="h-full rounded-none border-0 shadow-none"
          primary={
            <div className="flex h-full flex-col divide-y divide-line bg-surface">
              <div className="p-3">
                <div className="mb-2 flex items-center justify-between text-xs font-bold text-fg">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers size={13} className="text-brand" /> 图层树
                  </span>
                  <span className="font-mono text-[10px] text-fg-dim">6 项</span>
                </div>
                <Tree
                  searchable
                  searchPlaceholder="过滤图层..."
                  defaultExpandedKeys={['root']}
                  data={[
                    {
                      key: 'root',
                      title: 'Tokeny 架构画布',
                      children: [
                        { key: 'gw', title: '统一 SSO 网关' },
                        { key: 'ai', title: 'AI 积分路由器' },
                        { key: 'ui', title: 'Tokeny UI 卡片' },
                      ],
                    },
                  ]}
                />
              </div>

              <div className="space-y-3 p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-fg">
                  <SlidersHorizontal size={13} className="text-brand" /> 选中样式
                </div>
                <ColorPicker size="sm" label="填充色" value={fillHex} onChange={setFillHex} />
                <NumberInput size="sm" label="描边宽度" value={strokeW} min={0} max={12} suffix="px" onChange={setStrokeW} />
                <Slider label="画布不透明度" value={opacity} min={20} max={100} unit="%" onChange={setOpacity} />
                <Switch size="sm" checked={snapGrid} onChange={setSnapGrid} label="吸附 8px 网格" />
              </div>
            </div>
          }
          secondary={
            <div className="tk-dot-grid relative flex h-full items-center justify-center bg-canvas/70 p-6">
              <div className="w-full max-w-md space-y-4">
                <Card variant="elevated" className="overflow-hidden">
                  <div
                    className="h-2 w-full"
                    style={{ backgroundColor: fillHex, opacity: opacity / 100 }}
                  />
                  <CardHeader>
                    <div>
                      <CardTitle>核心拓扑节点 · Gateway</CardTitle>
                      <CardDescription>拖拽左侧 Splitter 分隔手柄检验画布自适应重排</CardDescription>
                    </div>
                    <Badge tone="brand" pulse>运行中</Badge>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <button
                      type="button"
                      onClick={() => setPreviewOpen(true)}
                      className="group relative block w-full overflow-hidden rounded-xl border border-line"
                    >
                      <img
                        src={CANVAS_IMG_A}
                        alt="架构预览图"
                        className="h-36 w-full object-cover transition group-hover:scale-[1.02]"
                      />
                      <span className="absolute bottom-2 right-2 rounded-md bg-black/70 px-2 py-0.5 text-[10px] font-semibold text-white">
                        点击灯箱放大
                      </span>
                    </button>
                    <div className="flex items-center justify-between text-xs text-fg-muted">
                      <span>描边 {strokeW}px · 不透明度 {opacity}%</span>
                      <span className="font-mono">{fillHex}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <ImagePreview
                open={previewOpen}
                onClose={() => setPreviewOpen(false)}
                images={[
                  { src: CANVAS_IMG_A, alt: '架构预览图 A', caption: 'Tokeny 架构主画布导出预览' },
                  { src: CANVAS_IMG_B, alt: '架构预览图 B', caption: '暗色主题视觉稿' },
                ]}
              />
            </div>
          }
        />
      </EditorShell>
    </div>
  );
}

/* ============================================================================
 * 场景 3：像素级表单对齐 & 多控件混排压测页
 * ============================================================================ */
function FormAlignmentScene() {
  const toast = useToast();
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState('6824');
  const [rate, setRate] = useState(4.5);
  const [filters, setFilters] = useState<string[]>(['双主题', 'Portal']);

  return (
    <div className="space-y-5" data-scene="forms">
      <Card>
        <CardHeader>
          <div>
            <CardTitle>像素级基线对齐压测矩阵（同行 4 种不同控件 + 底部提示零推挤）</CardTitle>
            <CardDescription>
              切换顶栏 SM / MD / LG 全局尺寸与黑白主题，验证同行内 Input、Select、DatePicker、ColorPicker、TimePicker、NumberInput、Button 严格齐平。
            </CardDescription>
          </div>
          <Badge tone="brand">对齐校验</Badge>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Row 1: 带 label 且混杂 hint / error 的 4 列网格 */}
          <div
            data-align-row="form-grid-4"
            className="grid grid-cols-1 items-start gap-4 md:grid-cols-2 xl:grid-cols-4"
          >
            <Input
              label="工作区名称"
              required
              defaultValue="Tokeny Studio"
              leadingIcon={<FileText size={14} />}
              clearable
              hint="底部提示绝不可把本框向上顶起"
            />
            <Select
              label="部署区域"
              required
              defaultValue="sh"
              clearable
              options={[
                { value: 'sh', label: '华东 2（上海）' },
                { value: 'bj', label: '华北 2（北京）' },
                { value: 'sg', label: '新加坡节点' },
              ]}
            />
            <DatePicker
              label="上线日期"
              defaultValue="2026-12-20"
              dateMeta={HOLIDAY_META}
              error="示例错误态：依然与左侧保持顶对齐"
            />
            <ColorPicker label="主题品牌色" defaultValue="#4F46E5" />
          </div>

          <Divider dashed label="无标签工具栏混排（检验单行控件严格等高）" labelAlign="left" />

          {/* Row 2: 无 label 同排严格等高校验 */}
          <div
            data-align-row="inline-equal-height"
            className="flex flex-wrap items-center gap-2.5"
          >
            <div className="w-48">
              <Input placeholder="搜索关键词..." leadingIcon={<Search size={14} />} clearable />
            </div>
            <div className="w-44">
              <Select
                defaultValue="pro"
                options={[
                  { value: 'pro', label: 'Tokeny Pro' },
                  { value: 'fast', label: 'Tokeny Fast' },
                ]}
              />
            </div>
            <div className="w-40">
              <TimePicker defaultValue="09:30" />
            </div>
            <div className="w-36">
              <NumberInput defaultValue={12} min={1} max={100} suffix="核" />
            </div>
            <Button variant="primary" leadingIcon={<Check size={14} />}>
              应用筛选
            </Button>
            <Button variant="secondary">重置</Button>
            <IconButton label="更多设置" variant="secondary">
              <Settings2 size={15} />
            </IconButton>
          </div>

          <Divider dashed label="组合输入 + 密码显隐 + 安全校验" labelAlign="left" />

          <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-3">
            <Input label="专属域名" addonBefore="https://" addonAfter=".tokeny.ai" defaultValue="design" />
            <Input label="管理员口令" type="password" defaultValue="Precision2026!" passwordToggle />
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-fg-secondary">双因子验证码 (OtpInput)</div>
              <OtpInput
                length={6}
                value={otp}
                onChange={setOtp}
                onComplete={(code) => toast.push({ tone: 'success', title: `验证码 ${code} 已验证` })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2">
            <div className="space-y-4">
              <CheckboxGroup
                showSelectAll
                orientation="horizontal"
                defaultValue={['sso', 'audit']}
                options={[
                  { value: 'sso', label: '开启统一 SSO' },
                  { value: 'audit', label: '记录操作审计' },
                  { value: 'webhook', label: '推送 Webhook' },
                ]}
              />
              <RadioGroup
                variant="cards"
                defaultValue="hybrid"
                options={[
                  { value: 'local', label: '纯本地单二进制', description: '数据完全保存在 SQLite 文件中' },
                  { value: 'hybrid', label: 'SQLite + MySQL 双轨', description: '平滑升级至云端集群协同' },
                ]}
              />
            </div>

            <div className="space-y-4">
              <Upload multiple maxCount={3} maxSizeMB={10} hint="拖拽配置文件或封面图（最多 3 个，≤10MB）" />
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-subtle/60 px-3.5 py-2.5">
                <span className="text-xs font-semibold text-fg-secondary">设计系统满意度</span>
                <Rate allowHalf value={rate} onChange={setRate} tooltips={['1星', '2星', '3星', '4星', '满分']} />
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {['双主题', 'Portal', '等高阶梯', 'AI 原生'].map((t) => {
              const active = filters.includes(t);
              return (
                <CheckableTag
                  key={t}
                  size="sm"
                  checked={active}
                  showCheckIcon
                  onChange={(checked) =>
                    setFilters((prev) => (checked ? [...prev, t] : prev.filter((x) => x !== t)))
                  }
                >
                  {t}
                </CheckableTag>
              );
            })}
          </div>
          <div className="flex items-center gap-2">
            <Kbd>⌘</Kbd>
            <Kbd>S</Kbd>
            <Button
              variant="primary"
              onClick={() => toast.push({ tone: 'success', title: '全部表单配置校验通过' })}
            >
              保存设置
            </Button>
          </div>
        </CardFooter>
      </Card>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>竖向可点击步骤条 + 进度联动</CardTitle>
          </CardHeader>
          <CardContent>
            <Steps
              orientation="vertical"
              current={step}
              onStepClick={setStep}
              items={[
                { title: '初始化令牌', description: '锁定暖瓷白 / 黑曜石双主题与 5 套品牌色' },
                { title: '接入表单与数据表格', description: '完成筛选工具栏、展开行与 Portal 浮层校验' },
                { title: '灰度上线', description: '全矩阵应用统一升级 @tokeny/ui' },
              ]}
            />
          </CardContent>
        </Card>

        <CodeBlock
          filename="integration-check.tsx"
          highlightLines={[4, 5]}
          code={`// 多控件同排零错位示例
<div className="flex flex-wrap items-center gap-2.5">
  <Input placeholder="搜索..." clearable />
  <Select options={models} />
  <DatePicker />
  <ColorPicker />
  <Button variant="primary">确认</Button>
</div>`}
        />
      </div>
    </div>
  );
}

/* ============================================================================
 * 场景 4：极端边界、溢出、嵌套滚动与反馈矩阵
 * ============================================================================ */
function StressMatrixScene() {
  const toast = useToast();

  return (
    <div className="space-y-5" data-scene="stress">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>受限滚动容器内 Portal 浮层压测</CardTitle>
              <CardDescription>
                容器强制 overflow-auto 且高度 200px，测试内部 Select / DatePicker / Popover / Popconfirm 均破窗正常悬浮。
              </CardDescription>
            </div>
            <CountBadge count={12} tone="brand">
              <IconButton label="通知" size="sm" variant="secondary">
                <Bell size={14} />
              </IconButton>
            </CountBadge>
          </CardHeader>
          <CardContent>
            <div className="tk-scrollbar h-[200px] space-y-3 overflow-auto rounded-xl border border-dashed border-line-strong bg-subtle/50 p-4">
              <div className="text-xs font-semibold text-fg-muted">
                向下滚动并在底部展开组件，确认浮层向上翻转且永不被 overflow-auto 裁切：
              </div>
              <Select
                label="容器内下拉选择"
                searchable
                defaultValue="a"
                options={[
                  { value: 'a', label: '选项 A · 超长名称用于检验截断与省略号是否正确工作' },
                  { value: 'b', label: '选项 B · 绘界 DiagramForge 引擎' },
                  { value: 'c', label: '选项 C · 墨格 InkGrid 引擎' },
                  { value: 'd', label: '选项 D · 序格 PhaseGrid 引擎' },
                ]}
              />
              <DatePicker label="容器内日历选择" defaultValue="2026-12-12" dateMeta={HOLIDAY_META} />
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <Popover
                  trigger={<Button size="sm" variant="soft">展开 Popover</Button>}
                  title="Portal 定位正常"
                  content="即使在 overflow:auto 盒子内部，气泡卡片依然挂载在 body 顶层。"
                />
                <Popconfirm
                  title="确认执行清理？"
                  onConfirm={() => toast.push({ tone: 'success', title: '确认动作已触发' })}
                >
                  <Button size="sm" variant="danger">测试 Popconfirm</Button>
                </Popconfirm>
                <Tooltip label="快捷键提示测试" shortcut="⌘⇧P">
                  <Button size="sm" variant="secondary">悬停 Tooltip</Button>
                </Tooltip>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>进度条（线形条纹 + 环形）与流光骨架屏</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <Progress value={68} label="AI 模型批量渲染任务" striped />
            <div className="flex flex-wrap items-center justify-around gap-4 pt-1">
              <Progress variant="circle" size="sm" value={42} label="内存" />
              <Progress variant="circle" size="md" value={76} tone="success" label="构建健康度" />
              <Progress variant="circle" size="lg" value={91} tone="warning" label="积分额度" />
            </div>
            <div className="grid grid-cols-3 gap-3 border-t border-line pt-4">
              <Skeleton className="h-8" />
              <Skeleton className="h-8" />
              <Skeleton className="h-8" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="space-y-3">
          <Alert tone="info" closable title="可关闭信息提示" description="点击右侧关闭按钮可移除该 Alert。" />
          <Alert tone="success" title="构建校验通过" description="全部 40 个组件模块零类型错误。" />
          <Alert tone="warning" title="超长不换行字符串溢出防护" description="tokeny_ultra_long_identifier_without_spaces_20261212_precision_studio_verification_check" />
          <Collapse
            accordion
            defaultActiveKeys={['1']}
            items={[
              { key: '1', title: '展开检查手风琴动画与内容排布', content: '使用 CSS grid-rows-[0fr/1fr] 过渡，展开和收起平滑无跳动。' },
              { key: '2', title: '暗色与浅色主题自动同步说明', content: '所有 Portal 浮层均通过 readPortalTheme 读取当前子树主题与品牌变量。' },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Result
            status="credits"
            title="积分不足 402"
            subtitle="统一引导至充值页。"
            extra={<Button size="sm" variant="primary">去充值</Button>}
          />
          <EmptyState
            icon={<FolderKanban size={20} />}
            title="暂无匹配结果"
            description="尝试调整筛选条件或创建新项目。"
            action={<Button size="sm" variant="secondary">清空筛选</Button>}
          />
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 集成场景画廊总入口页（8 大真实系统场景，全维度联动主题编辑器与明暗模式）
 * ============================================================================ */

type SceneKey =
  | 'website'
  | 'admin'
  | 'complex-form'
  | 'editor'
  | 'kanban'
  | 'analytics'
  | 'console'
  | 'qa';

const SCENE_CATALOG: Array<{
  id: SceneKey;
  label: string;
  tagline: string;
  icon: typeof Globe;
}> = [
  { id: 'website', label: '前端官网', tagline: 'SaaS 营销门户 · Hero / 能力标签 / 价格套餐 / FAQ / 页脚', icon: Globe },
  { id: 'admin', label: '后台管理', tagline: '企业管理控制台 · 折叠侧栏 / 仪表盘 / RBAC 权限 / 订单 / 审计', icon: Building2 },
  { id: 'complex-form', label: '复杂表单', tagline: '4 步企业编排向导 · 动态增删规则数组 / 校验 / 实时费用估算', icon: ClipboardList },
  { id: 'editor', label: 'AI 编辑器', tagline: '画布工作台 · EditorShell / 分栏 / 图层树 / 双模 AI 助手', icon: Sparkles },
  { id: 'kanban', label: '协作看板', tagline: '敏捷研发与模板库 · 跨列拖拽 Kanban / 模板画廊 / 任务抽屉', icon: Kanban },
  { id: 'analytics', label: '数据监控', tagline: 'BI 与可观测大屏 · 吞吐延迟图 / 环形健康度 / 实时告警处置', icon: Activity },
  { id: 'console', label: '高密度表格', tagline: '项目控制台 · 多选筛选 / 可展开汇总表格 / 嵌套浮层弹窗', icon: Table2 },
  { id: 'qa', label: '对齐与压测', tagline: '像素级多控件基线对齐矩阵与受限容器 Portal 零裁切验证', icon: ShieldCheck },
];

export function IntegrationScenesPage() {
  const [activeScene, setActiveScene] = useState<SceneKey>('website');
  const [qaTab, setQaTab] = useState<'forms' | 'stress'>('forms');
  const currentMeta = SCENE_CATALOG.find((s) => s.id === activeScene) ?? SCENE_CATALOG[0];

  return (
    <div className="mx-auto max-w-[1400px] space-y-6">
      {/* Clean Arco-Caliber Scene Gallery Header */}
      <div className="space-y-4 border-b border-line pb-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-[24px] font-semibold tracking-tight text-fg">
              集成场景画廊
            </h1>
            <p className="mt-1 text-[13px] text-fg-secondary">
              覆盖品牌官网、企业后台、复杂多步表单、AI 编辑器、敏捷看板与监控大屏 8 大典型系统，全部实时响应浅/深主题与「主题编辑器」配置。
            </p>
          </div>
          <span className="rounded-md bg-subtle px-2.5 py-1 text-xs text-fg-muted">
            {currentMeta.tagline}
          </span>
        </div>

        {/* Clean Multi-System Scene Switcher */}
        <div
          role="tablist"
          aria-label="集成场景切换"
          className="flex flex-wrap items-center gap-1.5"
        >
          {SCENE_CATALOG.map((scene) => {
            const Icon = scene.icon;
            const active = activeScene === scene.id;
            return (
              <button
                key={scene.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`scene-tab-${scene.id}`}
                onClick={() => setActiveScene(scene.id)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-[13px] transition-colors ${
                  active
                    ? 'bg-brand text-brand-foreground font-medium'
                    : 'bg-subtle text-fg-secondary hover:bg-muted hover:text-fg font-normal'
                }`}
              >
                <Icon size={14} className="shrink-0" />
                <span>{scene.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeScene === 'website' && <WebsiteIntegrationScene />}
      {activeScene === 'admin' && <AdminIntegrationScene />}
      {activeScene === 'complex-form' && <ComplexFormIntegrationScene />}
      {activeScene === 'editor' && <StudioEditorScene />}
      {activeScene === 'kanban' && <KanbanWorkspaceScene />}
      {activeScene === 'analytics' && <AnalyticsObservabilityScene />}
      {activeScene === 'console' && <ConsoleIntegrationScene />}
      {activeScene === 'qa' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <Segmented
              size="sm"
              value={qaTab}
              onValueChange={(v) => setQaTab(v as 'forms' | 'stress')}
              options={[
                { value: 'forms', label: '多控件基线对齐矩阵' },
                { value: 'stress', label: '溢出与 Portal 边界压测' },
              ]}
            />
          </div>
          {qaTab === 'forms' ? <FormAlignmentScene /> : <StressMatrixScene />}
        </div>
      )}
    </div>
  );
}
