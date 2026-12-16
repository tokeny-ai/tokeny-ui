import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Menu,
  Moon,
  Palette,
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
  RADIUS_PRESETS,
  SURFACE_PRESETS,
  ThemeCustomizer,
  ThemeEditor,
  ThemeProvider,
  ToastProvider,
  TokenyLogoMark,
  usePersistedTheme,
  useToast,
  type ThemeConfig,
} from '../src';
import { COMPONENTS, getComponentById, GROUPS, type ComponentMeta } from './catalog';
import { ComponentDetailDemos } from './demos';
import { ComponentMiniPreview } from './previews';
import { IntegrationScenesPage } from './scenes';

type PageRoute =
  | { kind: 'overview' }
  | { kind: 'scenes' }
  | { kind: 'changelog' }
  | { kind: 'theme' }
  | { kind: 'component'; id: string };

function parseHashRoute(): PageRoute {
  if (typeof window === 'undefined') return { kind: 'overview' };
  const h = window.location.hash.replace(/^#\/?/, '');
  if (h === 'scenes') return { kind: 'scenes' };
  if (h === 'changelog') return { kind: 'changelog' };
  if (h === 'theme' || h === 'tokens') return { kind: 'theme' };
  if (h.startsWith('components/')) {
    const id = h.slice('components/'.length);
    if (getComponentById(id)) return { kind: 'component', id };
  }
  return { kind: 'overview' };
}

function routeToHash(route: PageRoute): string {
  if (route.kind === 'scenes') return '#/scenes';
  if (route.kind === 'changelog') return '#/changelog';
  if (route.kind === 'theme') return '#/theme';
  if (route.kind === 'component') return `#/components/${route.id}`;
  return '#/overview';
}

function DocsApp({
  config,
  updateConfig,
}: {
  config: ThemeConfig;
  updateConfig: (patch: Partial<ThemeConfig>) => void;
}) {
  const toast = useToast();
  const [route, setRoute] = useState<PageRoute>(parseHashRoute);
  const [overviewQuery, setOverviewQuery] = useState('');
  const [commandOpen, setCommandOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [themeDrawerOpen, setThemeDrawerOpen] = useState(false);
  const [copiedImport, setCopiedImport] = useState(false);
  const theme = config.mode;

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
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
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
        label: '集成场景画廊',
        description: '8 大典型系统实景展示：前端官网、企业后台、复杂多步表单、AI 编辑器、敏捷看板、监控大屏与高密度表格',
        group: '导航',
        onSelect: () => navigate({ kind: 'scenes' }),
      },
      {
        id: 'theme',
        label: '主题编辑器',
        description: '可视化定制主题色、中性底色、圆角、控件高度与字体，并导出 JSON / CSS / TS 配置文件',
        group: '导航',
        onSelect: () => navigate({ kind: 'theme' }),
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
      {/* Clean 60px Top Header (Arco-inspired calm density) */}
      <header className="sticky top-0 z-30 flex h-[60px] items-center justify-between gap-4 border-b border-line bg-surface px-4 lg:px-7">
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
            <TokenyLogoMark size={26} />
            <span className="text-[16px] font-semibold tracking-tight text-fg">Tokeny UI</span>
          </button>

          {/* Filled-neutral search bar */}
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="ml-4 hidden h-8 w-56 items-center gap-2 rounded-lg bg-muted px-3 text-left text-[13px] text-fg-muted transition-colors hover:bg-line/70 hover:text-fg-secondary md:flex"
          >
            <Search size={14} className="shrink-0" />
            <span className="flex-1 truncate">搜索组件...</span>
            <kbd className="rounded bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-dim">
              ⌘K
            </kbd>
          </button>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Top nav links */}
          <nav className="mr-2 hidden h-[60px] items-center gap-1 md:flex" aria-label="文档主导航">
            {[
              { id: 'overview', label: '组件', active: route.kind === 'overview' || route.kind === 'component', onClick: () => navigate({ kind: 'overview' }) },
              { id: 'scenes', label: '集成场景', active: route.kind === 'scenes', onClick: () => navigate({ kind: 'scenes' }) },
              { id: 'theme', label: '主题编辑器', active: route.kind === 'theme', onClick: () => navigate({ kind: 'theme' }) },
              { id: 'changelog', label: '更新日志', active: route.kind === 'changelog', onClick: () => navigate({ kind: 'changelog' }) },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                data-testid={`top-nav-${item.id}`}
                onClick={item.onClick}
                className={`relative flex h-full shrink-0 items-center whitespace-nowrap px-3 text-[13.5px] transition-colors lg:px-3.5 ${
                  item.active ? 'font-medium text-brand-text' : 'font-normal text-fg-secondary hover:text-fg'
                }`}
              >
                <span>{item.label}</span>
                {item.active && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-brand" />
                )}
              </button>
            ))}
          </nav>

          {/* Quick Theme Customizer Drawer Trigger (hidden while already in full Theme Editor) */}
          {route.kind !== 'theme' && (
            <Button
              size="sm"
              variant="secondary"
              data-testid="open-theme-customizer"
              leadingIcon={<Palette size={13} />}
              onClick={() => setThemeDrawerOpen(true)}
            >
              <span className="hidden sm:inline">快捷配色</span>
            </Button>
          )}

          {/* Light / Dark Toggle */}
          <IconButton
            label={`切换到${theme === 'dark' ? '浅色' : '深色'}主题`}
            variant="secondary"
            size="sm"
            onClick={() => updateConfig({ mode: theme === 'dark' ? 'light' : 'dark' })}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </IconButton>
        </div>
      </header>

      <div className="flex w-full">
        {/* Mobile Backdrop */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/45 lg:hidden"
          />
        )}

        {/* Serene Left Navigation Sidebar (hidden on desktop in full-bleed Theme Editor & Integration Scenes) */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-[264px] shrink-0 flex-col border-r border-line bg-surface transition-transform duration-200 ${
            route.kind === 'theme' || route.kind === 'scenes'
              ? sidebarOpen
                ? 'translate-x-0'
                : '-translate-x-full'
              : `lg:sticky lg:top-[60px] lg:z-10 lg:h-[calc(100vh-60px)] lg:translate-x-0 ${
                  sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`
          }`}
        >
          <nav
            aria-label="组件文档侧栏"
            className="flex-1 overflow-y-auto px-3 py-4 tk-scrollbar"
          >
            {/* Top fixed links */}
            <div className="space-y-0.5">
              <button
                type="button"
                onClick={() => navigate({ kind: 'overview' })}
                className={`flex h-9 w-full items-center justify-between rounded-lg px-3 text-[13.5px] transition-colors ${
                  route.kind === 'overview'
                    ? 'bg-muted font-medium text-brand-text'
                    : 'font-normal text-fg-secondary hover:bg-subtle hover:text-fg'
                }`}
              >
                <span>组件总览</span>
              </button>

              <button
                type="button"
                onClick={() => navigate({ kind: 'scenes' })}
                className={`flex h-9 w-full items-center justify-between rounded-lg px-3 text-[13.5px] transition-colors ${
                  route.kind === 'scenes'
                    ? 'bg-muted font-medium text-brand-text'
                    : 'font-normal text-fg-secondary hover:bg-subtle hover:text-fg'
                }`}
              >
                <span>集成场景</span>
              </button>

              <button
                type="button"
                onClick={() => navigate({ kind: 'theme' })}
                className={`flex h-9 w-full items-center justify-between rounded-lg px-3 text-[13.5px] transition-colors ${
                  route.kind === 'theme'
                    ? 'bg-muted font-medium text-brand-text'
                    : 'font-normal text-fg-secondary hover:bg-subtle hover:text-fg'
                }`}
              >
                <span>主题编辑器</span>
              </button>

              <button
                type="button"
                onClick={() => navigate({ kind: 'changelog' })}
                className={`flex h-9 w-full items-center justify-between rounded-lg px-3 text-[13.5px] transition-colors ${
                  route.kind === 'changelog'
                    ? 'bg-muted font-medium text-brand-text'
                    : 'font-normal text-fg-secondary hover:bg-subtle hover:text-fg'
                }`}
              >
                <span>更新日志</span>
              </button>
            </div>

            {/* Grouped Bilingual Component Links */}
            <div className="mt-5 space-y-5">
              {GROUPS.map((group) => {
                const items = COMPONENTS.filter((c) => c.group === group);
                return (
                  <div key={group}>
                    <div className="px-3 pb-1.5 text-xs font-normal text-fg-dim">
                      {group}
                    </div>
                    <div className="space-y-0.5">
                      {items.map((comp) => {
                        const active = route.kind === 'component' && route.id === comp.id;
                        return (
                          <button
                            key={comp.id}
                            type="button"
                            title={`${comp.zh} ${comp.name}`}
                            onClick={() => navigate({ kind: 'component', id: comp.id })}
                            className={`flex h-9 w-full items-center gap-2 rounded-lg px-3 text-left transition-colors ${
                              active
                                ? 'bg-muted font-medium text-brand-text'
                                : 'font-normal text-fg-secondary hover:bg-subtle hover:text-fg'
                            }`}
                          >
                            <span className="shrink-0 whitespace-nowrap text-[13px]">{comp.zh}</span>
                            <span
                              className={`min-w-0 truncate text-[12px] ${
                                active ? 'text-brand-text/75' : 'text-fg-dim'
                              }`}
                            >
                              {comp.name}
                            </span>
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

          {/* VIEW 1: Clean Editorial Component Overview (Arco-inspired) */}
          {route.kind === 'overview' && (
            <div className="mx-auto max-w-[1140px] space-y-10">
              {/* Calm Editorial Header */}
              <div className="space-y-5 border-b border-line pb-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h1 className="text-[28px] font-semibold tracking-tight text-fg">
                      组件总览
                    </h1>
                    <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-fg-secondary">
                      <code className="mr-1.5 rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-brand-text">
                        @tokeny/ui
                      </code>
                      基于纯中性双色阶与无边框填充控件打造，支持全维度主题实时定制、容器级多端适配与 AI 原生工作区组件。
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-fg-muted">
                    <span className="rounded-md bg-subtle px-2.5 py-1">
                      {COMPONENTS.length} 个组件
                    </span>
                    <span className="rounded-md bg-subtle px-2.5 py-1">
                      {config.accentHex ? config.accentHex.toUpperCase() : BRAND_PRESETS[config.brandPreset].label}
                    </span>
                    <span className="rounded-md bg-subtle px-2.5 py-1">
                      {SURFACE_PRESETS[config.surface].label} · {RADIUS_PRESETS[config.radius].px}
                    </span>
                  </div>
                </div>

                {/* Filled-neutral Search Bar */}
                <div className="flex max-w-xl items-center gap-2.5 rounded-lg border border-transparent bg-muted px-3.5 py-2.5 transition-colors hover:bg-line/70 focus-within:border-brand focus-within:bg-surface">
                  <Search size={16} className="shrink-0 text-fg-muted" />
                  <input
                    value={overviewQuery}
                    onChange={(event) => setOverviewQuery(event.target.value)}
                    placeholder={`搜索全部 ${COMPONENTS.length} 个组件（如：Button、Input、DataTable、AI...）`}
                    aria-label="搜索组件"
                    className="w-full bg-transparent text-[13.5px] text-fg outline-none placeholder:text-fg-dim"
                  />
                  {overviewQuery ? (
                    <button
                      type="button"
                      onClick={() => setOverviewQuery('')}
                      className="rounded bg-surface px-2 py-0.5 text-xs text-fg-secondary hover:text-fg"
                    >
                      清空
                    </button>
                  ) : (
                    <kbd className="hidden rounded bg-surface px-1.5 py-0.5 font-mono text-[10.5px] text-fg-dim sm:inline-block">
                      ⌘K
                    </kbd>
                  )}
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
                      <div className="flex items-center gap-2">
                        <h2 className="text-[16px] font-medium tracking-tight text-fg">{group}</h2>
                        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded bg-subtle px-1.5 font-mono text-[11px] tabular-nums text-fg-muted">
                          {items.length}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {items.map((comp) => (
                          <button
                            key={comp.id}
                            type="button"
                            onClick={() => navigate({ kind: 'component', id: comp.id })}
                            className="tk-surface group flex flex-col overflow-hidden rounded-xl text-left transition-colors duration-150 hover:border-brand/55"
                          >
                            <div className="flex h-10 items-center justify-between gap-2 border-b border-line px-3.5">
                              <span className="truncate text-[13px] font-medium text-fg transition-colors group-hover:text-brand-text">
                                {comp.zh}{' '}
                                <span className="font-normal text-fg-muted">{comp.name}</span>
                              </span>
                              <ArrowRight
                                size={13}
                                className="shrink-0 text-fg-dim transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-brand-text"
                              />
                            </div>

                            <div className="flex h-[152px] items-center justify-center bg-subtle/40 p-4 transition-colors group-hover:bg-subtle/75">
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
            <div className="mx-auto max-w-[1040px] space-y-10">
              <div className="space-y-3.5 border-b border-line pb-6">
                <Breadcrumb
                  items={[
                    { label: '组件', onClick: () => navigate({ kind: 'overview' }) },
                    { label: activeComponent.group, onClick: () => navigate({ kind: 'overview' }) },
                    { label: `${activeComponent.zh} ${activeComponent.name}` },
                  ]}
                />

                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-[28px] font-semibold tracking-tight text-fg">
                    {activeComponent.zh}{' '}
                    <span className="font-normal text-fg-secondary">{activeComponent.name}</span>
                  </h1>
                </div>

                <p className="max-w-3xl text-[13.5px] leading-relaxed text-fg-secondary">
                  {activeComponent.summary}
                </p>

                {/* One-click import snippet */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-subtle px-3.5 py-2">
                  <code className="font-mono text-xs text-fg-secondary">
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
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-fg-muted transition hover:bg-muted hover:text-fg"
                  >
                    {copiedImport ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                    <span>{copiedImport ? '已复制' : '复制导入'}</span>
                  </button>
                </div>
              </div>

              {/* Interactive Demos */}
              <div className="space-y-6">
                <h2 className="text-[18px] font-medium text-fg">代码演示</h2>
                <ComponentDetailDemos id={activeComponent.id} />
              </div>

              {/* API Props Table */}
              {activeComponent.props.length > 0 && (
                <div className="space-y-3.5 pt-2">
                  <h2 className="text-[18px] font-medium text-fg">API</h2>
                  <div className="overflow-x-auto rounded-lg border border-line bg-surface">
                    <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-line bg-subtle text-xs font-medium text-fg-muted">
                          <th className="px-4 py-2.5">参数</th>
                          <th className="px-4 py-2.5">说明</th>
                          <th className="px-4 py-2.5">类型</th>
                          <th className="px-4 py-2.5">默认值</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {activeComponent.props.map((p) => (
                          <tr key={p.name} className="hover:bg-subtle/60">
                            <td className="px-4 py-3 font-mono text-xs font-medium text-fg">{p.name}</td>
                            <td className="px-4 py-3 text-fg-secondary">{p.desc}</td>
                            <td className="px-4 py-3 font-mono text-xs text-brand-text">{p.type}</td>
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

          {/* VIEW 3: Full-Width Visual Theme Editor Studio */}
          {route.kind === 'theme' && (
            <div className="mx-auto max-w-[1400px]">
              <ThemeEditor
                testId="playground-theme-editor"
                onNotice={(message, tone) =>
                  toast.push({
                    title: message,
                    tone: tone === 'danger' ? 'danger' : tone === 'info' ? 'brand' : 'success',
                  })
                }
              />
            </div>
          )}

          {/* VIEW 4: Changelog */}
          {route.kind === 'changelog' && (
            <div className="mx-auto max-w-[900px] space-y-6">
              <div>
                <h1 className="text-[28px] font-semibold tracking-tight text-fg">更新日志</h1>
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
      <ThemeCustomizer
        variant="drawer"
        open={themeDrawerOpen}
        onOpenChange={setThemeDrawerOpen}
      />
    </div>
  );
}

export default function App() {
  const { config, setConfig, updateConfig } = usePersistedTheme('tokeny-ui-theme-v2');

  return (
    <ThemeProvider config={config} onConfigChange={setConfig} syncDocument>
      <ToastProvider>
        <DocsApp config={config} updateConfig={updateConfig} />
      </ToastProvider>
    </ThemeProvider>
  );
}
