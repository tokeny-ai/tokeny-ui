import { useRef, useState } from 'react';
import {
  AlertCircle,
  Copy,
  FileCode2,
  FolderKanban,
  KeyRound,
  LayoutTemplate,
  Users,
  Folder,
  Image as ImageIcon,
  Layers,
  Lock,
  Palette,
  Scissors,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Type,
} from 'lucide-react';
import {
  AdaptiveNavigationShell,
  AdaptiveSheet,
  AiCopilotHeader,
  AiPromptBar,
  AiProposalCard,
  AiSettingsDrawer,
  BottomSheet,
  Segmented,
  ThemeProvider,
  TokenyLogoMark,
  Badge,
  Button,
  ContextMenu,
  EditorStatusBar,
  ErrorBoundary,
  FindBar,
  InviteLinkPanel,
  KanbanBoard,
  LayerTree,
  MemberPicker,
  NotificationCenter,
  ProSlider,
  PropertyRow,
  PropertySection,
  QuotaPromptCard,
  ResourceCard,
  ShortcutsModal,
  SpaceSwitcher,
  SsoLoginGate,
  StatusBarItem,
  TemplateGallery,
  ZoomControlBar,
  useToast,
  useWheelZoom,
  type AiByokConfig,
  type AiCopilotSession,
  type AiProposalStatus,
  type BottomSheetHeight,
  type InviteLinkItem,
  type KanbanColumnData,
  type LayerItem,
  type MemberCandidate,
  type NotificationItem,
  type WorkspaceSpaceItem,
} from '../src';
import { DemoBox } from './demos';
import { AiNativeDemoSection } from './aiNativeDemos';

function CrashChild({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) {
    throw new Error('MockCanvasRenderError: 无法读取节点 matrix 属性');
  }
  return (
    <div className="rounded-xl border border-line bg-subtle/50 p-4 text-center text-xs text-fg-secondary">
      画布引擎运行正常 — 点击下方按钮模拟异常并触发 ErrorBoundary 回退
    </div>
  );
}

export function EcosystemDemoSection({ id }: { id: string }) {
  const toast = useToast();

  // ContextMenu
  const [ctxMenu, setCtxMenu] = useState<{ open: boolean; x: number; y: number }>({ open: false, x: 0, y: 0 });
  const [gridSnap, setGridSnap] = useState(true);

  // Zoom & StatusBar
  const [zoom, setZoom] = useState(1);
  const [wheelMode, setWheelMode] = useState<'zoom' | 'pan'>('zoom');
  const stageRef = useRef<HTMLDivElement>(null);
  useWheelZoom(stageRef, setZoom);

  // ProSlider & Inspector
  const [temp, setTemp] = useState(14);
  const [tint, setTint] = useState(-8);
  const [exposure, setExposure] = useState(0.4);
  const [hue, setHue] = useState(210);
  const [opacity, setOpacity] = useState(86);

  // FindBar & ShortcutsModal
  const [findOpen, setFindOpen] = useState(true);
  const [findQuery, setFindQuery] = useState('Gateway');
  const [findIndex, setFindIndex] = useState(0);
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  // LayerTree
  const [layers, setLayers] = useState<LayerItem[]>([
    {
      id: 'g-hero',
      name: '核心拓扑层',
      type: 'group',
      visible: true,
      locked: false,
      meta: '3 项',
      children: [
        { id: 'l-gw', name: 'API Gateway 节点', type: 'shape', visible: true, locked: false, icon: <Layers className="h-3.5 w-3.5" /> },
        { id: 'l-title', name: '主架构标题', type: 'text', visible: true, locked: true, icon: <Type className="h-3.5 w-3.5" /> },
        { id: 'l-banner', name: '产品主视觉图', type: 'image', visible: true, locked: false, icon: <ImageIcon className="h-3.5 w-3.5" /> },
      ],
    },
    { id: 'l-bg', name: '点阵参考底图', type: 'image', visible: false, locked: true, icon: <Folder className="h-3.5 w-3.5" /> },
  ]);
  const [selectedLayers, setSelectedLayers] = useState<string[]>(['l-gw']);

  // ResourceCard & TemplateGallery
  const [starredIds, setStarredIds] = useState<Record<string, boolean>>({ p1: true });
  const [activeTpl, setActiveTpl] = useState('t-arch');

  // KanbanBoard
  const [kanbanCols, setKanbanCols] = useState<KanbanColumnData[]>([
    {
      id: 'todo',
      title: '待处理',
      color: '#94a3b8',
      items: [
        { id: 'k1', title: '统一 SpaceSwitcher 接入任务格', tag: 'P0', tagTone: 'brand', dueText: '明天', assignee: '林澈' },
        { id: 'k2', title: '补齐光格 ProSlider 色相轨预设', tag: '体验', tagTone: 'neutral', dueText: '周四', assignee: '周岚' },
      ],
    },
    {
      id: 'doing',
      title: '进行中',
      color: '#4f46e5',
      items: [
        { id: 'k3', title: '抽取 AI 变更提案卡与多会话头部', tag: 'AI 套件', tagTone: 'warning', dueText: '今天', assignee: '陈默' },
      ],
    },
    {
      id: 'done',
      title: '已完成',
      color: '#10b981',
      canAdd: false,
      items: [
        { id: 'k4', title: '四向 Popover 自动防溢出定位', tag: '已上线', tagTone: 'success', dueText: '昨天', assignee: '林澈' },
      ],
    },
  ]);

  // SpaceSwitcher & SsoLoginGate
  const [activeSpace, setActiveSpace] = useState('team-1');
  const [spaces, setSpaces] = useState<WorkspaceSpaceItem[]>([
    { id: 'personal', name: '我的个人空间', kind: 'personal' },
    { id: 'team-1', name: 'Tokeny 研发矩阵', kind: 'team', roleLabel: '所有者', memberCount: 12 },
    { id: 'team-2', name: '设计系统工作组', kind: 'team', roleLabel: '管理员', memberCount: 6 },
  ]);
  const [ssoMode, setSsoMode] = useState(true);

  // MemberPicker, InviteLinkPanel & NotificationCenter
  const [inviteLinks, setInviteLinks] = useState<InviteLinkItem[]>([
    { id: 'inv-1', url: 'https://tokeny.ai/join/tk_8a91f3e2', roleLabel: '协同成员', expiresLabel: '7 天后失效', usedCount: 3, maxUses: 20 },
  ]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    { id: 'n1', title: '陈默在「Q4 架构图」中 @了你', description: '请确认新增的统一积分网关泳道是否符合验收标准。', category: 'mention', time: '3 分钟前', read: false, actor: '陈默' },
    { id: 'n2', title: '待审批：序格排期基线变更', description: '里程碑 M3 交付日期由 12/20 调整为 12/24。', category: 'approval', time: '28 分钟前', read: false, actor: '项目治理引擎' },
    { id: 'n3', title: '简格模板库已同步最新版本', description: '新增 4 套双语研发简历模板，无水印导出已就绪。', category: 'system', time: '2 小时前', read: true, actor: 'Tokeny 系统' },
  ]);

  // AI Copilot Kit, Quota & ErrorBoundary
  const [sessions, setSessions] = useState<AiCopilotSession[]>([
    { id: 's1', title: '架构拓扑优化建议', updatedAt: '刚刚' },
    { id: 's2', title: '排期关键路径压缩方案', updatedAt: '昨天 18:20' },
  ]);
  const [activeSession, setActiveSession] = useState('s1');
  const [docked, setDocked] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [proposalStatus, setProposalStatus] = useState<AiProposalStatus>('pending');
  const [byok, setByok] = useState<AiByokConfig>({
    provider: 'openai',
    baseUrl: 'https://api.openai.com/v1',
    apiKey: '',
    model: 'gpt-4o-mini',
  });
  const [quotaOpen, setQuotaOpen] = useState(true);
  const [shouldThrow, setShouldThrow] = useState(false);
  const [simViewport, setSimViewport] = useState<'phone' | 'embed' | 'tablet' | 'desktop'>('embed');
  const [simNav, setSimNav] = useState('all');
  const [compactCreate, setCompactCreate] = useState<'fab' | 'topbar'>('fab');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetHeight, setSheetHeight] = useState<BottomSheetHeight>('auto');
  const [adaptiveSheetOpen, setAdaptiveSheetOpen] = useState(false);

  const toggleLayerProp = (nodes: LayerItem[], targetId: string, key: 'visible' | 'locked'): LayerItem[] =>
    nodes.map((n) => ({
      ...n,
      [key]: n.id === targetId ? !(n[key] ?? (key === 'visible')) : n[key],
      children: n.children ? toggleLayerProp(n.children, targetId, key) : undefined,
    }));

  const findCandidates = ['API Gateway', 'Gateway Proxy', 'Auth Gateway', 'Media Gateway', 'Legacy gateway'];
  const matchedFindCount = findQuery.trim()
    ? findCandidates.filter((item) =>
        caseSensitive ? item.includes(findQuery.trim()) : item.toLowerCase().includes(findQuery.trim().toLowerCase()),
      ).length
    : 0;

  switch (id) {
    case 'context-menu':
      return (
        <div className="grid grid-cols-1 gap-5">
          <DemoBox
            fullWidth
            title="坐标定位右键菜单（支持视口边界防裁切与 Escape 优先级栈）"
            description="在下方虚线画布区域任意位置点击鼠标右键（或点击按钮），菜单将跟随坐标弹出并自动规避视口边缘。"
            code={`<ContextMenu open={menu.open} x={menu.x} y={menu.y} onClose={close} items={items} />`}
          >
            <div
              onContextMenu={(e) => {
                e.preventDefault();
                setCtxMenu({ open: true, x: e.clientX, y: e.clientY });
              }}
              className="flex h-44 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-line-strong bg-subtle/50 p-6 text-center select-none"
            >
              <div className="text-sm font-medium text-fg">在此画布区域点击鼠标右键唤出 ContextMenu</div>
              <div className="text-xs text-fg-muted">
                当前网格吸附：{gridSnap ? '已开启' : '已关闭'} · 按 Esc 仅关闭菜单不误触外层
              </div>
              <Button
                size="sm"
                variant="secondary"
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  setCtxMenu({ open: true, x: r.left, y: r.bottom + 6 });
                }}
              >
                模拟右键弹出菜单
              </Button>
            </div>
            <ContextMenu
              open={ctxMenu.open}
              x={ctxMenu.x}
              y={ctxMenu.y}
              onClose={() => setCtxMenu((m) => ({ ...m, open: false }))}
              items={[
                { key: 'g1', groupTitle: '编辑操作' },
                { key: 'copy', label: '复制图元', icon: <Copy className="h-3.5 w-3.5" />, shortcut: '⌘C', onSelect: () => toast.push({ tone: 'info', title: '已复制到剪贴板' }) },
                { key: 'cut', label: '剪切', icon: <Scissors className="h-3.5 w-3.5" />, shortcut: '⌘X', onSelect: () => toast.push({ tone: 'info', title: '已剪切选中对象' }) },
                { key: 'ai', label: 'AI 优化当前节点', icon: <Sparkles className="h-3.5 w-3.5 text-brand" />, shortcut: '⌘J', onSelect: () => toast.push({ tone: 'brand', title: '已发送到 Tokeny AI' }) },
                { key: 'd1', divider: true },
                { key: 'snap', label: '吸附到辅助网格', checked: gridSnap, onSelect: () => setGridSnap((v) => !v) },
                { key: 'lock', label: '锁定图层位置', icon: <Lock className="h-3.5 w-3.5" />, shortcut: '⌘L', disabled: true },
                { key: 'd2', divider: true },
                { key: 'del', label: '删除选中图元', icon: <Trash2 className="h-3.5 w-3.5" />, shortcut: 'Del', danger: true, onSelect: () => toast.push({ tone: 'danger', title: '已删除目标节点' }) },
              ]}
            />
          </DemoBox>
        </div>
      );

    case 'editor-primitives':
      return (
        <div className="grid grid-cols-1 gap-5">
          <DemoBox
            fullWidth
            title="ZoomControlBar + useWheelZoom + 28px EditorStatusBar"
            description="在画布区域按住 Ctrl/⌘ + 滚轮体验平滑焦点缩放；底部为全矩阵统一的 28px 编辑器状态栏。"
            code={`<ZoomControlBar zoom={zoom} onChange={setZoom} onFitWidth={...} onFitPage={...} />\n<EditorStatusBar left={...} center={...} right={<ZoomControlBar compact ... />} />`}
          >
            <div className="overflow-hidden rounded-xl border border-line bg-canvas">
              <div className="flex items-center justify-between border-b border-line bg-surface px-4 py-2">
                <span className="text-xs font-medium text-fg-secondary">画布视口（支持 Ctrl + 滚轮缩放）</span>
                <ZoomControlBar
                  zoom={zoom}
                  onChange={setZoom}
                  onFitWidth={() => setZoom(1)}
                  onFitPage={() => setZoom(0.75)}
                />
              </div>
              <div ref={stageRef} className="flex h-48 items-center justify-center overflow-auto bg-subtle/40 p-6">
                <div
                  style={{ transform: `scale(${zoom})` }}
                  className="flex h-28 w-56 flex-col items-center justify-center rounded-2xl border border-brand/30 bg-surface shadow-tk-sm transition-transform duration-100"
                >
                  <span className="text-xs font-semibold text-brand">画布内容预览</span>
                  <span className="mt-1 font-mono text-lg font-bold text-fg">{Math.round(zoom * 100)}%</span>
                </div>
              </div>
              <EditorStatusBar
                left={
                  <>
                    <StatusBarItem>24 图元 · 12 连线</StatusBarItem>
                    <StatusBarItem>Rev.42 已自动保存</StatusBarItem>
                  </>
                }
                center={
                  <>
                    <StatusBarItem active={wheelMode === 'zoom'} onClick={() => setWheelMode('zoom')}>
                      滚轮缩放
                    </StatusBarItem>
                    <StatusBarItem active={wheelMode === 'pan'} onClick={() => setWheelMode('pan')}>
                      滚轮平移
                    </StatusBarItem>
                  </>
                }
                right={
                  <>
                    <StatusBarItem>60 FPS</StatusBarItem>
                    <ZoomControlBar compact zoom={zoom} onChange={setZoom} onFitPage={() => setZoom(1)} />
                  </>
                }
              />
            </div>
          </DemoBox>
        </div>
      );

    case 'pro-slider':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="ProSlider 精工色彩与双向零点调参"
            description="支持标签左右拖拽微调（按住 Shift 精细调节）、点击数值直接输入、双击标签或点重置图标回到基准值。"
            code={`<ProSlider label="色温" value={temp} min={-100} max={100} trackStyle="temperature" onChange={setTemp} />`}
          >
            <div className="space-y-4">
              <ProSlider label="色温" value={temp} min={-100} max={100} defaultValue={0} trackStyle="temperature" onChange={setTemp} />
              <ProSlider label="色调" value={tint} min={-100} max={100} defaultValue={0} trackStyle="tint" onChange={setTint} />
              <ProSlider label="曝光度" value={exposure} min={-2} max={2} step={0.1} defaultValue={0} unit=" EV" trackStyle="exposure" onChange={setExposure} />
              <ProSlider label="色相偏移" value={hue} min={0} max={360} defaultValue={180} unit="°" trackStyle="hue" onChange={setHue} />
              <ProSlider label="图层不透明度" value={opacity} min={0} max={100} defaultValue={100} unit="%" onChange={setOpacity} />
            </div>
          </DemoBox>

          <DemoBox
            title="PropertySection & PropertyRow 属性检查器原语"
            description="用于绘界、光格、简格右侧属性面板的标准折叠分组与对齐行。"
            code={`<PropertySection title="外观样式" icon={<Palette />}><PropertyRow label="不透明度">...</PropertyRow></PropertySection>`}
          >
            <div className="overflow-hidden rounded-xl border border-line bg-surface">
              <PropertySection
                title="色彩与曝光"
                icon={<Palette className="h-3.5 w-3.5" />}
                extra={<Badge tone="brand" size="sm">实时预览</Badge>}
              >
                <PropertyRow label="色温偏移">
                  <span className="font-mono text-xs text-fg">{temp > 0 ? `+${temp}` : temp}</span>
                </PropertyRow>
                <PropertyRow label="曝光补偿">
                  <span className="font-mono text-xs text-fg">{exposure.toFixed(1)} EV</span>
                </PropertyRow>
              </PropertySection>
              <PropertySection title="高级参数" icon={<SlidersHorizontal className="h-3.5 w-3.5" />} defaultOpen={false}>
                <PropertyRow label="色相角">
                  <span className="font-mono text-xs text-fg">{hue}°</span>
                </PropertyRow>
              </PropertySection>
            </div>
          </DemoBox>
        </div>
      );

    case 'find-shortcuts':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="FindBar 内联查找定位条 (Ctrl+F)"
            description="支持关键词计数、上一个/下一个循环切换、大小写敏感开关与 Esc 快速收起。"
            code={`<FindBar open={open} query={q} onQueryChange={setQ} totalMatches={n} activeIndex={i} onPrev={...} onNext={...} onClose={...} />`}
          >
            <div className="space-y-3">
              {!findOpen && (
                <Button size="sm" variant="secondary" onClick={() => setFindOpen(true)}>
                  重新打开查找栏
                </Button>
              )}
              <FindBar
                open={findOpen}
                query={findQuery}
                onQueryChange={(v) => {
                  setFindQuery(v);
                  setFindIndex(0);
                }}
                totalMatches={matchedFindCount}
                activeIndex={findIndex}
                caseSensitive={caseSensitive}
                onToggleCaseSensitive={() => setCaseSensitive((v) => !v)}
                onPrev={() => setFindIndex((i) => (matchedFindCount ? (i - 1 + matchedFindCount) % matchedFindCount : 0))}
                onNext={() => setFindIndex((i) => (matchedFindCount ? (i + 1) % matchedFindCount : 0))}
                onClose={() => setFindOpen(false)}
              />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {findCandidates.map((name) => (
                  <Badge key={name} tone="neutral">{name}</Badge>
                ))}
              </div>
            </div>
          </DemoBox>

          <DemoBox
            title="ShortcutsModal 分类快捷键速查弹窗"
            description="分栏卡片展示键帽组合，顶部支持插入操作偏好设置。"
            code={`<ShortcutsModal open={open} onClose={close} categories={categories} />`}
          >
            <div className="flex items-center gap-3">
              <Button variant="primary" onClick={() => setShortcutsOpen(true)}>
                打开快捷键速查表 (?)
              </Button>
            </div>
            <ShortcutsModal
              open={shortcutsOpen}
              onClose={() => setShortcutsOpen(false)}
              categories={[
                {
                  title: '画布与视口',
                  items: [
                    { keys: ['Ctrl', 'K'], label: '打开命令面板' },
                    { keys: ['Ctrl', 'F'], label: '画布查找定位' },
                    { keys: ['Ctrl', '0'], label: '重置 100% 缩放' },
                  ],
                },
                {
                  title: '编辑与图层',
                  items: [
                    { keys: ['Ctrl', 'G'], label: '编组选中图元' },
                    { keys: ['[', ']'], separator: '/', label: '下移 / 上移层级' },
                    { keys: ['F2'], label: '重命名当前对象' },
                  ],
                },
              ]}
            />
          </DemoBox>
        </div>
      );

    case 'layer-tree':
      return (
        <div className="grid grid-cols-1 gap-5">
          <DemoBox
            fullWidth
            title="LayerTree 图层与大纲树面板"
            description="支持按类型筛选、关键词搜索、行内显隐切换（眼睛）、锁定状态、Ctrl/⌘ 多选与拖拽排序。"
            code={`<LayerTree items={layers} selectedIds={selected} onSelect={setSelected} onToggleVisible={...} onToggleLock={...} />`}
          >
            <div className="max-w-sm">
              <LayerTree
                items={layers}
                selectedIds={selectedLayers}
                onSelect={setSelectedLayers}
                onToggleVisible={(lid) => setLayers((prev) => toggleLayerProp(prev, lid, 'visible'))}
                onToggleLock={(lid) => setLayers((prev) => toggleLayerProp(prev, lid, 'locked'))}
                onReorder={(dragId, targetId) =>
                  toast.push({ tone: 'info', title: `图层排序：${dragId} → ${targetId}` })
                }
                filterOptions={[
                  { value: 'all', label: '全部' },
                  { value: 'shape', label: '图元' },
                  { value: 'text', label: '文字' },
                  { value: 'image', label: '图片' },
                ]}
              />
            </div>
          </DemoBox>
        </div>
      );

    case 'workspace-cards':
      return (
        <div className="grid grid-cols-1 gap-5">
          <DemoBox
            fullWidth
            title="ResourceCard 工作台项目卡片"
            description="统一各应用项目页卡片视觉：16:10 缩略图、Hover 打开遮罩、收藏星标与三点菜单。"
            code={`<ResourceCard title="核心网关拓扑" updatedAt="5 分钟前" starred={...} onToggleStar={...} menuItems={...} />`}
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { id: 'p1', title: 'Tokeny 矩阵统一架构图', sub: '绘界 DiagramForge · 28 节点', time: '5 分钟前', tag: '团队协作' },
                { id: 'p2', title: '2026 Q4 经营分析大屏报表', sub: '墨格 InkGrid · 6 数据源', time: '2 小时前', tag: '已发布' },
                { id: 'p3', title: '高级前端架构师双语简历', sub: '简格 VitaGrid · 2 页 A4', time: '昨天', tag: 'ATS 96分' },
              ].map((item) => (
                <ResourceCard
                  key={item.id}
                  title={item.title}
                  subtitle={item.sub}
                  updatedAt={item.time}
                  badge={<Badge tone="brand" size="sm">{item.tag}</Badge>}
                  starred={Boolean(starredIds[item.id])}
                  onToggleStar={() => setStarredIds((s) => ({ ...s, [item.id]: !s[item.id] }))}
                  onOpen={() => toast.push({ tone: 'info', title: `打开「${item.title}」` })}
                  menuItems={[
                    { id: 'dup', label: '创建副本', icon: <Copy className="h-3.5 w-3.5" />, onSelect: () => toast.push({ tone: 'info', title: '已复制项目' }) },
                    { id: 'del', label: '移入回收站', icon: <Trash2 className="h-3.5 w-3.5" />, danger: true, onSelect: () => toast.push({ tone: 'danger', title: '已移入回收站' }) },
                  ]}
                  thumbnail={
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-soft via-surface to-subtle">
                      <FileCode2 className="h-9 w-9 text-brand/50" />
                    </div>
                  }
                />
              ))}
            </div>
          </DemoBox>

          <DemoBox
            fullWidth
            title="TemplateGallery 模板画廊选择器"
            description="内置分类标签切换与关键词检索，适用于绘界、简格、序格、墨格和任务格 SOP 模板库。"
            code={`<TemplateGallery templates={templates} activeId={activeId} onSelect={setActive} />`}
          >
            <TemplateGallery
              activeId={activeTpl}
              onSelect={(tpl) => {
                setActiveTpl(tpl.id);
                toast.push({ tone: 'success', title: `已应用模板「${tpl.name}」` });
              }}
              onPreview={(tpl) => toast.push({ tone: 'info', title: `预览模板：${tpl.name}` })}
              templates={[
                { id: 't-arch', name: '微服务云原生架构', category: '架构图', badge: '热门', description: '包含网关、注册中心、双活集群与可观测链路。', tags: ['ACK', '高可用'] },
                { id: 't-sprint', name: '双周敏捷迭代排期', category: '项目管理', description: '预置关键路径与里程碑评审节点。', tags: ['甘特图', 'CPM'] },
                { id: 't-resume', name: '精工双栏技术简历', category: '求职简历', badge: 'ATS', description: '矢量 PDF 零乱码导出，突出项目量化成果。', tags: ['双语', '极简'] },
              ]}
            />
          </DemoBox>
        </div>
      );

    case 'kanban-board':
      return (
        <div className="grid grid-cols-1 gap-5">
          <DemoBox
            fullWidth
            title="KanbanBoard 跨列拖拽看板"
            description="直接拖拽卡片跨列流转，或点击列底「新建卡片」快速录入任务。"
            code={`<KanbanBoard columns={cols} onMoveCard={handleMove} onAddCard={handleAdd} />`}
          >
            <KanbanBoard
              columns={kanbanCols}
              onMoveCard={(cardId, fromCol, toCol) => {
                setKanbanCols((prev) => {
                  let moved: KanbanColumnData['items'][number] | undefined;
                  const removed = prev.map((c) => {
                    if (c.id !== fromCol) return c;
                    moved = c.items.find((i) => i.id === cardId);
                    return { ...c, items: c.items.filter((i) => i.id !== cardId) };
                  });
                  if (!moved) return prev;
                  return removed.map((c) => (c.id === toCol ? { ...c, items: [...c.items, moved!] } : c));
                });
              }}
              onAddCard={(colId, title) => {
                setKanbanCols((prev) =>
                  prev.map((c) =>
                    c.id === colId
                      ? { ...c, items: [...c.items, { id: `k-${Date.now()}`, title, tag: '新建', tagTone: 'brand', dueText: '刚刚' }] }
                      : c,
                  ),
                );
              }}
              onCardClick={(card) => toast.push({ tone: 'info', title: `查看卡片：${card.title}` })}
            />
          </DemoBox>
        </div>
      );

    case 'space-auth':
      return (
        <div className="grid grid-cols-1 gap-5">
          <DemoBox
            title="SpaceSwitcher 个人与团队空间切换器"
            description="严格隔离私有个人空间与团队协作空间，支持 Portal 向上展开与一键新建团队入口。"
            code={`<SpaceSwitcher spaces={spaces} activeId={activeId} onSelect={setActiveId} onCreateTeam={...} />`}
          >
            <div className="max-w-xs">
              <SpaceSwitcher
                spaces={spaces}
                activeId={activeSpace}
                onSelect={(sid) => {
                  setActiveSpace(sid);
                  toast.push({ tone: 'info', title: `已切换空间：${spaces.find((s) => s.id === sid)?.name}` });
                }}
                onCreateTeam={() => {
                  const nextId = `team-${spaces.length + 1}`;
                  setSpaces((prev) => [...prev, { id: nextId, name: `新协作团队 ${prev.length}`, kind: 'team', roleLabel: '所有者', memberCount: 1 }]);
                  setActiveSpace(nextId);
                }}
              />
            </div>
          </DemoBox>

          <DemoBox
            fullWidth
            title="SsoLoginGate 统一 SSO / 本地双模登录门控页"
            description="点击上方切换开关预览 Tokeny SSO 单点模式与私有化本地账密模式。"
            code={`<SsoLoginGate productName="绘界 DiagramForge" ssoEnabled={ssoMode} onSsoLogin={...} onLocalSubmit={...} />`}
          >
            <div className="mb-3 flex items-center gap-2">
              <Button size="sm" variant={ssoMode ? 'primary' : 'secondary'} onClick={() => setSsoMode(true)}>
                Tokeny SSO 模式
              </Button>
              <Button size="sm" variant={!ssoMode ? 'primary' : 'secondary'} onClick={() => setSsoMode(false)}>
                私有化本地账号模式
              </Button>
            </div>
            <SsoLoginGate
              productName="绘界 DiagramForge"
              ssoEnabled={ssoMode}
              onSsoLogin={() => toast.push({ tone: 'brand', title: '正在跳转 Tokeny SSO 授权页...' })}
              onLocalSubmit={({ email }) => toast.push({ tone: 'success', title: `本地账号 ${email} 登录成功` })}
            />
          </DemoBox>
        </div>
      );

    case 'collab-notify':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="MemberPicker 组织成员防抖搜索添加"
            description="输入「林」或「陈」即可触发检索并按角色添加成员。"
            code={`<MemberPicker onSearch={searchUsers} onAdd={addMember} />`}
          >
            <MemberPicker
              onSearch={(q) => {
                const pool: MemberCandidate[] = [
                  { id: 'u1', name: '林澈', email: 'linche@tokeny.ai' },
                  { id: 'u2', name: '陈默', email: 'chenmo@tokeny.ai', currentRole: '协同成员' },
                  { id: 'u3', name: '周岚', email: 'zhoulan@tokeny.ai' },
                ];
                return pool.filter((u) => u.name.includes(q) || (u.email?.includes(q) ?? false));
              }}
              onAdd={(m, role) => {
                toast.push({ tone: 'success', title: `已添加 ${m.name}（${role}）` });
                return true;
              }}
            />
          </DemoBox>

          <DemoBox
            title="InviteLinkPanel & NotificationCenter"
            description="团队邀请链接生成/复制/撤销，以及带分类筛选与一键已读撤销的通知铃铛抽屉。"
            code={`<InviteLinkPanel links={links} onCreateLink={...} />\n<NotificationCenter items={items} onMarkAllRead={...} onUndoMarkAllRead={...} />`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-xl border border-line bg-subtle/50 px-3.5 py-2.5">
                <span className="text-xs font-medium text-fg-secondary">点击右侧铃铛打开通知中心抽屉：</span>
                <NotificationCenter
                  items={notifications}
                  onToggleRead={(nid, read) =>
                    setNotifications((prev) => prev.map((n) => (n.id === nid ? { ...n, read } : n)))
                  }
                  onMarkAllRead={() => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))}
                  onUndoMarkAllRead={(ids) =>
                    setNotifications((prev) => prev.map((n) => (ids.includes(n.id) ? { ...n, read: false } : n)))
                  }
                />
              </div>

              <InviteLinkPanel
                links={inviteLinks}
                onCreateLink={({ role, expiresInDays }) =>
                  setInviteLinks((prev) => [
                    {
                      id: `inv-${Date.now()}`,
                      url: `https://tokeny.ai/join/tk_${Math.random().toString(16).slice(2, 10)}`,
                      roleLabel: role === 'admin' ? '管理员' : role === 'viewer' ? '只读访客' : '协同成员',
                      expiresLabel: `${expiresInDays} 天后失效`,
                      usedCount: 0,
                      maxUses: 10,
                    },
                    ...prev,
                  ])
                }
                onRevokeLink={(lid) => setInviteLinks((prev) => prev.filter((l) => l.id !== lid))}
              />
            </div>
          </DemoBox>
        </div>
      );

    case 'ai-copilot-kit':
      return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DemoBox
            title="AiCopilotHeader + AiProposalCard + AiSettingsDrawer"
            description="全矩阵统一 Copilot 扩展套件：支持多会话重命名、结构化 Diff 提案应用/放弃/重算与 BYOK 配置。"
            code={`<AiCopilotHeader ... />\n<AiProposalCard status={status} changes={changes} onApply={...} />`}
          >
            <div className="space-y-3 overflow-hidden rounded-2xl border border-line bg-canvas p-3">
              <div className="overflow-hidden rounded-xl border border-line">
                <AiCopilotHeader
                  sessions={sessions}
                  activeSessionId={activeSession}
                  docked={docked}
                  showSettings
                  settingsOpen={settingsOpen}
                  needsSetup={!byok.apiKey}
                  onSwitchSession={setActiveSession}
                  onCreateSession={() => {
                    const sid = `s-${Date.now()}`;
                    setSessions((prev) => [{ id: sid, title: `新对话 ${prev.length + 1}`, updatedAt: '刚刚' }, ...prev]);
                    setActiveSession(sid);
                  }}
                  onRenameSession={(sid, nextTitle) =>
                    setSessions((prev) => prev.map((s) => (s.id === sid ? { ...s, title: nextTitle } : s)))
                  }
                  onDeleteSession={(sid) => setSessions((prev) => prev.filter((s) => s.id !== sid))}
                  onClearMessages={() => toast.push({ tone: 'info', title: '已清空当前会话记录' })}
                  onToggleDock={() => setDocked((d) => !d)}
                  onToggleSettings={() => setSettingsOpen((o) => !o)}
                />
              </div>

              {settingsOpen ? (
                <AiSettingsDrawer
                  value={byok}
                  onSave={(cfg) => {
                    setByok(cfg);
                    setSettingsOpen(false);
                    toast.push({ tone: 'success', title: 'BYOK 模型配置已保存' });
                  }}
                  onTestConnection={async () => true}
                  onClose={() => setSettingsOpen(false)}
                />
              ) : (
                <AiProposalCard
                  title="排期变更提案"
                  baseRevision="Rev.14"
                  impactSummary="压缩并行测试链路，项目总工期提前 2.5 个工作日。"
                  status={proposalStatus}
                  changes={[
                    { op: 'add', summary: '新增「安全红队并行回归」任务（2d）' },
                    { op: 'update', summary: '调整「后端灰度发布」前置依赖至 M2' },
                    { op: 'milestone', summary: '里程碑「正式上线」提前至 12/22' },
                    { op: 'delete', summary: '移除冗余手工核对节点' },
                  ]}
                  onApply={() => setProposalStatus('applied')}
                  onReject={() => setProposalStatus('rejected')}
                  onRegenerate={() => setProposalStatus('pending')}
                />
              )}

              {proposalStatus !== 'pending' && !settingsOpen && (
                <div className="flex gap-1.5">
                  <Button size="sm" variant="ghost" onClick={() => setProposalStatus('pending')}>重置为待确认</Button>
                  <Button size="sm" variant="ghost" onClick={() => setProposalStatus('expired')}>模拟过期态</Button>
                </div>
              )}
            </div>
          </DemoBox>

          <DemoBox
            title="QuotaPromptCard (402 闭环) & ErrorBoundary"
            description="左/上方为非阻塞积分引导浮卡（社区版自动静默），下方为带异常详情展开与重试的错误边界。"
            code={`<QuotaPromptCard open={open} message="..." onRecharge={...} onConfigureByok={...} />\n<ErrorBoundary><Canvas /></ErrorBoundary>`}
          >
            <div className="space-y-4">
              {quotaOpen ? (
                <QuotaPromptCard
                  open={quotaOpen}
                  message="当前可用 Tokeny 积分已不足以完成本次高精模型调用，您的本地草稿已完整保留。"
                  onRecharge={() => toast.push({ tone: 'brand', title: '跳转 Tokeny 积分中心' })}
                  onConfigureByok={() => toast.push({ tone: 'info', title: '已打开 BYOK 配置' })}
                  onSwitchOffline={() => toast.push({ tone: 'info', title: '已切换至离线规则模式' })}
                  onClose={() => setQuotaOpen(false)}
                />
              ) : (
                <Button size="sm" variant="secondary" onClick={() => setQuotaOpen(true)}>
                  重新弹出 402 积分引导卡
                </Button>
              )}

              <ErrorBoundary onReset={() => setShouldThrow(false)}>
                <CrashChild shouldThrow={shouldThrow} />
                <div className="mt-2.5 flex justify-center">
                  <Button size="sm" variant="danger" onClick={() => setShouldThrow(true)}>
                    模拟渲染崩溃
                  </Button>
                </div>
              </ErrorBoundary>
            </div>
          </DemoBox>

          <DemoBox
            fullWidth
            title="AiPromptBar 一句话 AI 快速生成栏（SM / MD / LG 等距内嵌按钮）"
            description="严格对齐 32 / 36 / 42px 三档控件高度，内嵌提交按钮上/右/下三边保持 3px/4px 精准等距。"
            code={`<AiPromptBar size="md" placeholder="一句话描述架构或流程，回车由 AI 生成..." actionLabel="AI 生成" onSubmit={handleSubmit} />`}
          >
            <div className="space-y-3">
              <AiPromptBar
                size="sm"
                placeholder="SM 32px：紧凑工具栏内嵌 AI 提示词..."
                onSubmit={(val) => toast.push({ tone: 'brand', title: `SM 提交：${val || '（空输入）'}` })}
              />
              <AiPromptBar
                size="md"
                placeholder="MD 36px：一句话描述架构或流程，回车由 AI 生成..."
                onSubmit={(val) => toast.push({ tone: 'brand', title: `MD 提交：${val || '（空输入）'}` })}
              />
              <AiPromptBar
                size="lg"
                placeholder="LG 42px：首屏 Hero 或大卡片 AI 入口..."
                onSubmit={(val) => toast.push({ tone: 'brand', title: `LG 提交：${val || '（空输入）'}` })}
              />
            </div>
          </DemoBox>
        </div>
      );

    case 'adaptive-shell': {
      const simWidths = { phone: 390, embed: 460, tablet: 720, desktop: 1020 } as const;
      const simClasses = { phone: 'compact', embed: 'compact', tablet: 'medium', desktop: 'expanded' } as const;
      const w = simWidths[simViewport];
      const wc = simClasses[simViewport];
      const navItems = [
        { id: 'all', group: '工作区', label: '全部项目', shortLabel: '项目', icon: <FolderKanban className="h-4 w-4" />, badge: 6 },
        { id: 'templates', group: '工作区', label: '模板中心', shortLabel: '模板', icon: <LayoutTemplate className="h-4 w-4" />, badge: 114 },
        { id: 'risk', group: '工作区', label: '待评审变更', shortLabel: '评审', icon: <AlertCircle className="h-4 w-4" />, badge: 3, badgeTone: 'danger' as const },
        { id: 'team', group: '工作区', label: '团队协作', shortLabel: '团队', icon: <Users className="h-4 w-4" /> },
        { id: 'settings', group: '管理与工具', label: '空间设置', shortLabel: '设置', icon: <Sparkles className="h-4 w-4" /> },
        {
          id: 'apikeys',
          group: '管理与工具',
          label: 'API 密钥',
          shortLabel: '密钥',
          icon: <KeyRound className="h-4 w-4" />,
          onClick: () =>
            toast.push({
              tone: 'info',
              title: '动作型导航项已触发',
              description: '打开 API 密钥弹窗，不改变当前主视图 activeId。',
            }),
        },
      ];
      const activeNavTitle = navItems.find((item) => item.id === simNav)?.label ?? '全部项目';

      return (
        <div className="grid grid-cols-1 gap-5">
          <DemoBox
            fullWidth
            title="Android Material 3 多尺寸自适应模拟器（Compact / Medium / Expanded）"
            description="支持分组导航、99+ 与语义色角标、超 5 项底栏自动“更多”抽屉、动作型导航回调、桌面侧栏折叠（240px ↔ 76px）及 NavigationRail 底部空间切换器。"
            code={`<AdaptiveNavigationShell
  collapsible
  items={navItems}
  activeId={activeId}
  onChange={setActiveId}
  onCreate={handleCreate}
  compactCreatePlacement="${compactCreate}"
  railFooter={<SpaceSwitcher compact spaces={spaces} activeId={activeSpace} onSelect={setActiveSpace} />}
  sidebarFooter={({ closeDrawer }) => <SpaceSwitcher spaces={spaces} activeId={activeSpace} onSelect={(id) => { setActiveSpace(id); closeDrawer(); }} />}
>...</AdaptiveNavigationShell>`}
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Segmented
                  size="sm"
                  value={simViewport}
                  onValueChange={(v) => setSimViewport(v as typeof simViewport)}
                  options={[
                    { value: 'phone', label: '手机 390px (Compact)' },
                    { value: 'embed', label: 'Tokeny 嵌入 460px' },
                    { value: 'tablet', label: '平板 720px (Medium)' },
                    { value: 'desktop', label: '桌面 1020px (Expanded)' },
                  ]}
                />
                <div className="flex flex-wrap items-center gap-2">
                  {wc === 'compact' && (
                    <Segmented
                      size="sm"
                      value={compactCreate}
                      onValueChange={(v) => setCompactCreate(v as 'fab' | 'topbar')}
                      options={[
                        { value: 'fab', label: '悬浮 FAB' },
                        { value: 'topbar', label: '顶栏新建' },
                      ]}
                    />
                  )}
                  <Button size="sm" variant="secondary" onClick={() => setSheetOpen(true)}>
                    打开 BottomSheet
                  </Button>
                  <Button size="sm" variant="soft" onClick={() => setAdaptiveSheetOpen(true)}>
                    打开 AdaptiveSheet
                  </Button>
                </div>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-dashed border-line-strong bg-subtle/50 p-4 tk-scrollbar">
                <div
                  style={{ width: w, height: 540 }}
                  className="mx-auto shrink-0 overflow-hidden rounded-2xl border border-line shadow-tk-md transition-all duration-300"
                >
                  <ThemeProvider viewportOverride={wc} className="h-full w-full">
                    <AdaptiveNavigationShell
                      forceWidthClass={wc}
                      collapsible
                      compactCreatePlacement={compactCreate}
                      brand={
                        <div className="flex items-center gap-2">
                          <TokenyLogoMark size={22} />
                          <span className="text-[13.5px] font-bold text-fg">绘界</span>
                        </div>
                      }
                      compactBrand={<TokenyLogoMark size={22} />}
                      items={navItems}
                      activeId={simNav}
                      onChange={setSimNav}
                      createLabel="新建图表"
                      onCreate={() => toast.push({ tone: 'brand', title: `在 ${wc} 模式下触发新建` })}
                      railFooter={
                        <SpaceSwitcher
                          compact
                          spaces={spaces}
                          activeId={activeSpace}
                          onSelect={(spaceId) => {
                            setActiveSpace(spaceId);
                            toast.push({ tone: 'info', title: '已切换当前空间' });
                          }}
                        />
                      }
                      sidebarFooter={({ closeDrawer }) => (
                        <div className="p-2">
                          <SpaceSwitcher
                            spaces={spaces}
                            activeId={activeSpace}
                            onSelect={(spaceId) => {
                              setActiveSpace(spaceId);
                              closeDrawer();
                              toast.push({ tone: 'info', title: '已切换当前空间' });
                            }}
                          />
                        </div>
                      )}
                      topbarLeft={<span className="truncate text-sm font-semibold text-fg">{activeNavTitle}</span>}
                      topbarRight={<Badge size="sm" tone="brand">{wc.toUpperCase()}</Badge>}
                    >
                      <div className="space-y-3 p-3.5">
                        <AiPromptBar
                          size="md"
                          placeholder="一句话描述架构或流程..."
                          onSubmit={(v) => toast.push({ tone: 'brand', title: `AI 生成：${v || '示例架构'}` })}
                        />
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {[
                            '云原生微服务拓扑',
                            '支付核心链路图',
                            '双活灾备方案',
                            'AI Agent 编排',
                            '多端同步架构',
                            '权限审批状态机',
                          ].map((name) => (
                            <div key={name} className="rounded-xl border border-line bg-surface p-3">
                              <div className="text-xs font-semibold text-fg">{name}</div>
                              <div className="mt-1 text-[11px] text-fg-muted">自适应布局 · 底部安全留白</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </AdaptiveNavigationShell>
                  </ThemeProvider>
                </div>
              </div>

              <BottomSheet
                open={sheetOpen}
                onOpenChange={setSheetOpen}
                height={sheetHeight}
                title="新建画布类型"
                description="整条标题区皆可 1:1 跟手下拉关闭（支持快滑速度判定），并可切换三档高度预设。"
                headerExtra={
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setSheetHeight('auto');
                      toast.push({ tone: 'neutral', title: '已重置为默认高度' });
                    }}
                  >
                    重置
                  </Button>
                }
                footer={
                  <Button variant="secondary" size="sm" onClick={() => setSheetOpen(false)}>
                    关闭
                  </Button>
                }
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-subtle/60 px-3 py-2">
                    <span className="text-xs font-medium text-fg-secondary">高度预设</span>
                    <Segmented
                      size="sm"
                      value={sheetHeight}
                      onValueChange={(v) => setSheetHeight(v as BottomSheetHeight)}
                      options={[
                        { value: 'auto', label: '自适应' },
                        { value: 'half', label: '半屏' },
                        { value: 'full', label: '全屏' },
                      ]}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {['架构流程图', '手绘草图', 'XMind 思维导图', '自由协作白板'].map((item) => (
                      <Button
                        key={item}
                        variant="secondary"
                        size="md"
                        onClick={() => {
                          setSheetOpen(false);
                          toast.push({ tone: 'success', title: `已选择：${item}` });
                        }}
                      >
                        {item}
                      </Button>
                    ))}
                  </div>
                </div>
              </BottomSheet>

              <AdaptiveSheet
                open={adaptiveSheetOpen}
                onOpenChange={setAdaptiveSheetOpen}
                presentation={wc === 'compact' ? 'sheet' : 'dialog'}
                title="自适应操作面板"
                description="跟随模拟器视口切换：手机/嵌入态以 BottomSheet 底部滑出，平板/桌面态以 Dialog 居中弹出。"
                headerExtra={
                  <Badge size="sm" tone={wc === 'compact' ? 'brand' : 'info'}>
                    {wc === 'compact' ? 'BottomSheet 形态' : 'Dialog 形态'}
                  </Badge>
                }
                footer={
                  <Button variant="primary" size="sm" onClick={() => setAdaptiveSheetOpen(false)}>
                    确认
                  </Button>
                }
              >
                <p className="text-xs leading-relaxed text-fg-secondary">
                  无需为手机、平板和桌面端维护两套弹窗代码。通过默认自动感知或显式 presentation 覆写，一套组件即可统一透传 headerExtra、tone、height 与 dismissible 能力。
                </p>
              </AdaptiveSheet>
            </div>
          </DemoBox>
        </div>
      );
    }

    case 'theme-system':
    case 'ai-embedded':
    case 'ai-generative-ui':
      return <AiNativeDemoSection id={id} />;

    default:
      return null;
  }
}
