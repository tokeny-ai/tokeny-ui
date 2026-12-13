import { useMemo, useState, type ReactNode } from 'react';
import {
  AlertCircle,
  CalendarDays,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Database,
  Download,
  FileText,
  FolderKanban,
  Home,
  LayoutGrid,
  MoreHorizontal,
  Plus,
  Search,
  Settings2,
  Share2,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  AiImagePanel,
  AiPanel,
  Alert,
  Avatar,
  AvatarGroup,
  Badge,
  Banner,
  Breadcrumb,
  Button,
  ButtonGroup,
  Calendar,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CheckableTag,
  Checkbox,
  CheckboxGroup,
  CodeBlock,
  Collapse,
  ColorPicker,
  CopyableText,
  CountBadge,
  CreditsPill,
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
  LandingHeader,
  NumberInput,
  OtpInput,
  Pagination,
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
  Tag,
  TagInput,
  Textarea,
  Timeline,
  TimePicker,
  Tooltip,
  Tree,
  Upload,
  UserPill,
  useToast,
  WorkspaceShell,
  type AiImageResult,
  type AiMessage,
  type CalendarDateMeta,
  type TableColumn,
  type Tone,
} from '../src';

import { EcosystemDemoSection } from './ecosystemDemos';

/* ---------- Shared AntD-style DemoBox ---------- */
export function DemoBox({
  title,
  description,
  code,
  children,
  fullWidth = false,
}: {
  title: string;
  description?: string;
  code: string;
  children: ReactNode;
  fullWidth?: boolean;
}) {
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div
      className={`tk-surface flex flex-col overflow-hidden rounded-xl transition-colors ${
        fullWidth ? 'lg:col-span-2' : ''
      }`}
    >
      <div className="p-6">{children}</div>
      <div className="border-t border-line bg-subtle/40 px-5 py-3.5 dark:bg-canvas/45">
        <div className="text-[13px] font-bold text-fg">{title}</div>
        {description && <p className="mt-1 text-xs leading-relaxed text-fg-muted">{description}</p>}
      </div>
      <div className="flex items-center justify-end gap-1 border-t border-dashed border-line bg-subtle/40 px-3 py-1.5 text-fg-muted dark:bg-canvas/45">
        <button
          type="button"
          onClick={copy}
          className="inline-flex h-7 items-center gap-1 rounded-md px-2 text-[11px] font-medium transition hover:bg-muted hover:text-fg"
        >
          {copied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
          <span>{copied ? '已复制' : '复制代码'}</span>
        </button>
        <button
          type="button"
          onClick={() => setShowCode((s) => !s)}
          className={`inline-flex h-7 items-center gap-1 rounded-md px-2 text-[11px] font-medium transition hover:bg-muted hover:text-fg ${
            showCode ? 'bg-brand-soft/80 text-brand-text dark:bg-brand/20' : ''
          }`}
        >
          <Code2 size={12} />
          <span>{showCode ? '收起代码' : '查看代码'}</span>
        </button>
      </div>
      {showCode && (
        <pre className="overflow-x-auto border-t border-line bg-subtle p-4 font-mono text-xs leading-relaxed text-fg-secondary tk-scrollbar">
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
}

/* ---------- Shared Demo Data ---------- */
type ProjectRow = {
  id: number;
  name: string;
  owner: string;
  status: '进行中' | '待开始' | '已完成' | '已暂停';
  priority: '高' | '中' | '低';
  progress: number;
  updated: string;
};

const PROJECT_ROWS: ProjectRow[] = [
  { id: 1, name: 'Q4 产品矩阵发布计划', owner: '产品团队', status: '进行中', priority: '高', progress: 76, updated: '刚刚' },
  { id: 2, name: '绘界 AI 架构图引擎升级', owner: '图形内核组', status: '进行中', priority: '高', progress: 62, updated: '10 分钟前' },
  { id: 3, name: '序格节假日排期与甘特图', owner: '协同研发部', status: '已完成', priority: '中', progress: 100, updated: '昨天' },
  { id: 4, name: '墨格知识库离线索引', owner: '文档团队', status: '待开始', priority: '中', progress: 18, updated: '周一' },
  { id: 5, name: '统一账号积分计费网关', owner: '基础架构组', status: '已完成', priority: '高', progress: 100, updated: '3 天前' },
  { id: 6, name: '品牌视觉与官网资产归档', owner: '设计中心', status: '已暂停', priority: '低', progress: 34, updated: '上周' },
];

const HOLIDAY_META = (iso: string): CalendarDateMeta | undefined => {
  if (iso.endsWith('-12-12')) return { badge: '今', tone: 'brand', tooltip: '当前发布日' };
  if (iso.endsWith('-12-25')) return { badge: '休', tone: 'danger', tooltip: '节假日' };
  if (iso.endsWith('-12-26')) return { badge: '班', tone: 'warning', tooltip: '调休工作日' };
  if (iso.endsWith('-12-18')) return { badge: '审', tone: 'success', tooltip: '版本评审' };
  return undefined;
};

const DEMO_IMG_1 =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4f46e5"/><stop offset="55%" stop-color="#7c3aed"/><stop offset="100%" stop-color="#0ea5e9"/></linearGradient></defs><rect width="640" height="480" fill="url(#g1)"/><circle cx="510" cy="110" r="120" fill="#ffffff" fill-opacity="0.14"/><rect x="52" y="64" width="320" height="190" rx="24" fill="#ffffff" fill-opacity="0.16" stroke="#ffffff" stroke-opacity="0.35"/><rect x="82" y="102" width="150" height="18" rx="9" fill="#ffffff" fill-opacity="0.88"/><rect x="82" y="138" width="220" height="12" rx="6" fill="#ffffff" fill-opacity="0.55"/><rect x="82" y="190" width="108" height="34" rx="10" fill="#ffffff"/></svg>`,
  );

const DEMO_IMG_2 =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480"><defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="55%" stop-color="#1e1b4b"/><stop offset="100%" stop-color="#312e81"/></linearGradient></defs><rect width="640" height="480" fill="url(#g2)"/><circle cx="160" cy="360" r="160" fill="#6366f1" fill-opacity="0.28"/><circle cx="520" cy="120" r="140" fill="#06b6d4" fill-opacity="0.22"/><rect x="96" y="106" width="448" height="268" rx="26" fill="#ffffff" fill-opacity="0.08" stroke="#a5b4fc" stroke-opacity="0.35"/><rect x="136" y="156" width="180" height="20" rx="10" fill="#e0e7ff"/><rect x="136" y="196" width="280" height="12" rx="6" fill="#94a3b8" fill-opacity="0.7"/><rect x="136" y="280" width="120" height="38" rx="12" fill="#818cf8"/></svg>`,
  );

/* ---------- Individual Component Detail Views ---------- */
export function ComponentDetailDemos({ id }: { id: string }) {
  const toast = useToast();

  // Stateful hooks for interactive demos
  const [tags, setTags] = useState(['绘界 DiagramForge', '墨格 InkGrid', '序格 PhaseGrid', '光格 LumaGrid']);
  const [selectA, setSelectA] = useState<string | null>('project');
  const [selectB, setSelectB] = useState<string | null>(null);
  const [dateVal, setDateVal] = useState<string | null>('2026-12-12');
  const [rangeVal, setRangeVal] = useState<[string | null, string | null]>(['2026-12-12', '2026-12-25']);
  const [timeVal, setTimeVal] = useState<string | null>('09:30');
  const [page, setPage] = useState(3);
  const [tableRows, setTableRows] = useState<ProjectRow[]>(PROJECT_ROWS);
  const [tableLoading, setTableLoading] = useState(false);
  const [tablePage, setTablePage] = useState(1);
  const [tablePageSize, setTablePageSize] = useState(4);
  const [stepIdx, setStepIdx] = useState(1);
  const [sw1, setSw1] = useState(true);
  const [sw2, setSw2] = useState(false);
  const [ck1, setCk1] = useState(true);
  const [sliderV, setSliderV] = useState(72);
  const [sliderRange, setSliderRange] = useState<[number, number]>([25, 78]);
  const [multiSelect, setMultiSelect] = useState<string[]>(['diagram', 'phase']);
  const [checkTags, setCheckTags] = useState<string[]>(['AI 原生', '双主题']);
  const [colorHex, setColorHex] = useState('#4F46E5');
  const [tagList, setTagList] = useState(['Tokeny UI', 'Tailwind', 'Precision']);
  const [rateVal, setRateVal] = useState(4.5);
  const [otpCode, setOtpCode] = useState('482');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewIdx, setPreviewIdx] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogTpl, setDialogTpl] = useState<string | null>('launch');
  const [dialogDate, setDialogDate] = useState<string | null>('2026-12-18');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [wsNav, setWsNav] = useState('projects');
  const [edAiOpen, setEdAiOpen] = useState(true);

  const [aiMsgs, setAiMsgs] = useState<AiMessage[]>([
    { id: '1', role: 'user', timestamp: '10:42', content: '帮我检查当前发布计划还有哪些遗漏。' },
    {
      id: '2',
      role: 'assistant',
      timestamp: '10:42',
      content: '扫描完成：发现 2 项待补齐——里程碑评审日缺少责任人，移动端宣传图尚未归档。',
      steps: [
        { id: 's1', label: '读取当前工作区项目表', status: 'done', detail: '6 条记录' },
        { id: 's2', label: '校验排期与必填字段', status: 'done', detail: '发现 2 项提醒' },
      ],
      references: [
        { id: 'r1', label: 'Q4 产品矩阵发布计划', onClick: () => toast.push({ title: '已定位到「Q4 产品矩阵发布计划」' }) },
      ],
      confirmation: {
        title: '一键补齐默认责任人',
        description: '将为缺失项分配默认评审组并推送站内提醒。',
        confirmLabel: '确认应用',
      },
    },
  ]);

  const [imgPrompt, setImgPrompt] = useState('一张简洁的 SaaS 产品发布海报，蓝紫色玻璃卡片，顶部留出标题区域');
  const [imgBusy, setImgBusy] = useState(false);
  const [imgProgress, setImgProgress] = useState(0);
  const [imgResults, setImgResults] = useState<AiImageResult[]>([
    { id: 'r1', src: DEMO_IMG_1, aspectRatio: '4:3', prompt: '蓝紫渐变发布主视觉', selected: true },
    { id: 'r2', src: DEMO_IMG_2, aspectRatio: '4:3', prompt: '深色科技玻璃卡片', selected: false },
  ]);

  const tableColumns: TableColumn<ProjectRow>[] = useMemo(
    () => [
      {
        key: 'name',
        header: '项目名称',
        sortable: true,
        editable: true,
        minWidth: 190,
        ellipsis: true,
        render: (r) => <span className="font-semibold text-fg">{r.name}</span>,
      },
      {
        key: 'owner',
        header: '负责团队',
        sortable: true,
        editable: true,
        minWidth: 104,
        cellClassName: 'whitespace-nowrap',
      },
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
          tone: (r.status === '已完成' ? 'success' : r.status === '已暂停' ? 'danger' : r.status === '待开始' ? 'neutral' : 'brand') as Tone,
          label: r.status,
          dot: true,
        }),
      },
      {
        key: 'priority',
        header: '优先级',
        align: 'center',
        filters: [
          { label: '高优', value: '高' },
          { label: '中优', value: '中' },
          { label: '低优', value: '低' },
        ],
        marker: (r) => ({
          tone: (r.priority === '高' ? 'danger' : r.priority === '中' ? 'warning' : 'neutral') as Tone,
          variant: 'outline',
          dot: false,
          label: `${r.priority}优`,
        }),
      },
      {
        key: 'progress',
        header: '完成度',
        sortable: true,
        render: (r) => (
          <div className="flex min-w-[116px] items-center gap-2">
            <span className="w-8 font-mono text-xs tabular-nums text-fg-muted">{r.progress}%</span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-brand" style={{ width: `${r.progress}%` }} />
            </div>
          </div>
        ),
      },
      { key: 'updated', header: '最近更新', align: 'right', cellClassName: 'text-fg-muted' },
    ],
    [],
  );

  switch (id) {
    case 'button':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="按钮层级与变体"
            description="提供 primary、secondary、soft、ghost、danger、link 六种视觉层级。"
            code={`<Button variant="primary" leadingIcon={<Plus size={14} />}>主按钮</Button>
<Button variant="secondary">次按钮</Button>
<Button variant="soft">柔和强调</Button>
<Button variant="ghost">幽灵按钮</Button>
<Button variant="danger">危险操作</Button>
<Button variant="link">文字链接</Button>`}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <Button variant="primary" leadingIcon={<Plus size={14} />}>主按钮</Button>
              <Button variant="secondary">次按钮</Button>
              <Button variant="outline">线框按钮</Button>
              <Button variant="soft" leadingIcon={<Sparkles size={14} />}>柔和强调</Button>
              <Button variant="ghost">幽灵按钮</Button>
              <Button variant="danger" leadingIcon={<Trash2 size={14} />}>危险操作</Button>
              <Button variant="link">文字链接</Button>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-4">
              <ButtonGroup>
                <Button size="sm" variant="secondary">左对齐</Button>
                <Button size="sm" variant="secondary">居中</Button>
                <Button size="sm" variant="secondary">右对齐</Button>
              </ButtonGroup>
              <Button variant="primary" shape="pill" size="sm">胶囊按钮</Button>
              <Button variant="primary" loading loadingText="保存中..." size="sm">保存</Button>
            </div>
          </DemoBox>

          <DemoBox
            title="三档尺寸与图标按钮"
            description="严格对应 32px (sm) / 36px (md) / 42px (lg)，支持加载态。"
            code={`<Button variant="primary" size="sm">SM 32px</Button>
<Button variant="primary" size="md">MD 36px</Button>
<Button variant="primary" size="lg">LG 42px</Button>
<Button variant="primary" loading>处理中</Button>
<IconButton label="设置" variant="secondary"><Settings2 size={15} /></IconButton>`}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <Button variant="primary" size="sm">SM 32px</Button>
              <Button variant="primary" size="md">MD 36px</Button>
              <Button variant="primary" size="lg">LG 42px</Button>
              <Button variant="primary" loading>处理中</Button>
              <IconButton label="设置" variant="secondary" size="sm"><Settings2 size={14} /></IconButton>
              <IconButton label="分享" variant="secondary" size="md"><Share2 size={15} /></IconButton>
              <IconButton label="下载" variant="secondary" size="lg"><Download size={16} /></IconButton>
            </div>
          </DemoBox>
        </div>
      );

    case 'badge':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="语义色调与三种风格"
            description="清晰易读的高度阶梯（24 / 28 / 32px），支持 soft / solid / outline。"
            code={`<Badge tone="brand" dot>进行中</Badge>
<Badge tone="success" variant="solid">已完成</Badge>
<Badge tone="warning" variant="outline">待审核</Badge>`}
          >
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <Badge tone="brand" dot>进行中</Badge>
                <Badge tone="success" dot>已完成</Badge>
                <Badge tone="warning" dot>待审核</Badge>
                <Badge tone="danger" dot>已阻塞</Badge>
                <Badge tone="info" dot>同步中</Badge>
                <Badge tone="neutral" dot>草稿</Badge>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="brand" variant="solid" size="sm">SM 24px</Badge>
                <Badge tone="brand" variant="solid" size="md">MD 28px</Badge>
                <Badge tone="brand" variant="solid" size="lg">LG 32px</Badge>
                <Badge tone="success" variant="outline">Outline</Badge>
              </div>
            </div>
          </DemoBox>

          <DemoBox
            title="可关闭业务标签 (Tag)"
            description="用于筛选条件、多选结果与产品线标签。"
            code={`<Tag tone="brand" closable onClose={() => remove(item)}>绘界 DiagramForge</Tag>`}
          >
            <div className="flex flex-wrap items-center gap-2">
              {tags.map((t) => (
                <Tag key={t} tone="brand" closable onClose={() => setTags((p) => p.filter((x) => x !== t))}>
                  {t}
                </Tag>
              ))}
              {tags.length < 4 && (
                <Button size="sm" variant="ghost" onClick={() => setTags(['绘界 DiagramForge', '墨格 InkGrid', '序格 PhaseGrid', '光格 LumaGrid'])}>
                  重置
                </Button>
              )}
            </div>
          </DemoBox>
        </div>
      );

    case 'avatar':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="尺寸与在线状态"
            code={`<Avatar name="林一" size="sm" status="online" />
<Avatar name="陈明" size="md" status="busy" />
<Avatar name="周宁" size="lg" status="offline" />`}
          >
            <div className="flex items-center gap-4">
              <Avatar name="林一" size="sm" status="online" />
              <Avatar name="陈明" size="md" status="busy" />
              <Avatar name="周宁" size="lg" status="offline" />
            </div>
          </DemoBox>
          <DemoBox
            title="协作成员堆叠组"
            code={`<AvatarGroup max={4} people={[{ name: '林一' }, { name: '陈明' }, { name: '周宁' }, { name: '许诺' }, { name: '沈清' }]} />`}
          >
            <AvatarGroup people={[{ name: '林一' }, { name: '陈明' }, { name: '周宁' }, { name: '许诺' }, { name: '沈清' }]} />
          </DemoBox>
        </div>
      );

    case 'tabs':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="线条指示动画 (line · 自动跟随顶栏尺寸)"
            description="支持原始数字徽标（零重影）或自定义 Badge；切换顶栏 SM/MD/LG 尺寸可实时缩放。"
            code={`<Tabs variant="line" items={[{ value: 'overview', label: '概览', badge: 12, content: '...' }]} />`}
          >
            <Tabs
              variant="line"
              items={[
                { value: 'overview', label: '概览', badge: 12, content: '当前项目共有 12 项待处理任务，4 项本周到期。' },
                { value: 'activity', label: '动态', badge: <Badge size="sm" tone="success" dot>实时</Badge>, content: '产品团队 10 分钟前更新了架构图 v2.4。' },
                { value: 'members', label: '成员', content: '当前空间共有 8 位协作成员在线。' },
              ]}
            />
          </DemoBox>
          <DemoBox
            title="胶囊滑块动画 (pills · 与按钮等高 32/36/42px)"
            description="随顶栏全局 SM/MD/LG 实时缩放，与同排按钮和输入框精确齐平。"
            code={`<Tabs variant="pills" items={[{ value: 'day', label: '日视图', content: '...' }]} />`}
          >
            <Tabs
              variant="pills"
              items={[
                { value: 'day', label: '日视图', content: '适合精细化排期与会议日程。' },
                { value: 'week', label: '周视图', content: '平衡团队每周任务吞吐。' },
                { value: 'month', label: '月视图', content: '纵览季度里程碑与节假日。' },
              ]}
            />
          </DemoBox>
        </div>
      );

    case 'segmented':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="全局尺寸联动（跟随顶栏 SM / MD / LG）"
            description="不显式传 size 时自动读取 ThemeProvider 全局尺寸，高度精确对齐 32 / 36 / 42px。"
            code={`<Segmented options={[{ value: 'grid', label: '网格' }, { value: 'list', label: '列表' }, { value: 'board', label: '看板' }]} />`}
          >
            <div className="flex flex-wrap items-center gap-3">
              <Segmented options={[{ value: 'grid', label: '网格视图' }, { value: 'list', label: '列表视图' }, { value: 'board', label: '看板视图' }]} />
              <Button variant="primary">同排等高按钮</Button>
            </div>
          </DemoBox>
          <DemoBox
            title="显式三档尺寸对照"
            code={`<Segmented size="sm" options={[...]} />\n<Segmented size="md" options={[...]} />\n<Segmented size="lg" block options={[...]} />`}
          >
            <div className="flex flex-col items-start gap-3.5">
              <Segmented size="sm" options={[{ value: 'a', label: '紧凑 SM (32px)' }, { value: 'b', label: '标准' }, { value: 'c', label: '舒适' }]} />
              <Segmented size="md" options={[{ value: 'grid', label: '默认 MD (36px)' }, { value: 'list', label: '列表' }, { value: 'board', label: '看板' }]} />
              <Segmented size="lg" block options={[{ value: 'day', label: '大号 LG (42px)' }, { value: 'week', label: '周' }, { value: 'month', label: '月' }]} />
            </div>
          </DemoBox>
        </div>
      );

    case 'pagination':
      return (
        <div className="grid grid-cols-1 gap-5">
          <DemoBox
            fullWidth
            title="四种分页形态与等高对齐"
            description="按钮、页码、跳转输入框与每页条数下拉在同尺寸下完全等高。"
            code={`<Pagination page={page} pageCount={18} total={180} pageSize={10} pageSizeOptions={[10, 20, 50]} showTotal showQuickJumper onPageChange={setPage} />
<Pagination variant="pills" size="md" page={page} pageCount={18} showQuickJumper onPageChange={setPage} />
<Pagination variant="simple" page={page} pageCount={18} onPageChange={setPage} />
<Pagination variant="compact" page={page} pageCount={18} onPageChange={setPage} />`}
          >
            <div className="space-y-5 divide-y divide-line">
              <div className="space-y-2">
                <div className="text-xs font-semibold text-fg-muted">完整页码 + 跳页 + 每页条数 (pages · sm)</div>
                <Pagination page={page} pageCount={18} total={180} pageSize={10} pageSizeOptions={[10, 20, 50]} showTotal showQuickJumper onPageChange={setPage} />
              </div>
              <div className="space-y-2 pt-4">
                <div className="text-xs font-semibold text-fg-muted">胶囊页码 (pills · md)</div>
                <Pagination variant="pills" size="md" page={page} pageCount={18} showQuickJumper onPageChange={setPage} />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-fg-muted">简洁态 (simple)</div>
                  <Pagination variant="simple" page={page} pageCount={18} onPageChange={setPage} />
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-fg-muted">紧凑态 (compact)</div>
                  <Pagination variant="compact" page={page} pageCount={18} onPageChange={setPage} />
                </div>
              </div>
            </div>
          </DemoBox>
        </div>
      );

    case 'steps':
      return (
        <div className="grid grid-cols-1 gap-5">
          <DemoBox
            fullWidth
            title="流程步骤条（圆心对齐）"
            description="序号圆圈与标题严格居中对齐，横线精确连接圆心。"
            code={`<Steps current={stepIdx} items={[{ title: '方案设计' }, { title: '工程实现' }, { title: '真机验收' }, { title: '正式发布' }]} />`}
          >
            <div className="space-y-6">
              <Steps
                current={stepIdx}
                onStepClick={setStepIdx}
                items={[
                  { title: '方案设计', description: '锁定统一组件与令牌' },
                  { title: '工程实现', description: '基础、数据与 AI 面板' },
                  { title: '真机验收', description: '双主题与交互校验' },
                  { title: '正式发布', description: '全矩阵产品升级' },
                ]}
              />
              <div className="flex items-center gap-2">
                <Button size="sm" disabled={stepIdx <= 0} onClick={() => setStepIdx((i) => Math.max(0, i - 1))}>上一步</Button>
                <Button size="sm" variant="primary" disabled={stepIdx >= 3} onClick={() => setStepIdx((i) => Math.min(3, i + 1))}>下一步</Button>
              </div>
            </div>
          </DemoBox>
        </div>
      );

    case 'breadcrumb':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="带图标的面包屑路径"
            code={`<Breadcrumb items={[{ label: '首页', icon: <Home size={13} /> }, { label: '绘界 DiagramForge' }, { label: 'Q4 发布计划' }]} />`}
          >
            <Breadcrumb
              items={[
                { label: '首页', icon: <Home size={13} />, onClick: () => toast.push({ title: '返回首页' }) },
                { label: '绘界 DiagramForge', onClick: () => toast.push({ title: '进入绘界' }) },
                { label: 'Q4 产品矩阵发布计划' },
              ]}
            />
          </DemoBox>
        </div>
      );

    case 'dropdown':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="上下文操作菜单 (Portal)"
            description="带图标、描述、快捷键与危险操作项，自动防视口溢出。"
            code={`<DropdownMenu trigger={<Button>更多操作</Button>} items={[{ id: 'copy', label: '复制链接', shortcut: '⌘C' }]} />`}
          >
            <div className="flex items-center gap-3">
              <DropdownMenu
                align="start"
                trigger={<Button variant="secondary" trailingIcon={<ChevronDown size={14} />}>文件操作</Button>}
                items={[
                  { id: '1', label: '导出高清 PNG', description: '2x Retina 无损导出', icon: <Download size={14} />, shortcut: '⌘E', onSelect: () => toast.push({ title: '开始导出 PNG' }) },
                  { id: '2', label: '复制分享链接', icon: <Copy size={14} />, shortcut: '⌘C', onSelect: () => toast.push({ title: '链接已复制' }) },
                  { id: '3', label: '移至回收站', icon: <Trash2 size={14} />, danger: true, onSelect: () => toast.push({ tone: 'danger', title: '已移至回收站' }) },
                ]}
              />
            </div>
          </DemoBox>
        </div>
      );

    case 'input':
      return (
        <div className="grid grid-cols-1 gap-5">
          <DemoBox
            fullWidth
            title="三档尺寸、图标绝对居中与零推挤底部提示"
            description="观察三列顶部坐标完全齐平，中间带底部提示文字不会把输入框向上推挤。"
            code={`<div className="grid grid-cols-1 items-start gap-4 md:grid-cols-3">
  <Input size="sm" label="小尺寸 SM" placeholder="紧凑输入" leadingIcon={<FileText size={14} />} clearable />
  <Input size="md" label="标准尺寸 MD" placeholder="例如：2027 春季发布" leadingIcon={<FileText size={15} />} hint="提示文字只向下延展，绝不挤压输入框。" clearable />
  <Input size="lg" label="大尺寸 LG" placeholder="突出输入" leadingIcon={<Search size={16} />} clearable />
</div>`}
          >
            <div className="space-y-5">
              <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-3">
                <Input size="sm" label="小尺寸 SM" placeholder="紧凑输入" leadingIcon={<FileText size={14} />} clearable />
                <Input size="md" label="标准尺寸 MD（带提示）" placeholder="例如：2027 春季发布" leadingIcon={<FileText size={15} />} hint="提示文字只向下延展，与左右输入框顶对齐。" clearable />
                <Input size="lg" label="大尺寸 LG" placeholder="突出输入" leadingIcon={<Search size={16} />} clearable />
              </div>
              <div className="grid grid-cols-1 items-start gap-4 border-t border-line pt-4 md:grid-cols-3">
                <Input label="密码一键显隐" type="password" defaultValue="tokeny-2026" passwordToggle />
                <Input label="前后固定组合框" addonBefore="https://" addonAfter=".tokeny.ai" defaultValue="studio" />
                <Input label="字数统计" maxLength={24} showCount defaultValue="Tokeny Studio" />
              </div>
              <div className="grid grid-cols-1 items-start gap-4 border-t border-line pt-4 md:grid-cols-2">
                <Input label="校验错误态" defaultValue="invalid@" error="请输入正确的邮箱或团队标识" leadingIcon={<AlertCircle size={15} />} />
                <Textarea label="自动撑高 + 计数 (Textarea)" autoSize={{ minRows: 2, maxRows: 5 }} showCount maxLength={160} clearable placeholder="输入项目目标与交付说明..." hint="输入多行自动平滑撑高。" />
              </div>
            </div>
          </DemoBox>
        </div>
      );

    case 'number':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="步进与单位后缀"
            code={`<NumberInput label="画布列数" defaultValue={12} min={1} max={24} suffix="列" />
<NumberInput label="间距" defaultValue={8} step={4} suffix="px" />`}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <NumberInput label="画布列数" defaultValue={12} min={1} max={24} suffix="列" />
              <NumberInput label="网格间距" defaultValue={8} min={0} max={64} step={4} suffix="px" />
            </div>
          </DemoBox>
        </div>
      );

    case 'select':
      return (
        <div className="grid grid-cols-1 gap-5">
          <DemoBox
            fullWidth
            title="可搜索、可清除、分组与错误态"
            description="下拉面板挂载于 Portal，箭头与清除按钮严格垂直居中对齐。"
            code={`<Select label="项目类型" searchable clearable options={[...]} />
<Select label="分组选择" groups={[...]} />`}
          >
            <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-3">
              <Select
                label="项目类型（可搜可清）"
                value={selectA}
                onValueChange={setSelectA}
                searchable
                clearable
                options={[
                  { value: 'project', label: '标准项目', description: '含里程碑、任务与文档' },
                  { value: 'diagram', label: '架构图工程', description: '绘界多画布协同' },
                  { value: 'knowledge', label: '知识库空间', description: '墨格结构化文档库' },
                  { value: 'creative', label: '视觉创作集', description: '光格 AI 生图资产' },
                ]}
              />
              <Select
                label="分组选择"
                value={selectB}
                onValueChange={setSelectB}
                placeholder="选择产品线"
                clearable
                groups={[
                  { label: '核心创作', options: [{ value: 'df', label: '绘界 DiagramForge' }, { value: 'ig', label: '墨格 InkGrid' }] },
                  { label: '协同与视觉', options: [{ value: 'pg', label: '序格 PhaseGrid' }, { value: 'lg', label: '光格 LumaGrid' }] },
                ]}
              />
              <Select
                label="多选 + 新建选项 (multiple + creatable)"
                multiple
                searchable
                creatable
                clearable
                values={multiSelect}
                onValuesChange={(vals) => setMultiSelect(vals)}
                options={[
                  { value: 'diagram', label: '绘界 DiagramForge' },
                  { value: 'ink', label: '墨格 InkGrid' },
                  { value: 'phase', label: '序格 PhaseGrid' },
                  { value: 'luma', label: '光格 LumaGrid' },
                ]}
              />
              <Select
                label="错误状态"
                placeholder="请选择"
                error="请选择一个归属产品线"
                options={[{ value: 'a', label: '产品线 A' }, { value: 'b', label: '产品线 B' }]}
              />
            </div>
          </DemoBox>
        </div>
      );

    case 'calendar':
      return (
        <div className="grid grid-cols-1 gap-5">
          <DemoBox
            fullWidth
            title="日期与范围选择器（支持直接输入 + 年月快速面板 + 节假日角标）"
            description="点击头部「2026年」进入 12 年份面板，点击「12月」进入 12 月份面板；输入框可直接键入 2027-03-15 回车确认。"
            code={`<DatePicker label="单日选择" value={dateVal} onChange={setDateVal} dateMeta={HOLIDAY_META} />
<DateRangePicker label="项目周期" value={rangeVal} onChange={setRangeVal} dateMeta={HOLIDAY_META} />`}
          >
            <div className="space-y-6">
              <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
                <DatePicker label="单日选择（支持键盘输入）" value={dateVal} onChange={setDateVal} dateMeta={HOLIDAY_META} hint="输入 2027-03-15 按回车立即跳转并格式化" />
                <DateRangePicker label="项目周期（快捷区间 + 悬停预览）" value={rangeVal} onChange={setRangeVal} dateMeta={HOLIDAY_META} hint="内置今天 / 近 7 天 / 近 30 天 / 本月预设" />
              </div>
              <div className="flex flex-wrap items-start gap-6 border-t border-line pt-5">
                <div className="rounded-2xl border border-line bg-subtle/50 p-3.5">
                  <Calendar value={dateVal} onSelect={(iso) => { setDateVal(iso); toast.push({ title: `选中日期 ${iso}` }); }} dateMeta={HOLIDAY_META} />
                </div>
                <div className="space-y-2 text-xs text-fg-muted">
                  <div className="text-sm font-bold text-fg">当前选中状态</div>
                  <p>单日值：<strong className="font-mono text-fg">{dateVal ?? '空'}</strong></p>
                  <p>范围值：<strong className="font-mono text-fg">{rangeVal[0] ?? '—'} → {rangeVal[1] ?? '—'}</strong></p>
                  <p>已注入节假日角标：<Badge size="sm" tone="danger">12/25 休</Badge> <Badge size="sm" tone="warning">12/26 班</Badge> <Badge size="sm" tone="success">12/18 审</Badge></p>
                </div>
              </div>
            </div>
          </DemoBox>
        </div>
      );

    case 'timepicker':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="直接键入或滚轮点选时间"
            code={`<TimePicker label="每日站会时间" value={timeVal} onChange={setTimeVal} minuteStep={5} />`}
          >
            <div className="max-w-xs">
              <TimePicker label="每日站会时间" value={timeVal} onChange={setTimeVal} hint="支持直接输入 HH:mm 或展开面板点击「此刻」" />
            </div>
          </DemoBox>
        </div>
      );

    case 'controls':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="Switch 三档尺寸与弹簧动画"
            code={`<Switch size="sm" checked={sw1} onChange={setSw1} label="自动保存" />
<Switch size="md" checked={sw2} onChange={setSw2} label="实时协同光标" />`}
          >
            <div className="flex flex-col items-start gap-3.5">
              <Switch size="sm" checked={sw1} onChange={setSw1} checkedChildren="开" uncheckedChildren="关" label="自动保存草稿 (SM · 内置文案)" />
              <Switch size="md" checked={sw2} onChange={setSw2} label="实时协同光标 (MD)" description="团队成员可看到你的选区" />
              <Switch size="lg" defaultChecked loading label="同步云端权限 (LG · 加载态)" />
            </div>
          </DemoBox>
          <DemoBox
            title="CheckboxGroup（联动全选）与卡片式 RadioGroup"
            code={`<CheckboxGroup showSelectAll options={[...]} />
<RadioGroup variant="cards" defaultValue="team" options={[...]} />`}
          >
            <div className="space-y-4">
              <CheckboxGroup
                showSelectAll
                orientation="horizontal"
                defaultValue={['read', 'edit']}
                options={[
                  { value: 'read', label: '只读预览' },
                  { value: 'edit', label: '协同编辑' },
                  { value: 'export', label: '导出原稿' },
                ]}
              />
              <RadioGroup
                variant="cards"
                defaultValue="team"
                options={[
                  { value: 'team', label: '团队可见', description: '同工作空间成员可协同编辑' },
                  { value: 'private', label: '仅自己可见', description: '私有草稿，不对外公开' },
                ]}
              />
            </div>
          </DemoBox>
        </div>
      );

    case 'slider':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="连续数值 + 刻度标签"
            code={`<Slider label="画布缩放" value={sliderV} min={20} max={200} step={4} unit="%" marks={[...]} onChange={setSliderV} />`}
          >
            <div className="space-y-6">
              <Slider
                label="画布缩放比例"
                value={sliderV}
                min={20}
                max={200}
                step={4}
                unit="%"
                marks={[
                  { value: 20, label: '20%' },
                  { value: 100, label: '100%' },
                  { value: 200, label: '200%' },
                ]}
                onChange={setSliderV}
              />
              <Slider label="背景模糊强度" defaultValue={16} min={0} max={40} unit="px" />
            </div>
          </DemoBox>
          <DemoBox
            title="双滑块区间选择 (range)"
            description="用于筛选价格、进度区间或时间窗口。"
            code={`<Slider range label="目标完成率区间" rangeValue={range} onRangeChange={setRange} unit="%" />`}
          >
            <Slider
              range
              label="项目完成率区间"
              rangeValue={sliderRange}
              onRangeChange={setSliderRange}
              min={0}
              max={100}
              step={1}
              unit="%"
            />
          </DemoBox>
        </div>
      );

    case 'upload':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="图片卡片画廊上传"
            description="选择图片后即时预览，移除或卸载自动 revokeObjectURL。"
            code={`<Upload multiple listType="picture" accept="image/*" />`}
          >
            <Upload multiple listType="picture" accept="image/*" hint="支持多图拖拽与即时缩略图预览" />
          </DemoBox>
          <DemoBox
            title="普通文件列表上传"
            code={`<Upload multiple listType="text" />`}
          >
            <Upload multiple listType="text" hint="支持任意文档格式，展示文件体积" />
          </DemoBox>
        </div>
      );

    case 'datatable':
      return (
        <div className="grid grid-cols-1 gap-5">
          <DemoBox
            fullWidth
            title="企业级数据表格（列宽拖拽 + 多选筛选胶囊 + 行内编辑 + 列排序 + 真 CSV 导出 + 全屏）"
            description="试试：① 拖拽表头右侧竖线调整列宽（双击恢复）；② 点「状态/优先级」漏斗图标多选筛选；③ 双击或点铅笔原地编辑项目名/负责团队；④ 点「列设置」调整列顺序或显隐；⑤ 一键导出真实 CSV 或切换全屏。"
            code={`<DataTable
  columns={columns}
  data={rows}
  showIndex
  resizable
  rowSelection
  densitySwitch
  columnSettings
  exportable={{ filename: 'tokeny-projects.csv' }}
  fullscreenable
  onRefresh={refresh}
  onCellEdit={(row, colKey, val) => updateCell(row.id, colKey, val)}
  striped
  stickyHeader
  stickyActions
  expandable={{ expandedRowRender: (row) => '...' }}
  summary={(rows) => '...'}
  actions={(row) => <Button variant="link" size="sm">查看</Button>}
  pagination={{ page, pageSize, total, showTotal: true, showQuickJumper: true, pageSizeOptions: [4, 6, 10] }}
/>`}
          >
            <DataTable
              columns={tableColumns}
              data={tableRows}
              loading={tableLoading}
              showIndex
              resizable
              rowSelection
              densitySwitch
              columnSettings
              exportable={{ filename: 'tokeny-projects.csv' }}
              fullscreenable
              onRefresh={() => {
                setTableLoading(true);
                window.setTimeout(() => {
                  setTableLoading(false);
                  toast.push({ tone: 'success', title: '表格数据已刷新' });
                }, 480);
              }}
              onCellEdit={(row, colKey, nextVal) => {
                setTableRows((prev) =>
                  prev.map((item) => (item.id === row.id ? { ...item, [colKey]: nextVal } : item)),
                );
                toast.push({ tone: 'success', title: `已更新「${colKey === 'name' ? '项目名称' : '负责团队'}」为 ${nextVal}` });
              }}
              striped
              stickyHeader
              stickyActions
              expandable={{
                expandedRowRender: (row) => (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span>
                      项目 <strong className="text-fg">{row.name}</strong> 由 <strong className="text-fg">{row.owner}</strong> 负责，当前进度 <strong className="font-mono text-brand">{row.progress}%</strong>。
                    </span>
                    <CopyableText text={`project_${row.id}`} />
                  </div>
                ),
              }}
              summary={(rows) => {
                const avg = Math.round(rows.reduce((sum, r) => sum + r.progress, 0) / Math.max(1, rows.length));
                return (
                  <div className="flex items-center justify-between">
                    <span>当前页汇总（共 {rows.length} 个项目）</span>
                    <span className="font-mono text-brand">平均完成度 {avg}%</span>
                  </div>
                );
              }}
              batchActions={(rows, clear) => (
                <Button size="sm" variant="ghost" onClick={() => { toast.push({ tone: 'success', title: `已批量导出 ${rows.length} 项` }); clear(); }}>
                  批量处理
                </Button>
              )}
              actions={(row) => (
                <>
                  <Button variant="link" size="sm" onClick={() => toast.push({ title: `查看：${row.name}` })}>查看</Button>
                  <DropdownMenu
                    trigger={<IconButton label={`更多 ${row.name}`} size="sm"><MoreHorizontal size={15} /></IconButton>}
                    items={[
                      { id: 'c', label: '复制链接', icon: <Copy size={14} />, shortcut: '⌘C', onSelect: () => toast.push({ title: '已复制' }) },
                      { id: 'd', label: '归档删除', icon: <Trash2 size={14} />, danger: true, onSelect: () => { setTableRows((p) => p.filter((x) => x.id !== row.id)); toast.push({ tone: 'danger', title: `已归档 ${row.name}` }); } },
                    ]}
                  />
                </>
              )}
              pagination={{
                page: tablePage,
                pageSize: tablePageSize,
                total: tableRows.length,
                showTotal: true,
                showQuickJumper: true,
                pageSizeOptions: [4, 6, 10],
                onChange: (p, s) => { setTablePage(p); setTablePageSize(s); },
              }}
            />
          </DemoBox>
        </div>
      );

    case 'tree':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="带复选框与缩进引导线的目录树"
            code={`<Tree checkable defaultExpandedKeys={['root', 'assets']} data={[...]} />`}
          >
            <Tree
              checkable
              searchable
              defaultExpandedKeys={['root', 'assets']}
              data={[
                {
                  key: 'root',
                  title: 'Q4 产品矩阵发布计划',
                  children: [
                    { key: 'design', title: '架构图与设计稿' },
                    {
                      key: 'assets',
                      title: '文案与视觉素材',
                      children: [
                        { key: 'poster', title: '主视觉海报.png' },
                        { key: 'copy', title: '发布说明.md' },
                      ],
                    },
                  ],
                },
              ]}
            />
          </DemoBox>
        </div>
      );

    case 'collapse':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="平滑高度过渡折叠面板"
            code={`<Collapse defaultActiveKeys={['c1']} items={[{ key: 'c1', title: '...', content: '...' }]} />`}
          >
            <Collapse
              defaultActiveKeys={['c1']}
              items={[
                { key: 'c1', title: '为什么采用 Tailwind CSS + 语义令牌？', content: '语义 Token 驱动暗亮双色，彻底解决样式优先级打架与硬编码色值问题。' },
                { key: 'c2', title: '弹窗内的下拉与日历如何防止裁切？', content: '所有弹出浮层统一通过 createPortal 挂载至 body，并动态计算视口上下空间自动翻转。' },
              ]}
            />
          </DemoBox>
        </div>
      );

    case 'card':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="KPI 统计卡片 + SVG 火花趋势图 (Statistic)"
            description="内置微型 SVG 趋势折线与面积填充，一眼捕捉核心指标变化。"
            code={`<Statistic label="本周完成" value="24" suffix="项" sparkline={[12, 16, 15, 19, 21, 24]} delta="较上周 +18%" />`}
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Statistic
                label="本周完成"
                value="24"
                suffix="项"
                sparkline={[12, 16, 15, 19, 21, 24]}
                delta="较上周 +18%"
                icon={<Sparkles size={14} />}
              />
              <Statistic
                label="自动化节省"
                value="12.4"
                suffix="h"
                sparkline={[6, 7.5, 8.2, 9.8, 11, 12.4]}
                delta="持续增长"
                icon={<Database size={14} />}
              />
            </div>
          </DemoBox>
          <DemoBox
            title="标准卡片容器 (Card)"
            code={`<Card interactive><CardHeader>...</CardHeader><CardContent>...</CardContent><CardFooter>...</CardFooter></Card>`}
          >
            <Card interactive>
              <CardHeader>
                <div>
                  <CardTitle>Tokeny 统一账号</CardTitle>
                  <CardDescription>一次登录畅通绘界、墨格、序格与光格</CardDescription>
                </div>
                <Badge tone="success" dot>已连接</Badge>
              </CardHeader>
              <CardContent className="text-xs text-fg-muted">
                当前额度实时同步，支持 HTTP 402 自动引导充值闭环。
              </CardContent>
              <CardFooter>
                <Button size="sm" variant="primary">管理授权</Button>
              </CardFooter>
            </Card>
          </DemoBox>
        </div>
      );

    case 'empty':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="标准空态引导"
            code={`<EmptyState icon={<FolderKanban size={20} />} title="暂无项目" description="..." action={<Button variant="primary">新建项目</Button>} />`}
          >
            <EmptyState
              icon={<FolderKanban size={20} />}
              title="还没有创建的项目"
              description="从行业模板快速开始，或创建一个空白工作画布。"
              action={<Button size="sm" variant="primary" leadingIcon={<Plus size={13} />}>新建项目</Button>}
            />
          </DemoBox>
        </div>
      );

    case 'dialog':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="Dialog 弹窗内嵌套 Select 与 DatePicker（零裁切）"
            description="点击打开弹窗并展开内部下拉与日历，验证 Portal 浮层完整显示在弹窗之上。"
            code={`<Dialog open={open} onOpenChange={setOpen} title="新建项目">
  <Select options={[...]} searchable clearable />
  <DatePicker value={date} onChange={setDate} />
</Dialog>`}
          >
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" onClick={() => setDialogOpen(true)}>打开 Dialog（内含下拉与日历）</Button>
              <Button variant="secondary" onClick={() => setDrawerOpen(true)}>打开右侧 Drawer 抽屉</Button>
            </div>
            <Dialog
              open={dialogOpen}
              onOpenChange={setDialogOpen}
              title="新建项目"
              description="测试弹窗内部展开 Select 与 DatePicker，列表与日历均不被边界裁切。"
              footer={
                <>
                  <Button variant="secondary" onClick={() => setDialogOpen(false)}>取消</Button>
                  <Button variant="primary" onClick={() => { setDialogOpen(false); toast.push({ tone: 'success', title: '项目已创建' }); }}>创建项目</Button>
                </>
              }
            >
              <div className="space-y-4">
                <Input label="项目名称" required placeholder="例如：2027 春季发布会" leadingIcon={<FileText size={15} />} />
                <Select
                  label="项目模板（展开测试列表完整显示）"
                  value={dialogTpl}
                  onValueChange={setDialogTpl}
                  searchable
                  clearable
                  options={[
                    { value: 'blank', label: '空白项目', description: '从零开始自由搭建' },
                    { value: 'launch', label: '产品发布计划', description: '含里程碑、需求与视觉物料' },
                    { value: 'arch', label: '系统架构设计', description: '云原生拓扑与评审清单' },
                    { value: 'research', label: '用户访谈知识库', description: '结构化洞察卡片' },
                    { value: 'campaign', label: '营销内容日历', description: '跨渠道排期协作' },
                  ]}
                />
                <DatePicker label="目标发布日期" value={dialogDate} onChange={setDialogDate} dateMeta={HOLIDAY_META} />
              </div>
            </Dialog>
            <Drawer
              open={drawerOpen}
              onClose={() => setDrawerOpen(false)}
              title="项目详情抽屉"
              description="适合属性编辑与历史审批记录。"
              footer={<Button variant="primary" onClick={() => setDrawerOpen(false)}>完成</Button>}
            >
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <Statistic label="完成度" value="76%" delta="进度正常" />
                  <Statistic label="剩余工期" value="14 天" delta="12/25 交付" deltaTone="neutral" />
                </div>
                <Input label="负责人" defaultValue="产品团队" />
                <DateRangePicker label="排期区间" defaultValue={['2026-12-12', '2026-12-25']} dateMeta={HOLIDAY_META} />
              </div>
            </Drawer>
          </DemoBox>
        </div>
      );

    case 'popover':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="Popover 上下左右四向弹出（自动视口防溢出翻转）"
            description="支持 placement = top / bottom / left / right，带指向触发器中心的小箭头与方向感知微动效。"
            code={`<Popover placement="top" trigger={<Button>上方</Button>} title="上方气泡" content="..." />
<Popover placement="bottom" trigger={<Button>下方</Button>} title="下方气泡" content="..." />
<Popover placement="left" trigger={<Button>左侧</Button>} title="左侧气泡" content="..." />
<Popover placement="right" trigger={<Button>右侧</Button>} title="右侧气泡" content="..." />`}
          >
            <div className="flex flex-wrap items-center justify-center gap-3 py-4">
              <Popover placement="top" trigger={<Button variant="secondary">上方弹出 (Top)</Button>} title="上方气泡卡片" content="当上方空间不足时会自动向下翻转，确保内容永不被视口裁切。" />
              <Popover placement="bottom" trigger={<Button variant="secondary">下方弹出 (Bottom)</Button>} title="下方气泡卡片" content="默认方向，适合工具栏与表单右侧的说明解释。" />
              <Popover placement="left" trigger={<Button variant="secondary">左侧弹出 (Left)</Button>} title="左侧气泡卡片" content="适合右侧属性检查器或停靠栏内的辅助信息展示。" />
              <Popover placement="right" trigger={<Button variant="secondary">右侧弹出 (Right)</Button>} title="右侧气泡卡片" content="适合左侧目录树或导航栏的详情悬浮卡片。" />
            </div>
          </DemoBox>
          <DemoBox
            title="Tooltip 四向文字提示（可选快捷键）"
            description="轻盈弹出，不遮挡操作视线。"
            code={`<Tooltip placement="top" label="保存当前画布" shortcut="⌘S"><Button>悬停查看</Button></Tooltip>`}
          >
            <div className="flex flex-wrap items-center justify-center gap-3 py-4">
              <Tooltip placement="top" label="保存当前画布" shortcut="⌘S">
                <Button variant="soft">Top 提示</Button>
              </Tooltip>
              <Tooltip placement="bottom" label="导出高清 PNG" shortcut="⌘E">
                <Button variant="secondary">Bottom 提示</Button>
              </Tooltip>
              <Tooltip placement="left" label="收起侧栏" shortcut="⌘\\">
                <Button variant="secondary">Left 提示</Button>
              </Tooltip>
              <Tooltip placement="right" label="唤起 AI 助手" shortcut="⌘J">
                <Button variant="primary">Right 提示</Button>
              </Tooltip>
            </div>
          </DemoBox>
        </div>
      );

    case 'alert':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="Alert 警告提示"
            code={`<Alert tone="info" title="令牌已同步" description="..." />
<Alert tone="warning" title="积分不足" action={<Button size="sm" variant="primary">充值</Button>} />`}
          >
            <div className="space-y-3">
              <Alert tone="info" title="设计令牌已就绪" description="切换黑白主题或品牌色时，所有组件实时响应。" />
              <Alert tone="warning" title="AI 积分余额偏低" description="剩余额度低于 50 积分。" action={<Button size="sm" variant="primary" onClick={() => toast.push({ tone: 'success', title: '已触发充值引导' })}>去充值</Button>} />
            </div>
          </DemoBox>
          <DemoBox
            title="Toast 全局通知"
            code={`const toast = useToast();
toast.push({ tone: 'success', title: '保存成功', description: '已同步云端。' });`}
          >
            <div className="flex flex-wrap gap-2.5">
              <Button size="sm" variant="primary" onClick={() => toast.push({ tone: 'brand', title: '品牌通知', description: '右上角平滑弹出，3.6s 自动收起。' })}>品牌通知</Button>
              <Button size="sm" variant="soft" onClick={() => toast.push({ tone: 'success', title: '保存成功', description: '更改已同步到工作区。' })}>成功通知</Button>
              <Button size="sm" variant="danger" onClick={() => toast.push({ tone: 'danger', title: '操作失败', description: '请检查网络连接后重试。' })}>错误通知</Button>
            </div>
          </DemoBox>
        </div>
      );

    case 'progress':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="Progress 进度条"
            code={`<Progress value={78} label="构建进度" />
<Progress value={100} tone="success" label="双主题校验" />`}
          >
            <div className="space-y-4">
              <Progress value={78} label="组件迁移进度" />
              <Progress value={100} tone="success" label="双主题校验" />
              <Progress value={42} tone="warning" label="存储配额占用" />
            </div>
          </DemoBox>
          <DemoBox
            title="Skeleton 骨架屏"
            code={`<Skeleton className="h-10 w-10 rounded-full" />
<Skeleton className="h-3.5 w-2/3" />`}
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-3.5 w-2/3" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
              <Skeleton className="h-16 w-full" />
            </div>
          </DemoBox>
        </div>
      );

    case 'shells':
      return (
        <div className="grid grid-cols-1 gap-5">
          <DemoBox
            fullWidth
            title="LandingHeader (64px) + WorkspaceShell (240px / 56px) + EditorShell (48px / 380px / 28px)"
            description="严格对齐 Tokeny 矩阵三页像素契约，点击编辑器右上角「AI 助手」可无遮罩展开/收起右侧 380px 停靠面板。"
            code={`<EditorShell documentTitle="微服务架构总览" aiOpen={open} onToggleAi={toggle} points={1280} aiPanel={<AiPanel />} />`}
          >
            <div className="space-y-6">
              <div className="overflow-hidden rounded-2xl border border-line">
                <LandingHeader
                  productName="绘界"
                  productNameEn="DiagramForge"
                  currentApp="diagramforge"
                  nav={[
                    { label: '核心能力', href: '#/components/button' },
                    { label: '数据表格', href: '#/components/datatable' },
                    { label: 'AI 创作', href: '#/components/ai-image' },
                  ]}
                  onLogin={() => toast.push({ title: '打开 Tokeny 统一登录' })}
                  onPrimaryAction={() => toast.push({ title: '进入工作台' })}
                />
              </div>

              <WorkspaceShell
                productName="绘界 DiagramForge"
                currentApp="diagramforge"
                activeNavId={wsNav}
                onNavChange={setWsNav}
                nav={[
                  { id: 'projects', label: '全部项目', icon: <FolderKanban size={15} />, badge: <Badge size="sm">12</Badge> },
                  { id: 'templates', label: '行业模板', icon: <LayoutGrid size={15} /> },
                  { id: 'recent', label: '最近打开', icon: <CalendarDays size={15} /> },
                ]}
                topbarLeft={<span className="text-sm font-bold text-fg">我的工作台</span>}
                topbarRight={<><CreditsPill points={1280} /><UserPill name="林一" /></>}
                railFooter="Tokeny 统一账号已连接"
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <Statistic label="画布项目" value="12" delta="本周 +3" />
                  <Statistic label="协作团队" value="4" delta="实时在线" />
                  <Statistic label="发布模板" value="8" delta="复用 126 次" />
                </div>
              </WorkspaceShell>

              <EditorShell
                documentTitle="微服务架构总览 · v2.4"
                onBack={() => toast.push({ title: '返回工作台' })}
                points={1280}
                aiOpen={edAiOpen}
                onToggleAi={() => setEdAiOpen((o) => !o)}
                toolbar={<><Button variant="ghost" size="sm">工具</Button><Button variant="secondary" size="sm">导出</Button></>}
                statusLeft={<><span>已自动保存</span><span>节点 18 · 连线 24</span></>}
                statusRight={<span>100%</span>}
                aiPanel={
                  <AiPanel
                    className="rounded-none border-0"
                    points={1280}
                    contextItems={[{ label: '当前画布', value: '微服务架构总览' }]}
                    messages={aiMsgs}
                    prompts={['优化节点自动布局', '补齐网关容灾链路']}
                    onSend={(t) => toast.push({ title: `AI 收到：${t}` })}
                  />
                }
              >
                <div className="flex h-full min-h-[340px] items-center justify-center rounded-xl border border-dashed border-line-strong bg-surface/60 text-xs text-fg-muted">
                  画布工作区舞台（右侧 380px AI 助手无遮罩停靠）
                </div>
              </EditorShell>
            </div>
          </DemoBox>
        </div>
      );

    case 'ai-panel':
      return (
        <div className="grid grid-cols-1 gap-5">
          <DemoBox
            fullWidth
            title="Tokeny AI 对话助手面板（支持黑白双主题）"
            description="集成上下文摘要、剩余积分、Portal 模型选择、工具执行步骤、引用定位、操作确认卡与快捷指令。"
            code={`<AiPanel points={1280} contextItems={[...]} messages={messages} prompts={[...]} onSend={send} onConfirm={confirm} />`}
          >
            <div className="mx-auto h-[680px] max-w-md">
              <AiPanel
                points={1280}
                contextItems={[
                  { label: '当前工作区', value: '绘界 / Q4 发布计划' },
                  { label: '选中对象', value: '12 个节点' },
                ]}
                messages={aiMsgs}
                prompts={['帮我整理当前内容', '给出下一步建议', '检查有没有遗漏']}
                onClear={() => setAiMsgs([])}
                onSend={(text) =>
                  setAiMsgs((prev) => [
                    ...prev,
                    { id: `u-${Date.now()}`, role: 'user', timestamp: '刚刚', content: text },
                    { id: `a-${Date.now() + 1}`, role: 'assistant', timestamp: '刚刚', content: `已收到「${text}」，正在结合当前上下文生成建议。` },
                  ])
                }
                onConfirm={(msg) => {
                  setAiMsgs((prev) =>
                    prev.map((m) => (m.id === msg.id && m.confirmation ? { ...m, confirmation: { ...m.confirmation, confirmed: true } } : m)),
                  );
                  toast.push({ tone: 'success', title: '操作已应用' });
                }}
              />
            </div>
          </DemoBox>
        </div>
      );

    case 'ai-image':
      return (
        <div className="grid grid-cols-1 gap-5">
          <DemoBox
            fullWidth
            title="Tokeny AI 绘画面板（提示词润色 + 多参考图 + 可视化比例框 + 高级参数 + 画廊）"
            description="点击「润色」体验提示词增强，点击「高级参数」平滑展开步数/CFG/种子，点击「生成图片」查看进度与通知反馈。"
            code={`<AiImagePanel
  points={1280}
  prompt={prompt}
  onPromptChange={setPrompt}
  results={results}
  onSelectResult={select}
  onApplyResult={apply}
  onGenerate={generate}
/>`}
          >
            <div className="mx-auto h-[740px] max-w-lg">
              <AiImagePanel
                points={1280}
                prompt={imgPrompt}
                onPromptChange={setImgPrompt}
                busy={imgBusy}
                progress={imgProgress}
                results={imgResults}
                onSelectResult={(r) => setImgResults((prev) => prev.map((x) => ({ ...x, selected: x.id === r.id })))}
                onApplyResult={(r) => toast.push({ tone: 'success', title: `已应用「${r.prompt ?? r.id}」到画布` })}
                onDownloadResult={(r) => toast.push({ title: `正在下载 ${r.prompt ?? r.id}.png` })}
                onGenerate={() => {
                  setImgBusy(true);
                  setImgProgress(30);
                  window.setTimeout(() => setImgProgress(78), 350);
                  window.setTimeout(() => {
                    setImgProgress(100);
                    setImgBusy(false);
                    toast.push({ tone: 'success', title: 'AI 绘图完成', description: '已生成最新视觉方案。' });
                  }, 850);
                }}
              />
            </div>
          </DemoBox>
        </div>
      );

    case 'typography':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="机械键帽 Kbd 与一键复制 CopyableText"
            description="立体倒角机械键帽用于快捷键说明；CopyableText 用于 API Key、项目 ID 与命令一键复制。"
            code={`<Kbd>⌘</Kbd> <Kbd>K</Kbd>
<CopyableText text="tk_live_98a7c4e12f9b" />`}
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-fg-secondary">
                <span className="inline-flex items-center gap-1">
                  全局搜索 <Kbd>⌘</Kbd> <Kbd>K</Kbd>
                </span>
                <span className="inline-flex items-center gap-1">
                  快速保存 <Kbd>Ctrl</Kbd> <Kbd>S</Kbd>
                </span>
                <span className="inline-flex items-center gap-1">
                  切换画布 <Kbd>Shift</Kbd> <Kbd>Tab</Kbd>
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <CopyableText text="pnpm add @tokeny/ui" />
                <CopyableText text="tk_live_98a7c4e12f9b03" displayText="tk_live_98a7••••03" />
              </div>
            </div>
          </DemoBox>

          <DemoBox
            title="代码块 CodeBlock（行号 + 高亮行 + 一键复制）"
            description="专为文档、AI 代码输出与开发者配置页打造的暗色高对比代码卡片。"
            code={`<CodeBlock filename="App.tsx" highlightLines={[3, 4]} code={snippet} />`}
          >
            <CodeBlock
              filename="ThemeSetup.tsx"
              highlightLines={[3, 4]}
              code={`import { ThemeProvider, Button } from '@tokeny/ui';

export function App() {
  return <ThemeProvider brandPreset="indigo" theme="dark" />;
}`}
            />
          </DemoBox>
        </div>
      );

    case 'divider':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="水平、虚线、文字与消隐渐变分割线"
            description="支持普通细线、虚线、左右居中嵌入标签以及两端消隐渐变线。"
            code={`<Divider />
<Divider dashed label="进阶配置" labelAlign="left" />
<Divider gradient />`}
          >
            <div className="space-y-3 text-xs text-fg-secondary">
              <p>基础属性区域</p>
              <Divider />
              <p>虚线带左对齐标题</p>
              <Divider dashed label="高级参数" labelAlign="left" />
              <p>居中标题</p>
              <Divider label="或使用第三方账号登录" />
              <p>Tokeny 消隐渐变线</p>
              <Divider gradient />
            </div>
          </DemoBox>

          <DemoBox
            title="行内垂直分割线"
            description="用于工具栏操作区与状态栏信息分隔。"
            code={`<span>导出</span><Divider orientation="vertical" /><span>分享</span>`}
          >
            <div className="flex items-center gap-1 text-xs font-semibold text-fg-secondary">
              <Button size="sm" variant="ghost">撤销</Button>
              <Button size="sm" variant="ghost">重做</Button>
              <Divider orientation="vertical" />
              <Button size="sm" variant="ghost">对齐网格</Button>
              <Divider orientation="vertical" dashed />
              <Button size="sm" variant="primary">导出 SVG</Button>
            </div>
          </DemoBox>
        </div>
      );

    case 'splitter':
      return (
        <div className="grid grid-cols-1 gap-5">
          <DemoBox
            fullWidth
            title="可拖拽双栏工作台分隔面板（拖拽中间手柄 / 双击重置）"
            description="绘界、墨格、序格共享的编辑器布局基座：拖拽时显示实时百分比胶囊，支持键盘方向键微调。"
            code={`<Splitter defaultRatio={34} minRatio={20} maxRatio={70} primary={<Sidebar />} secondary={<Canvas />} />`}
          >
            <Splitter
              defaultRatio={34}
              minRatio={20}
              maxRatio={70}
              className="h-[260px]"
              primary={
                <div className="flex h-full flex-col justify-between bg-subtle/60 p-4">
                  <div className="space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-fg-dim">图层与大纲</div>
                    {['顶部导航栏', 'Hero 视觉容器', '核心架构画布', '底部状态栏'].map((item, idx) => (
                      <div
                        key={item}
                        className={`rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                          idx === 2 ? 'bg-brand-soft text-brand-text dark:bg-brand/20' : 'text-fg-secondary'
                        }`}
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                  <div className="text-[11px] text-fg-dim">双击分隔线重置 34%</div>
                </div>
              }
              secondary={
                <div className="tk-dot-grid flex h-full items-center justify-center p-6">
                  <div className="tk-surface rounded-2xl px-6 py-4 text-center">
                    <div className="text-sm font-bold text-fg">主画布工作区</div>
                    <p className="mt-1 text-xs text-fg-muted">拖拽左侧分隔手柄实时调节比例</p>
                  </div>
                </div>
              }
            />
          </DemoBox>
        </div>
      );

    case 'color-picker':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="精选色板与 HEX 取色器"
            description="点击色块或输入 HEX 值即时更新，支持原生自定义取色器与 Portal 弹层防裁切。"
            code={`<ColorPicker label="图形填充色" value={hex} onChange={setHex} />`}
          >
            <div className="flex flex-wrap items-end gap-4">
              <div className="w-48">
                <ColorPicker label="主图形填充色" value={colorHex} onChange={setColorHex} />
              </div>
              <div
                className="flex h-9 items-center gap-2 rounded-[9px] border border-line px-3 text-xs font-semibold text-white shadow-tk-xs"
                style={{ backgroundColor: colorHex }}
              >
                实时预览 · {colorHex}
              </div>
            </div>
          </DemoBox>

          <DemoBox
            title="三种尺寸阶梯"
            description="与 Button / Input / Select 保持 32 / 36 / 42px 严格同高。"
            code={`<ColorPicker size="sm" /> <ColorPicker size="md" /> <ColorPicker size="lg" />`}
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <ColorPicker size="sm" defaultValue="#0D9488" label="SM 32px" />
              <ColorPicker size="md" defaultValue="#4F46E5" label="MD 36px" />
              <ColorPicker size="lg" defaultValue="#E11D48" label="LG 42px" />
            </div>
          </DemoBox>
        </div>
      );

    case 'tag-input':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="关键词与标签胶囊录入"
            description="输入文本按回车或逗号生成标签，空输入按退格键删除最后一个标签。"
            code={`<TagInput label="主题标签" value={tags} onChange={setTags} maxTags={6} />`}
          >
            <TagInput
              label="项目关键词（最多 6 个）"
              value={tagList}
              onChange={setTagList}
              maxTags={6}
              hint={`当前已添加 ${tagList.length}/6 个关键词`}
            />
          </DemoBox>

          <DemoBox
            title="可勾选筛选标签 + 计数角标"
            description="配合 Badge 模块的 CheckableTag 与 CountBadge，构建高频筛选与未读提醒。"
            code={`<CheckableTag checked={active} onChange={toggle} showCheckIcon>AI 原生</CheckableTag>
<CountBadge count={128} maxCount={99}><Button>通知</Button></CountBadge>`}
          >
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {['AI 原生', '双主题', '单二进制', '离线优先'].map((item) => {
                  const active = checkTags.includes(item);
                  return (
                    <CheckableTag
                      key={item}
                      checked={active}
                      showCheckIcon
                      onChange={(checked) =>
                        setCheckTags((prev) =>
                          checked ? [...prev, item] : prev.filter((t) => t !== item),
                        )
                      }
                    >
                      {item}
                    </CheckableTag>
                  );
                })}
              </div>
              <div className="flex items-center gap-5 pt-1">
                <CountBadge count={6}>
                  <Button size="sm" variant="secondary">待办审批</Button>
                </CountBadge>
                <CountBadge count={128} maxCount={99} tone="brand">
                  <Button size="sm" variant="secondary">AI 消息</Button>
                </CountBadge>
                <CountBadge dot tone="success">
                  <Avatar name="林一" size="sm" />
                </CountBadge>
              </div>
            </div>
          </DemoBox>
        </div>
      );

    case 'rate-otp':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="半星评分 Rate"
            description="支持精确到 0.5 星的交互评分与悬停动态文案反馈。"
            code={`<Rate allowHalf value={rate} onChange={setRate} tooltips={['极差', '较差', '一般', '满意', '极佳']} />`}
          >
            <div className="space-y-3">
              <Rate
                allowHalf
                value={rateVal}
                onChange={setRateVal}
                tooltips={['极差', '较差', '一般', '满意', '非常推荐']}
              />
              <div className="text-xs text-fg-muted">
                当前评分：<strong className="font-mono text-fg">{rateVal}</strong> / 5.0
              </div>
            </div>
          </DemoBox>

          <DemoBox
            title="6 位分段验证码 OtpInput"
            description="支持自动跳格、退格回退、方向键移动以及直接粘贴 6 位数字一次性填入。"
            code={`<OtpInput length={6} value={code} onChange={setCode} onComplete={(v) => toast.push({ title: v })} />`}
          >
            <div className="space-y-3">
              <OtpInput
                length={6}
                value={otpCode}
                onChange={setOtpCode}
                onComplete={(code) =>
                  toast.push({ tone: 'success', title: `验证码 ${code} 校验通过` })
                }
              />
              <div className="text-xs text-fg-muted">
                当前值：<code className="font-mono text-fg">{otpCode || '(空)'}</code>
              </div>
            </div>
          </DemoBox>
        </div>
      );

    case 'descriptions':
      return (
        <div className="grid grid-cols-1 gap-5">
          <DemoBox
            fullWidth
            title="带边框键值对描述列表（支持跨列 span）"
            description="适用于订单详情、项目元信息、AI 模型规格卡与详情抽屉顶部摘要。"
            code={`<Descriptions title="实例规格" columns={3} items={[...]} />`}
          >
            <Descriptions
              title="Tokeny 云同步节点规格"
              extra={<Badge tone="success" pulse>运行正常</Badge>}
              columns={3}
              items={[
                { key: '1', label: '所属产品', value: '绘界 DiagramForge Pro' },
                { key: '2', label: '部署区域', value: '华东 2（上海 ACK）' },
                { key: '3', label: '数据库引擎', value: 'SQLite / MySQL 8.0 双轨' },
                { key: '4', label: '计费模式', value: '统一积分按量扣减' },
                { key: '5', label: '最近同步', value: <span className="font-mono">2026-12-12 10:42:18</span> },
                { key: '6', label: '接口延迟', value: <span className="font-mono text-emerald-600 dark:text-emerald-400">14 ms</span> },
                {
                  key: '7',
                  label: '安全声明',
                  span: 3,
                  value: '支持私有化单二进制离线部署，默认零遥测、全链路 HTTPS + 令牌轮换。',
                },
              ]}
            />
          </DemoBox>
        </div>
      );

    case 'timeline':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="项目发布与 AI 执行时间轴"
            description="清晰呈现阶段状态、进行中节点的呼吸脉冲光圈与时间戳。"
            code={`<Timeline items={[{ id: '1', title: '...', tone: 'success', active: true }]} />`}
          >
            <Timeline
              items={[
                {
                  id: '1',
                  title: '完成 Tokeny Precision Studio 视觉重塑',
                  description: '升级暖瓷白/黑曜石双主题、顶部微雕高光表面与 5 套品牌色。',
                  time: '09:30',
                  tone: 'success',
                },
                {
                  id: '2',
                  title: 'AI 自动生成 41 个组件独立交互示例',
                  description: '实时同步 API 规范表与双主题微缩示意图。',
                  time: '进行中',
                  tone: 'brand',
                  active: true,
                },
                {
                  id: '3',
                  title: '接入绘界、墨格、序格三端工作台',
                  description: '计划在 v1.0 阶段完成全矩阵工作区统一组件包接入。',
                  time: '预计明日',
                  tone: 'neutral',
                },
              ]}
            />
          </DemoBox>

          <DemoBox
            title="带自定义扩展卡片的动态流"
            description="支持在时间轴节点下嵌入标签、复制令牌或操作按钮。"
            code={`<Timeline items={[{ id: 'a', title: '版本构建成功', extra: <CopyableText text="v1.0.0" /> }]} />`}
          >
            <Timeline
              items={[
                {
                  id: 'a',
                  title: '发布 @tokeny/ui@1.0.0 产物包',
                  time: '10 分钟前',
                  tone: 'info',
                  extra: <CopyableText text="pnpm add @tokeny/ui@1.0.0" />,
                },
                {
                  id: 'b',
                  title: '触发安全告警规则检查',
                  description: '发现 1 个过期 API Token，建议及时轮换。',
                  time: '32 分钟前',
                  tone: 'warning',
                  extra: <Button size="sm" variant="soft">立即轮换</Button>,
                },
              ]}
            />
          </DemoBox>
        </div>
      );

    case 'image-preview':
      return (
        <div className="grid grid-cols-1 gap-5">
          <DemoBox
            fullWidth
            title="高清灯箱预览器（点击缩略图打开，支持缩放/旋转/键盘切图）"
            description="AI 绘画结果与设计稿素材库通用灯箱组件，支持 50%–300% 缩放、90° 旋转与 ESC/左右键切换。"
            code={`<ImagePreview open={open} onClose={() => setOpen(false)} images={images} initialIndex={idx} />`}
          >
            <div className="grid grid-cols-2 gap-4 max-w-xl">
              {[
                { src: DEMO_IMG_1, alt: '蓝紫渐变视觉', caption: '方案 A · 蓝紫渐变发布主视觉 (4:3)' },
                { src: DEMO_IMG_2, alt: '深色玻璃视觉', caption: '方案 B · 黑曜石科技玻璃卡片 (4:3)' },
              ].map((img, idx) => (
                <button
                  key={img.alt}
                  type="button"
                  onClick={() => {
                    setPreviewIdx(idx);
                    setPreviewOpen(true);
                  }}
                  className="group overflow-hidden rounded-xl border border-line bg-surface text-left transition hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-tk-md"
                >
                  <img src={img.src} alt={img.alt} className="aspect-[4/3] w-full object-cover transition group-hover:scale-[1.03]" />
                  <div className="px-3 py-2 text-xs font-semibold text-fg">{img.alt}</div>
                </button>
              ))}
            </div>
            <ImagePreview
              open={previewOpen}
              onClose={() => setPreviewOpen(false)}
              initialIndex={previewIdx}
              images={[
                { src: DEMO_IMG_1, alt: '蓝紫渐变视觉', caption: '方案 A · 蓝紫渐变发布主视觉 (4:3)' },
                { src: DEMO_IMG_2, alt: '深色玻璃视觉', caption: '方案 B · 黑曜石科技玻璃卡片 (4:3)' },
              ]}
            />
          </DemoBox>
        </div>
      );

    case 'popconfirm':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="高危删除与就近确认"
            description="Portal 浮层定位，在表格操作列与卡片工具栏内永不被裁切。"
            code={`<Popconfirm title="确认永久删除该画布？" description="删除后无法恢复，关联分享链接也将失效。" onConfirm={remove}>
  <Button variant="danger">删除项目</Button>
</Popconfirm>`}
          >
            <div className="flex flex-wrap items-center gap-3">
              <Popconfirm
                title="确认永久删除该画布？"
                description="删除后无法恢复，已发布的只读链接也会立即失效。"
                confirmText="确认删除"
                onConfirm={() => toast.push({ tone: 'danger', title: '项目已删除' })}
              >
                <Button variant="danger" leadingIcon={<Trash2 size={14} />}>
                  删除画布
                </Button>
              </Popconfirm>

              <Popconfirm
                tone="warning"
                title="重置当前工作区配置？"
                description="将恢复默认主题与快捷键映射。"
                confirmText="确认重置"
                onConfirm={() => toast.push({ tone: 'warning', title: '已恢复默认配置' })}
              >
                <Button variant="secondary">重置配置</Button>
              </Popconfirm>
            </div>
          </DemoBox>
        </div>
      );

    case 'result-banner':
      return (
        <div className="grid grid-cols-1 gap-5">
          <DemoBox
            fullWidth
            title="顶部公告条 Banner"
            description="支持品牌渐变、信息、警告、危险、成功 5 种语义与一键关闭。"
            code={`<Banner tone="brand" action={<Button size="sm" variant="secondary">查看详情</Button>}>Tokeny UI v1.0 正式发布</Banner>`}
          >
            <div className="space-y-3">
              <Banner
                tone="brand"
                icon={<Sparkles size={14} />}
                action={
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => toast.push({ tone: 'brand', title: '欢迎体验 Tokeny Precision Studio' })}
                  >
                    了解更新
                  </Button>
                }
              >
                Tokeny UI v1.0 现已集成 Precision Studio 风格与 50 个完整组件。
              </Banner>
              <Banner tone="warning" icon={<AlertCircle size={14} />}>
                当前工作区积分剩余不足 30 点，AI 批量绘图前请先补充额度。
              </Banner>
            </div>
          </DemoBox>

          <DemoBox
            fullWidth
            title="多场景结果状态页 Result"
            description="内置 success / error / warning / 403 / 404 / credits 积分不足 7 种光环状态。"
            code={`<Result status="credits" title="当前 AI 积分不足" subtitle="..." extra={<Button variant="primary">立即充值</Button>} />`}
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Result
                status="success"
                title="工作区发布成功"
                subtitle="绘界 DiagramForge v2.1 已完成构建并推送到全部边缘节点。"
                extra={
                  <>
                    <Button size="sm" variant="primary">打开工作台</Button>
                    <Button size="sm" variant="secondary">查看部署日志</Button>
                  </>
                }
              />
              <Result
                status="credits"
                title="AI 创作积分已用尽"
                subtitle="当前账户剩余 0 积分，升级 Pro 或购买加油包即可继续调用生图与推理模型。"
                extra={
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => toast.push({ tone: 'brand', title: '正在跳转统一积分收银台' })}
                  >
                    补充积分
                  </Button>
                }
              />
            </div>
          </DemoBox>
        </div>
      );

    default:
      return <EcosystemDemoSection id={id} />;
  }
}
