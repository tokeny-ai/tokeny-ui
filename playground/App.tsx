import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Menu,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import {
  Badge,
  BRAND_PRESETS,
  Breadcrumb,
  Button,
  CommandPalette,
  IconButton,
  Segmented,
  ThemeProvider,
  ToastProvider,
  TokenyLogoMark,
  type Size,
  type ThemeMode,
} from '../src';
import { COMPONENTS, getComponentById, GROUPS, type ComponentMeta } from './catalog';
import { ComponentDetailDemos } from './demos';
import { ComponentMiniPreview } from './previews';
import { IntegrationScenesPage } from './scenes';

type PageRoute =
  | { kind: 'overview' }
  | { kind: 'scenes' }
  | { kind: 'changelog' }
  | { kind: 'tokens' }
  | { kind: 'component'; id: string };

function parseHashRoute(): PageRoute {
  if (typeof window === 'undefined') return { kind: 'overview' };
  const h = window.location.hash.replace(/^#\/?/, '');
  if (h === 'scenes') return { kind: 'scenes' };
  if (h === 'changelog') return { kind: 'changelog' };
  if (h === 'tokens') return { kind: 'tokens' };
  if (h.startsWith('components/')) {
    const id = h.slice('components/'.length);
    if (getComponentById(id)) return { kind: 'component', id };
  }
  return { kind: 'overview' };
}

function routeToHash(route: PageRoute): string {
  if (route.kind === 'scenes') return '#/scenes';
  if (route.kind === 'changelog') return '#/changelog';
  if (route.kind === 'tokens') return '#/tokens';
  if (route.kind === 'component') return `#/components/${route.id}`;
  return '#/overview';
}

function DocsApp({
  theme,
  setTheme,
  globalSize,
  setGlobalSize,
  brandKey,
  setBrandKey,
}: {
  theme: ThemeMode;
  setTheme: (next: ThemeMode) => void;
  globalSize: Size;
  setGlobalSize: (next: Size) => void;
  brandKey: keyof typeof BRAND_PRESETS;
  setBrandKey: (next: keyof typeof BRAND_PRESETS) => void;
}) {
  const [route, setRoute] = useState<PageRoute>(parseHashRoute);
  const [overviewQuery, setOverviewQuery] = useState('');
  const [commandOpen, setCommandOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copiedImport, setCopiedImport] = useState(false);

  const navigate = (next: PageRoute) => {
    setRoute(next);
    setSidebarOpen(false);
    const targetHash = routeToHash(next);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  useEffect(() => {
    const onHashChange = () => setRoute(parseHashRoute());
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((o) => !o);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const groupedOverview = useMemo(() => {
    const q = overviewQuery.trim().toLowerCase();
    return GROUPS.map((group) => {
      const items = COMPONENTS.filter((c) => {
        if (c.group !== group) return false;
        if (!q) return true;
        return `${c.name} ${c.zh} ${c.summary} ${c.keywords.join(' ')} ${c.group}`
          .toLowerCase()
          .includes(q);
      });
      return { group, items };
    }).filter((entry) => entry.items.length > 0);
  }, [overviewQuery]);

  const commandItems = useMemo(
    () => [
      {
        id: 'overview',
        label: '组件总览',
        description: `浏览全部 ${COMPONENTS.length} 个 Tokeny UI 组件卡片`,
        group: '导航',
        onSelect: () => navigate({ kind: 'overview' }),
      },
      {
        id: 'scenes',
        label: '集成场景实验室',
        description: '4 套真实业务高密度组合页，校验对齐/溢出/Portal/双主题',
        group: '导航',
        onSelect: () => navigate({ kind: 'scenes' }),
      },
      {
        id: 'tokens',
        label: '设计令牌',
        description: '查看颜色、尺寸阶梯与黑白双主题规范',
        group: '导航',
        onSelect: () => navigate({ kind: 'tokens' }),
      },
      ...COMPONENTS.map((c) => ({
        id: c.id,
        label: `${c.name} ${c.zh}`,
        description: c.summary,
        group: c.group,
        onSelect: () => navigate({ kind: 'component', id: c.id }),
      })),
    ],
    [],
  );

  const activeComponent: ComponentMeta | undefined =
    route.kind === 'component' ? getComponentById(route.id) : undefined;
  const activeIndex = activeComponent
    ? COMPONENTS.findIndex((c) => c.id === activeComponent.id)
    : -1;
  const prevComp = activeIndex > 0 ? COMPONENTS[activeIndex - 1] : undefined;
  const nextComp =
    activeIndex >= 0 && activeIndex < COMPONENTS.length - 1
      ? COMPONENTS[activeIndex + 1]
      : undefined;

  return (
    <div className="min-h-screen bg-canvas text-fg">
      {/* Precision Studio 64px Top Header */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-line bg-surface/85 px-4 backdrop-blur-xl lg:px-8">
        <div className="flex items-center gap-3">
          <IconButton
            label="打开组件导航"
            size="sm"
            className="lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={18} />
          </IconButton>

          <button
            type="button"
            onClick={() => navigate({ kind: 'overview' })}
            className="flex items-center gap-2.5 text-left"
          >
            <TokenyLogoMark size={30} />
            <div className="leading-none">
              <span className="block text-[16px] font-extrabold tracking-tight text-fg">Tokeny UI</span>
              <span className="mt-0.5 block font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-fg-dim">
                Precision Studio
              </span>
            </div>
          </button>

          {/* Subtle center-left search trigger like AntD */}
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="ml-4 hidden h-9 w-60 items-center gap-2 rounded-lg px-3 text-left text-[13px] text-fg-dim transition hover:bg-muted/70 hover:text-fg-secondary md:flex"
          >
            <Search size={14} className="shrink-0" />
            <span className="flex-1 truncate">输入关键字搜索...</span>
            <kbd className="rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-[10px]">
              ⌘K
            </kbd>
          </button>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          {/* Top nav tabs with AntD active bottom indicator */}
          <nav className="mr-2 hidden h-16 items-center gap-1 md:flex" aria-label="文档主导航">
            {[
              { id: 'overview', label: '组件', active: route.kind === 'overview' || route.kind === 'component', onClick: () => navigate({ kind: 'overview' }) },
              { id: 'scenes', label: '集成场景', active: route.kind === 'scenes', onClick: () => navigate({ kind: 'scenes' }) },
              { id: 'tokens', label: '设计令牌', active: route.kind === 'tokens', onClick: () => navigate({ kind: 'tokens' }) },
              { id: 'changelog', label: '更新日志', active: route.kind === 'changelog', onClick: () => navigate({ kind: 'changelog' }) },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className={`relative flex h-full items-center px-3.5 text-[13.5px] font-medium transition-colors ${
                  item.active ? 'font-semibold text-brand' : 'text-fg-secondary hover:text-fg'
                }`}
              >
                <span>{item.label}</span>
                {item.active && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-brand" />
                )}
              </button>
            ))}
          </nav>

          {/* Global Size Pill */}
          <div className="hidden xl:block">
            <Segmented
              size="sm"
              value={globalSize}
              onValueChange={(v) => setGlobalSize(v as Size)}
              options={[
                { value: 'sm', label: 'SM' },
                { value: 'md', label: 'MD' },
                { value: 'lg', label: 'LG' },
              ]}
            />
          </div>

          {/* Brand Color Picker */}
          <div className="hidden items-center gap-1.5 rounded-xl border border-line bg-subtle/80 px-2.5 py-1.5 shadow-tk-inset sm:flex">
            {(Object.keys(BRAND_PRESETS) as Array<keyof typeof BRAND_PRESETS>).map((key) => (
              <button
                key={key}
                type="button"
                title={BRAND_PRESETS[key].label}
                aria-label={`品牌色 ${BRAND_PRESETS[key].label}`}
                onClick={() => setBrandKey(key)}
                style={{ backgroundColor: `rgb(${BRAND_PRESETS[key].brand})` }}
                className={`h-3.5 w-3.5 rounded-full transition-transform ${
                  brandKey === key
                    ? 'scale-115 ring-2 ring-fg/45 ring-offset-2 ring-offset-surface'
                    : 'opacity-65 hover:scale-105 hover:opacity-100'
                }`}
              />
            ))}
          </div>

          {/* Version pill */}
          <span className="hidden h-8 items-center gap-1.5 rounded-lg border border-brand-border/80 bg-brand-soft/65 px-2.5 font-mono text-xs font-semibold text-brand-hover dark:border-brand/35 dark:bg-brand/15 dark:text-indigo-200 lg:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            v1.0.0
          </span>

          {/* Light / Dark Toggle */}
          <IconButton
            label={`切换到${theme === 'dark' ? '浅色' : '深色'}主题`}
            variant="secondary"
            size="sm"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </IconButton>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1600px]">
        {/* Mobile Backdrop */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-[1px] lg:hidden"
          />
        )}

        {/* AntD-style Left Navigation Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-[264px] shrink-0 flex-col border-r border-line bg-surface transition-transform duration-200 lg:sticky lg:top-16 lg:z-10 lg:h-[calc(100vh-4rem)] lg:translate-x-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <nav
            aria-label="组件文档侧栏"
            className="flex-1 overflow-y-auto px-3 py-4 tk-scrollbar"
          >
            {/* Top fixed links */}
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => navigate({ kind: 'overview' })}
                className={`flex h-10 w-full items-center justify-between rounded-lg px-3.5 text-[13.5px] transition-colors ${
                  route.kind === 'overview'
                    ? 'bg-brand-soft font-semibold text-brand dark:bg-brand/20 dark:text-indigo-200'
                    : 'font-medium text-fg-secondary hover:bg-muted/70 hover:text-fg'
                }`}
              >
                <span>组件总览</span>
              </button>

              <button
                type="button"
                onClick={() => navigate({ kind: 'scenes' })}
                className={`flex h-10 w-full items-center justify-between rounded-lg px-3.5 text-[13.5px] transition-colors ${
                  route.kind === 'scenes'
                    ? 'bg-brand-soft font-semibold text-brand dark:bg-brand/20 dark:text-indigo-200'
                    : 'font-medium text-fg-secondary hover:bg-muted/70 hover:text-fg'
                }`}
              >
                <span>集成场景</span>
                <span className="rounded bg-brand-soft px-1.5 py-0.5 font-mono text-[10px] font-bold text-brand dark:bg-brand/25 dark:text-indigo-200">
                  4 场景
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate({ kind: 'changelog' })}
                className={`flex h-10 w-full items-center justify-between rounded-lg px-3.5 text-[13.5px] transition-colors ${
                  route.kind === 'changelog'
                    ? 'bg-brand-soft font-semibold text-brand dark:bg-brand/20 dark:text-indigo-200'
                    : 'font-medium text-fg-secondary hover:bg-muted/70 hover:text-fg'
                }`}
              >
                <span>更新日志</span>
                <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                  v1.0.0
                </span>
              </button>
            </div>

            {/* Grouped Bilingual Component Links */}
            <div className="mt-5 space-y-5">
              {GROUPS.map((group) => {
                const items = COMPONENTS.filter((c) => c.group === group);
                return (
                  <div key={group}>
                    <div className="mx-3.5 mb-2 border-b border-line pb-2 text-xs font-medium text-fg-dim">
                      {group}
                    </div>
                    <div className="space-y-0.5">
                      {items.map((comp) => {
                        const active = route.kind === 'component' && route.id === comp.id;
                        return (
                          <button
                            key={comp.id}
                            type="button"
                            onClick={() => navigate({ kind: 'component', id: comp.id })}
                            className={`flex h-10 w-full items-center justify-between gap-2 rounded-lg px-3.5 text-left transition-colors ${
                              active
                                ? 'bg-brand-soft font-semibold text-brand dark:bg-brand/20 dark:text-indigo-200'
                                : 'text-fg-secondary hover:bg-muted/70 hover:text-fg'
                            }`}
                          >
                            <span className="flex min-w-0 items-baseline gap-1.5 truncate">
                              <span className="truncate text-[13.5px]">{comp.name}</span>
                              <span
                                className={`truncate text-xs ${
                                  active ? 'text-brand/80 dark:text-indigo-200/80' : 'text-fg-dim'
                                }`}
                              >
                                {comp.zh}
                              </span>
                            </span>
                            {comp.badge && (
                              <span className="shrink-0 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                                {comp.badge}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </nav>
        </aside>

        {/* Main Content View */}
        <main className="min-w-0 flex-1 px-6 py-8 sm:px-10 lg:px-14">
          {/* VIEW 0: Real-world Integration Test Scenes */}
          {route.kind === 'scenes' && <IntegrationScenesPage />}

          {/* VIEW 1: Tokeny Precision Studio Overview */}
          {route.kind === 'overview' && (
            <div className="mx-auto max-w-[1180px] space-y-10">
              {/* Signature Precision Studio Hero */}
              <div className="tk-surface tk-brand-glow relative overflow-hidden rounded-3xl p-7 sm:p-9">
                <div className="tk-dot-grid pointer-events-none absolute inset-0 opacity-60" />
                <div className="relative z-10 flex flex-col gap-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 rounded-full border border-brand-border/80 bg-brand-soft/80 px-3 py-1 text-[11px] font-bold tracking-wide text-brand-hover dark:border-brand/40 dark:bg-brand/20 dark:text-indigo-200">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                      TOKENY PRECISION STUDIO · v1.0
                    </div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-fg-muted">
                      <span className="rounded-md border border-line bg-surface/90 px-2 py-1">
                        {COMPONENTS.length} 个独立组件页
                      </span>
                      <span className="rounded-md border border-line bg-surface/90 px-2 py-1">
                        色板：{BRAND_PRESETS[brandKey].label}
                      </span>
                      <span className="rounded-md border border-line bg-surface/90 px-2 py-1 uppercase">
                        高度：{globalSize}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h1 className="text-[32px] font-extrabold tracking-tight text-fg sm:text-[36px]">
                      组件总览
                    </h1>
                    <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-fg-secondary">
                      <code className="mr-1.5 rounded-md border border-line bg-surface px-1.5 py-0.5 font-mono text-xs font-semibold text-brand">
                        @tokeny/ui
                      </code>
                      采用暖瓷白 / 黑曜石双主题、顶部微雕倒角高光、Portal 零裁切浮层与统一 32/36/42px 精工高度阶梯，面向绘界 DiagramForge、墨格 InkGrid、序格 PhaseGrid 与光格 LumaGrid。
                    </p>
                  </div>

                  {/* Precision Search Bar */}
                  <div className="flex items-center gap-3 rounded-2xl border border-line-strong bg-surface/95 px-4 py-3 shadow-tk-xs transition-all focus-within:border-brand focus-within:ring-[3px] focus-within:ring-brand/15">
                    <Search size={18} className="shrink-0 text-fg-muted" />
                    <input
                      value={overviewQuery}
                      onChange={(event) => setOverviewQuery(event.target.value)}
                      placeholder={`搜索全部 ${COMPONENTS.length} 个组件（如：Splitter、ColorPicker、DataTable、AI...）`}
                      aria-label="搜索组件"
                      className="w-full bg-transparent text-[15px] text-fg outline-none placeholder:text-fg-dim"
                    />
                    {overviewQuery ? (
                      <button
                        type="button"
                        onClick={() => setOverviewQuery('')}
                        className="rounded-md bg-muted px-2 py-1 text-xs font-semibold text-fg-secondary hover:text-fg"
                      >
                        清空
                      </button>
                    ) : (
                      <kbd className="hidden rounded-md border border-line-strong bg-subtle px-2 py-0.5 font-mono text-[11px] text-fg-muted sm:inline-block">
                        ⌘K
                      </kbd>
                    )}
                  </div>
                </div>
              </div>

              {groupedOverview.length === 0 ? (
                <div className="py-20 text-center text-sm text-fg-muted">
                  没有找到与「{overviewQuery}」匹配的组件
                </div>
              ) : (
                <div className="space-y-10">
                  {groupedOverview.map(({ group, items }) => (
                    <section key={group} className="space-y-4">
                      <div className="flex items-center justify-between gap-2.5 border-b border-line pb-2.5">
                        <div className="flex items-center gap-2.5">
                          <h2 className="text-lg font-extrabold tracking-tight text-fg">{group}</h2>
                          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-line bg-surface px-1.5 font-mono text-[11px] font-bold tabular-nums text-fg-muted shadow-tk-xs">
                            {items.length}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {items.map((comp) => (
                          <button
                            key={comp.id}
                            type="button"
                            onClick={() => navigate({ kind: 'component', id: comp.id })}
                            className="tk-surface group flex flex-col overflow-hidden rounded-2xl text-left transition-all duration-200 hover:-translate-y-1 hover:border-brand/55 hover:shadow-tk-md dark:hover:shadow-tk-dark-md"
                          >
                            <div className="flex h-11 items-center justify-between gap-2 border-b border-line px-4">
                              <span className="truncate text-[13.5px] font-bold tracking-tight text-fg transition-colors group-hover:text-brand">
                                {comp.name}{' '}
                                <span className="font-normal text-fg-muted">{comp.zh}</span>
                              </span>
                              <span className="flex shrink-0 items-center gap-1.5">
                                {comp.badge && (
                                  <span className="rounded-md bg-brand px-1.5 py-0.5 font-mono text-[9.5px] font-bold tracking-wide text-white shadow-tk-brand">
                                    {comp.badge}
                                  </span>
                                )}
                                <ArrowRight
                                  size={13}
                                  className="-translate-x-1 text-brand opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100"
                                />
                              </span>
                            </div>

                            <div className="tk-dot-grid flex h-[156px] items-center justify-center bg-subtle/50 p-4 transition-colors group-hover:bg-brand-soft/20 dark:group-hover:bg-brand/5">
                              <ComponentMiniPreview id={comp.id} />
                            </div>
                          </button>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* VIEW 2: Individual Component Detail Page */}
          {route.kind === 'component' && activeComponent && (
            <div className="mx-auto max-w-[1120px] space-y-8">
              <div className="space-y-4 border-b border-line pb-6">
                <Breadcrumb
                  items={[
                    { label: '组件总览', onClick: () => navigate({ kind: 'overview' }) },
                    { label: activeComponent.group, onClick: () => navigate({ kind: 'overview' }) },
                    { label: `${activeComponent.name} ${activeComponent.zh}` },
                  ]}
                />

                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-[28px] font-bold tracking-tight text-fg">
                    {activeComponent.name}{' '}
                    <span className="font-semibold text-fg-secondary">{activeComponent.zh}</span>
                  </h1>
                  {activeComponent.badge && (
                    <Badge tone={activeComponent.badgeTone ?? 'brand'}>{activeComponent.badge}</Badge>
                  )}
                </div>

                <p className="max-w-3xl text-sm leading-relaxed text-fg-secondary">
                  {activeComponent.summary}
                </p>

                {/* One-click import snippet */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-subtle px-4 py-2.5">
                  <code className="font-mono text-xs text-fg">
                    {`import { ${activeComponent.imports.join(', ')} } from '@tokeny/ui';`}
                  </code>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(
                        `import { ${activeComponent.imports.join(', ')} } from '@tokeny/ui';`,
                      );
                      setCopiedImport(true);
                      window.setTimeout(() => setCopiedImport(false), 1600);
                    }}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold text-fg-muted transition hover:bg-muted hover:text-fg"
                  >
                    {copiedImport ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                    <span>{copiedImport ? '已复制' : '复制导入'}</span>
                  </button>
                </div>
              </div>

              {/* Interactive Demos */}
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-fg">代码演示</h2>
                <ComponentDetailDemos id={activeComponent.id} />
              </div>

              {/* API Props Table */}
              {activeComponent.props.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h2 className="text-lg font-bold text-fg">API</h2>
                  <div className="overflow-x-auto rounded-xl border border-line bg-surface">
                    <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-line bg-subtle text-xs font-semibold text-fg-muted">
                          <th className="px-4 py-3">参数</th>
                          <th className="px-4 py-3">说明</th>
                          <th className="px-4 py-3">类型</th>
                          <th className="px-4 py-3">默认值</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {activeComponent.props.map((p) => (
                          <tr key={p.name} className="hover:bg-subtle/60">
                            <td className="px-4 py-3 font-mono text-xs font-semibold text-fg">{p.name}</td>
                            <td className="px-4 py-3 text-fg-secondary">{p.desc}</td>
                            <td className="px-4 py-3 font-mono text-xs text-brand">{p.type}</td>
                            <td className="px-4 py-3 font-mono text-xs text-fg-muted">{p.defaultVal ?? '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Prev / Next Navigation */}
              <div className="flex items-center justify-between gap-4 border-t border-line pt-6">
                {prevComp ? (
                  <Button
                    variant="ghost"
                    leadingIcon={<ArrowLeft size={14} />}
                    onClick={() => navigate({ kind: 'component', id: prevComp.id })}
                  >
                    {prevComp.name} {prevComp.zh}
                  </Button>
                ) : (
                  <Button
                    variant="ghost"
                    leadingIcon={<ArrowLeft size={14} />}
                    onClick={() => navigate({ kind: 'overview' })}
                  >
                    返回组件总览
                  </Button>
                )}

                {nextComp && (
                  <Button
                    variant="ghost"
                    trailingIcon={<ArrowRight size={14} />}
                    onClick={() => navigate({ kind: 'component', id: nextComp.id })}
                  >
                    {nextComp.name} {nextComp.zh}
                  </Button>
                )}
              </div>
            </div>
          )}

          {/* VIEW 3: Design Tokens */}
          {route.kind === 'tokens' && (
            <div className="mx-auto max-w-[1000px] space-y-8">
              <div>
                <h1 className="text-[28px] font-bold tracking-tight text-fg">设计令牌</h1>
                <p className="mt-2 text-sm text-fg-secondary">
                  所有颜色与层级均通过 Tailwind CSS 语义 RGB 变量注入，支持一键切换 Light / Dark 与 5 套品牌色。
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { name: 'bg-brand', desc: '主品牌强调色', cls: 'bg-brand text-white' },
                  { name: 'bg-brand-soft', desc: '品牌浅底高亮色', cls: 'bg-brand-soft text-brand-hover dark:bg-brand/20 dark:text-indigo-200' },
                  { name: 'bg-canvas', desc: '应用底布背景色', cls: 'bg-canvas text-fg border border-line' },
                  { name: 'bg-surface', desc: '卡片与表单表面', cls: 'bg-surface text-fg border border-line' },
                  { name: 'bg-subtle', desc: '表头与次级区域', cls: 'bg-subtle text-fg border border-line' },
                  { name: 'bg-muted', desc: '悬浮与禁用填充', cls: 'bg-muted text-fg border border-line' },
                ].map((tok) => (
                  <div key={tok.name} className="overflow-hidden rounded-xl border border-line bg-surface">
                    <div className={`flex h-20 items-end p-3 font-mono text-xs font-semibold ${tok.cls}`}>
                      {tok.name}
                    </div>
                    <div className="px-3.5 py-2.5 text-xs text-fg-muted">{tok.desc}</div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-line bg-surface p-5">
                <h2 className="text-base font-bold text-fg">统一控件高度阶梯</h2>
                <div className="mt-4 flex flex-wrap items-end gap-6">
                  {[
                    { size: 'SM', px: '32px', cls: 'h-8 w-28' },
                    { size: 'MD', px: '36px', cls: 'h-9 w-28' },
                    { size: 'LG', px: '42px', cls: 'h-[42px] w-28' },
                  ].map((s) => (
                    <div key={s.size} className="space-y-1.5">
                      <div className={`flex items-center justify-center rounded-lg bg-brand font-mono text-xs font-bold text-white ${s.cls}`}>
                        {s.size} · {s.px}
                      </div>
                      <div className="text-center text-xs text-fg-muted">Button / Input / Select / Picker</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* VIEW 4: Changelog */}
          {route.kind === 'changelog' && (
            <div className="mx-auto max-w-[900px] space-y-6">
              <div>
                <h1 className="text-[28px] font-bold tracking-tight text-fg">更新日志</h1>
                <p className="mt-2 text-sm text-fg-secondary">
                  `@tokeny/ui` 遵循语义化版本规范，记录面向矩阵产品的架构与组件演进。
                </p>
              </div>
              <div className="tk-surface rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <h2 className="text-lg font-bold text-fg">v1.0.0</h2>
                  <Badge tone="brand" pulse>正式首发</Badge>
                  <span className="font-mono text-xs text-fg-dim">2026-12-12</span>
                </div>
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-fg-secondary">
                  <li>基于 React + TypeScript + Tailwind CSS + 语义化 RGB 令牌构建 <strong>Tokeny Precision Studio</strong> 视觉体系，提供暖瓷白 / 黑曜石双主题、5 套品牌色板与全局 SM (32px) / MD (36px) / LG (42px) 高度阶梯。</li>
                  <li>全部弹出浮层（Select / DatePicker / DateRangePicker / TimePicker / Popover / DropdownMenu / Tooltip / ContextMenu）采用 Portal 零裁切定位与四向防溢出翻转，并内置 <code>useEscapeStack</code> 优先级栈与方向感知动效。</li>
                  <li>内置 50 个独立组件模块与 4 大真实业务集成测试场景，覆盖企业级 <code>DataTable</code>（列宽拖拽、表头筛选、固定列、行内编辑、可展开行、CSV 导出、全屏）、多形态 <code>Pagination</code>、精工日历、编辑器与画布原语（<code>ZoomControlBar</code> / <code>EditorStatusBar</code> / <code>ProSlider</code> / <code>FindBar</code> / <code>ShortcutsModal</code> / <code>LayerTree</code>）、工作台卡片与拖拽看板（<code>ResourceCard</code> / <code>TemplateGallery</code> / <code>KanbanBoard</code>）。</li>
                  <li>提供完整 Tokeny 生态与 AI 套件：<code>SpaceSwitcher</code>、<code>SsoLoginGate</code>、<code>MemberPicker</code>、<code>InviteLinkPanel</code>、<code>NotificationCenter</code>、<code>AiPanel</code>、<code>AiImagePanel</code>、<code>AiCopilotHeader</code>、<code>AiProposalCard</code>、<code>AiSettingsDrawer</code>、<code>QuotaPromptCard</code> 与 <code>ErrorBoundary</code>。</li>
                </ul>
              </div>

            </div>
          )}
        </main>
      </div>

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} items={commandItems} />
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() =>
    typeof window !== 'undefined' && window.localStorage.getItem('tokeny-ui-theme') === 'dark'
      ? 'dark'
      : 'light',
  );
  const [globalSize, setGlobalSize] = useState<Size>('md');
  const [brandKey, setBrandKey] = useState<keyof typeof BRAND_PRESETS>('indigo');

  useEffect(() => {
    window.localStorage.setItem('tokeny-ui-theme', theme);
  }, [theme]);

  return (
    <ThemeProvider theme={theme} size={globalSize} brandPreset={brandKey} syncDocument>
      <ToastProvider>
        <DocsApp
          theme={theme}
          setTheme={setTheme}
          globalSize={globalSize}
          setGlobalSize={setGlobalSize}
          brandKey={brandKey}
          setBrandKey={setBrandKey}
        />
      </ToastProvider>
    </ThemeProvider>
  );
}
