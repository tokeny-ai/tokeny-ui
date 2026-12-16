import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Code2,
  Cpu,
  Globe,
  Layers,
  Lock,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CodeBlock,
  Collapse,
  Input,
  LandingHeader,
  Progress,
  Segmented,
  Statistic,
  Tabs,
  useToast,
} from '../../src';

const FEATURE_TABS = [
  {
    value: 'design',
    label: '统一设计令牌',
    title: '一套 CSS 变量驱动浅色、深色与企业定制主题',
    desc: '内置 6 套品牌主色、5 套纯中性表面色阶与精细圆角/密度引擎，支持在浏览器中可视化配置并导出 JSON / CSS / TS 文件。',
    bullets: [
      '纯中性炭黑深色与高对比纯白浅色，杜绝发灰偏色',
      '无边框填充态控件，显著降低高密度中后台视觉噪音',
      '全组件自动响应主题切换，包含 Top-Layer 弹窗与浮层',
    ],
    code: `import { ThemeProvider, Button } from '@tokeny/ui';
import themeConfig from './enterprise-theme';

export function App() {
  return (
    <ThemeProvider config={themeConfig} syncDocument>
      <Button variant="primary">立即启用企业主题</Button>
    </ThemeProvider>
  );
}`,
  },
  {
    value: 'ai',
    label: 'AI 原生体验',
    title: '悬浮唤醒、浮窗与右侧停靠三态 AI 副驾驶开箱即用',
    desc: '以绘界为标准沉淀的 AiAssistantShell 与 AiPanel，配合 AiWorkspaceProvider 上下文桥与生成式 UI 白名单块，让 AI 无缝融入任意页面。',
    bullets: [
      '悬浮图标 → 右下角浮窗 ↔ 右侧可调宽停靠，零卸载切换',
      '无气泡现代流式排版、可折叠思考链与工具步骤自检评分',
      '随包自动生成 llms.txt 与 manifest.json，AI 写代码零幻觉',
    ],
    code: `<AiAssistantShell
  defaultMode="closed"
  launcherTitle="AI 助手"
  panelProps={{
    sessions,
    messages,
    starterPrompts,
    onSend: handleAskAi,
  }}
/>`,
  },
  {
    value: 'adaptive',
    label: '全端自适应',
    title: '一套代码优雅运行于桌面、平板、手机与嵌入画布',
    desc: '遵循 WindowSizeClass 容器级断点体系，自动在 240px 侧栏、76px 导航轨与底部标签栏之间流转，抽屉与弹窗自动容器防溢出。',
    bullets: [
      'AdaptiveNavigationShell 与容器级 Drawer 零遮挡适配嵌入屏',
      'BottomSheet 1:1 跟手阻尼与速度甩手关闭交互',
      '全套弹层采用原生 Popover / Dialog Top-Layer，永不裁切',
    ],
    code: `<AdaptiveNavigationShell
  items={navItems}
  activeId={route}
  onSelect={setRoute}
  collapsible
>
  <WorkspaceContent />
</AdaptiveNavigationShell>`,
  },
];

export function WebsiteIntegrationScene() {
  const toast = useToast();
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('yearly');
  const [featureTab, setFeatureTab] = useState('design');
  const [email, setEmail] = useState('');

  const plans = [
    {
      name: '社区开源版',
      badge: 'Apache-2.0',
      price: '¥0',
      unit: '/ 永久免费',
      desc: '适合个人开发者与开源项目，包含全部 120+ 基础与业务组件。',
      features: [
        '完整组件库与浅色 / 深色双主题',
        '可视化主题编辑器与 JSON/CSS/TS 导出',
        'AI 规范产物（llms.txt / manifest.json）',
        'MIT / Apache-2.0 友好开源协议',
      ],
      cta: '免费开始使用',
      variant: 'secondary' as const,
      featured: false,
    },
    {
      name: '团队专业版',
      badge: '最受欢迎',
      price: billing === 'yearly' ? '¥199' : '¥249',
      unit: '/ 团队 / 月',
      desc: '面向多产品研发矩阵，提供企业主题托管、AI 套件与专属技术支持。',
      features: [
        '包含开源版全部能力与 Pro 业务模板',
        '多应用 Tokeny SSO 与统一积分网关适配',
        'AI 副驾驶 + 生成式 UI 白名单协议套件',
        '优先 Issue 响应与版本升级顾问',
      ],
      cta: '免费试用 14 天',
      variant: 'primary' as const,
      featured: true,
    },
    {
      name: '企业私有化',
      badge: 'SLA 99.95%',
      price: '定制报价',
      unit: '',
      desc: '面向金融、政企与大型制造团队，支持内网离线部署与定制主题包。',
      features: [
        '内网私有 npm 镜像与零外联安全合规',
        '专属品牌设计语言与设计令牌深度定制',
        '本地 Ollama / 私有大模型 AI 套件集成',
        '架构师驻场评审与定制 SLA 保障',
      ],
      cta: '预约架构顾问',
      variant: 'outline' as const,
      featured: false,
    },
  ];

  const activeFeature = FEATURE_TABS.find((f) => f.value === featureTab) ?? FEATURE_TABS[0];

  return (
    <div
      data-scene="website"
      className="overflow-hidden rounded-xl border border-line bg-canvas text-fg"
    >
      {/* 1. Standard 64px SaaS Landing Header */}
      <LandingHeader
        productName="Tokeny Cloud"
        productNameEn="v2.0"
        nav={[
          { label: '核心能力', href: '#/scenes' },
          { label: '架构方案', href: '#/scenes' },
          { label: '价格套餐', href: '#/scenes' },
          { label: '开发文档', href: '#/overview' },
        ]}
        onLogin={() => toast.push({ title: '打开统一 SSO 登录门控' })}
        primaryLabel="免费体验"
        onPrimaryAction={() => toast.push({ tone: 'brand', title: '欢迎体验 Tokeny Cloud 工作台' })}
      />

      {/* 2. Calm Editorial Hero Section */}
      <section className="border-b border-line bg-surface px-6 py-14 sm:px-10 lg:px-14 lg:py-16">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1 text-xs font-medium text-brand-text dark:bg-brand/15">
              <Sparkles size={13} />
              <span>全新发布 · 主题编辑器 + 绘界标准 AI 副驾驶</span>
            </div>

            <h2 className="text-[32px] font-semibold leading-[1.2] tracking-tight text-fg sm:text-[40px]">
              面向 AI 时代的
              <span className="text-brand-text">企业级统一设计系统</span>
            </h2>

            <p className="max-w-xl text-[14.5px] leading-relaxed text-fg-secondary">
              用一套纯中性双主题、无边框填充控件与三态 AI 助手原语，快速构建品牌官网、中后台管理系统、复杂表单与创意画布工作台，让团队与 AI 编程助手同频交付。
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                size="lg"
                variant="primary"
                trailingIcon={<ArrowRight size={15} />}
                onClick={() => toast.push({ tone: 'success', title: '已复制安装命令：pnpm add @tokeny/ui' })}
              >
                立即开始构建
              </Button>
              <Button
                size="lg"
                variant="secondary"
                leadingIcon={<Code2 size={15} />}
                onClick={() => toast.push({ title: '正在打开在线 Sandbox' })}
              >
                查看在线示例
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-fg-muted">
              <span className="inline-flex items-center gap-1.5">
                <Check size={13} className="text-emerald-500" /> 120+ 生产级组件
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check size={13} className="text-emerald-500" /> 原生 Top-Layer 零裁切
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check size={13} className="text-emerald-500" /> 100% TypeScript
              </span>
            </div>
          </div>

          {/* Right Live Product Showcase Mockup */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-line bg-canvas p-4 sm:p-5">
              <div className="mb-3.5 flex items-center justify-between border-b border-line pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-[11px] text-fg-dim">studio.tokeny-ai.com</span>
                </div>
                <Badge size="sm" tone="success" dot>
                  在线运行
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Statistic
                  label="组件首屏渲染"
                  value="18.4"
                  suffix="ms"
                  delta="-34% 较旧版"
                  sparkline={[32, 28, 25, 22, 20, 18.4]}
                />
                <Statistic
                  label="AI 生成一次通过率"
                  value="96.8"
                  suffix="%"
                  delta="+14.2%"
                  sparkline={[74, 81, 86, 91, 94, 96.8]}
                />
              </div>

              <div className="mt-3 rounded-lg border border-line bg-surface p-3.5 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-fg">全矩阵设计系统覆盖进度</span>
                  <span className="font-mono text-brand-text">4 / 4 应用</span>
                </div>
                <Progress value={92} tone="brand" />
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <Badge size="sm" tone="brand">绘界 DiagramForge</Badge>
                  <Badge size="sm" tone="neutral">墨格 InkGrid</Badge>
                  <Badge size="sm" tone="neutral">序格 PhaseGrid</Badge>
                  <Badge size="sm" tone="neutral">光格 LumaGrid</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Trust Metrics Strip */}
      <section className="border-b border-line bg-subtle/50 px-6 py-8 sm:px-10">
        <div className="mx-auto grid max-w-[1160px] grid-cols-2 gap-6 md:grid-cols-4">
          {[
            { value: '120+', label: '覆盖通用 / 业务 / AI 组件' },
            { value: '0ms', label: 'CSS 变量主题实时切换延迟' },
            { value: 'AA+', label: 'WCAG 2.1 双主题对比度校验' },
            { value: '99.9%', label: '现代浏览器与桌面 WebView 兼容' },
          ].map((item) => (
            <div key={item.label} className="space-y-1">
              <div className="font-mono text-2xl font-semibold tracking-tight text-fg">{item.value}</div>
              <div className="text-xs text-fg-muted">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Interactive Core Capabilities Tabs */}
      <section className="border-b border-line bg-surface px-6 py-12 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-[1160px] space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="text-[22px] font-semibold tracking-tight text-fg">三大核心架构底座</h3>
              <p className="mt-1 text-[13px] text-fg-muted">点击切换标签预览不同维度的能力与集成代码</p>
            </div>
            <Tabs
              variant="pills"
              size="sm"
              value={featureTab}
              onValueChange={setFeatureTab}
              items={FEATURE_TABS.map((f) => ({ value: f.value, label: f.label }))}
            />
          </div>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <h4 className="text-[18px] font-medium text-fg">{activeFeature.title}</h4>
              <p className="text-[13.5px] leading-relaxed text-fg-secondary">{activeFeature.desc}</p>
              <ul className="space-y-2.5 pt-1">
                {activeFeature.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-[13px] text-fg-secondary">
                    <Check size={14} className="mt-0.5 shrink-0 text-brand-text" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7">
              <CodeBlock
                filename={`${activeFeature.value}-setup.tsx`}
                language="tsx"
                code={activeFeature.code}
              />
            </div>
          </div>

          {/* 4 Capability Highlights */}
          <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: <Zap size={16} />, title: '极速开发体验', desc: '开箱即用语义令牌，零额外 CSS 样板代码。' },
              { icon: <ShieldCheck size={16} />, title: '企业级安全', desc: '生成式 UI 白名单协议，杜绝 raw HTML 注入。' },
              { icon: <Cpu size={16} />, title: 'AI 编程友好', desc: '自带 llms.txt 与 AST 完整属性清单，Agent 零幻觉。' },
              { icon: <Globe size={16} />, title: '多端一致', desc: '桌面端、平板、手机与嵌入式 WebView 统一交互。' },
            ].map((card) => (
              <div key={card.title} className="rounded-lg border border-line bg-subtle/45 p-4 space-y-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft text-brand-text dark:bg-brand/15">
                  {card.icon}
                </span>
                <div className="text-[14px] font-medium text-fg">{card.title}</div>
                <p className="text-xs leading-relaxed text-fg-muted">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Pricing Plans Section */}
      <section className="border-b border-line bg-canvas px-6 py-12 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-[1160px] space-y-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-[22px] font-semibold tracking-tight text-fg">透明灵活的版本方案</h3>
              <p className="mt-1 text-[13px] text-fg-muted">开源版本永久免费，按团队规模平滑升级企业服务</p>
            </div>
            <Segmented
              size="sm"
              value={billing}
              onValueChange={(v) => setBilling(v as 'monthly' | 'yearly')}
              options={[
                { value: 'monthly', label: '按月付费' },
                { value: 'yearly', label: '按年付费 · 省 20%' },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={plan.featured ? 'border-brand' : undefined}
              >
                <CardHeader>
                  <div>
                    <CardTitle>{plan.name}</CardTitle>
                    <CardDescription>{plan.desc}</CardDescription>
                  </div>
                  <Badge size="sm" tone={plan.featured ? 'brand' : 'neutral'}>
                    {plan.badge}
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-mono text-[30px] font-semibold tracking-tight text-fg">
                      {plan.price}
                    </span>
                    {plan.unit && <span className="text-xs text-fg-muted">{plan.unit}</span>}
                  </div>
                  <ul className="space-y-2 border-t border-line pt-4">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-[12.5px] text-fg-secondary">
                        <Check size={13} className="mt-0.5 shrink-0 text-brand-text" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    block
                    variant={plan.variant}
                    onClick={() => toast.push({ tone: 'brand', title: `已选择「${plan.name}」方案` })}
                  >
                    {plan.cta}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ + Newsletter CTA + 4-Column Footer */}
      <section className="bg-surface px-6 py-12 sm:px-10 lg:px-14">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h3 className="text-[18px] font-medium text-fg">常见问题</h3>
            <Collapse
              accordion
              defaultActiveKeys={['q1']}
              items={[
                {
                  key: 'q1',
                  title: '是否同时支持 Tailwind CSS v3 与 v4？',
                  content: '完全支持。v3 项目直接引入 @tokeny/ui/styles.css，v4 项目引入 @tokeny/ui/v4.css 即可共享同一套语义令牌。',
                },
                {
                  key: 'q2',
                  title: '如何把在主题编辑器里调好的风格同步到线上项目？',
                  content: '在顶栏「主题编辑器」中配置好颜色、圆角与密度后，一键导出 .json / .css / .ts 配置文件并放进项目根目录即可立即生效。',
                },
                {
                  key: 'q3',
                  title: '社区开源版可以商用吗？是否强制绑定云服务？',
                  content: '社区版遵循 Apache-2.0 许可，完全支持本地与商业使用，零云端强制依赖，AI 面板也支持接入内网 Ollama 或任意 OpenAI 兼容网关。',
                },
              ]}
            />
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-line bg-subtle/60 p-5 space-y-4">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-brand-foreground">
                <Lock size={16} />
              </div>
              <div>
                <h4 className="text-[16px] font-medium text-fg">订阅组件库版本更新</h4>
                <p className="mt-1 text-xs leading-relaxed text-fg-muted">
                  第一时间获取新组件发布、设计规范演进与 AI 工作流最佳实践。
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1">
                  <Input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="输入工作邮箱..."
                    clearable
                  />
                </div>
                <Button
                  variant="primary"
                  onClick={() => {
                    toast.push({
                      tone: 'success',
                      title: email.trim() ? `已为 ${email} 订阅更新通知` : '请输入有效邮箱地址',
                    });
                    if (email.trim()) setEmail('');
                  }}
                >
                  订阅
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Clean 4-Column Footer */}
        <footer className="mx-auto mt-12 grid max-w-[1160px] grid-cols-2 gap-6 border-t border-line pt-8 text-xs text-fg-muted sm:grid-cols-4">
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 font-medium text-fg">
              <Layers size={14} className="text-brand-text" />
              <span>Tokeny Cloud</span>
            </div>
            <p className="leading-relaxed text-fg-dim">面向现代研发团队与 AI 时代的企业级统一设计系统。</p>
          </div>
          <div className="space-y-1.5">
            <div className="font-medium text-fg">产品矩阵</div>
            <div>绘界 DiagramForge</div>
            <div>墨格 InkGrid</div>
            <div>序格 PhaseGrid</div>
          </div>
          <div className="space-y-1.5">
            <div className="font-medium text-fg">开发者资源</div>
            <div>组件文档与示例</div>
            <div>可视化主题编辑器</div>
            <div>llms.txt AI 规范</div>
          </div>
          <div className="space-y-1.5">
            <div className="font-medium text-fg">开源与合规</div>
            <div>Apache-2.0 License</div>
            <div>WCAG 2.1 无障碍标准</div>
            <div>私有化部署指南</div>
          </div>
        </footer>
      </section>
    </div>
  );
}
