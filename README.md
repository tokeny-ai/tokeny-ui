# @tokeny/ui

Tokeny 生态统一 UI 组件库（v1.0.0 · 纯中性扁平企业设计体系），面向绘界 DiagramForge、墨格 InkGrid、序格 PhaseGrid、光格 LumaGrid、任务格 TaskGrid、简格 VitaGrid 与后续矩阵产品。

- **在线文档与主题编辑器（GitHub Pages）**：https://tokeny-ai.github.io/tokeny-ui/

## 核心特性

- **120+ 导出组件与 8 大完整集成场景**：覆盖前端官网、企业后台管理（RBAC / 订单 / 审计）、4 步复杂动态表单、AI 画布编辑器、敏捷协作看板、数据监控大屏、高密度项目表格与边界压测矩阵。
- **纯中性明暗双色阶 + 可视化主题编辑器（`ThemeProvider` / `ThemeEditor` / `ThemeCustomizer`）**：
  - 默认纯白浅色（`#FFFFFF` / `#F7F8FA` / `#F2F3F5`）与零偏色炭黑深色（`#17171A` / `#232324` / `#2E2E30`），搭配无边框填充态控件与克制排印。
  - 支持 5 套整站风格预设、6 套品牌色 + 任意 `#HEX` 自动推算浅/深双套可读色阶、5 套中性底色板 + 逐项微调、精细圆角/控件高度/内边距滑块、WCAG 2.1 实时对比度校验，并支持一键导入与导出 `.json` / `.css` / `.ts` 主题配置文件。
- **绘界标准三态 AI 对话助手（`AiAssistantShell` / `AiPanel`）**：
  - 支持「悬浮图标 → 右下角浮窗 ↔ 固定停靠右侧（左边缘拖拽调宽）」三态零卸载切换、44px 多会话顶栏、无气泡 AI 流、可折叠思考链与工具步骤、一体化底部输入台。
  - 同时提供业务内嵌 AI 原语（`AiWorkspaceProvider` / `useAiContext` / `useAiAction` / `AiGhostInput` / `AiDraftHighlight` / `AiApprovalBar`）与白名单生成式 UI 渲染器（`AiBlockRenderer`），并随包自动生成 `llms.txt`、`llms-full.txt`、`manifest.json` 与 `ai-skill/SKILL.md`。
- **现代 Web 原生基座与多端自适应**：
  - 全套弹层采用原生 Top-Layer `<dialog>` / Popover API 与视口自适应翻转定位，零裁切。
  - 内置 `AdaptiveNavigationShell`、`BottomSheet`、`AdaptiveSheet` 与容器级 `<Drawer contained />`，一套代码适配桌面、平板、手机与嵌入式 WebView。
  - 同时支持 Tailwind CSS v3（`@tokeny/ui/styles.css`）与 Tailwind CSS v4（`@tokeny/ui/v4.css`）。

## 本地开发与构建

```bash
pnpm install
pnpm dev              # 启动文档与主题编辑器（http://127.0.0.1:4180/）
pnpm typecheck        # TypeScript 严格校验
pnpm build            # 构建可发布库产物（dist/index.js + dist/styles.css + .d.ts + AI 产物）
pnpm build:playground # 构建静态文档站点（输出至 dist-playground/）
```

## 静态站点部署

`vite.config.ts` 已配置 `base: './'` 与 Hash 路由，构建产物 `dist-playground/`（内置 `llms.txt` / `manifest.json`）可直接零配置托管在任意根域名、子路径或 GitHub Pages：

- **GitHub Pages**：推送至 `main` 分支后由 `.github/workflows/pages.yml` 自动构建并发布至 `https://tokeny-ai.github.io/tokeny-ui/`。
- **Nginx 静态托管**：将 `dist-playground/` 同步至服务器目录（如 `/work/tokeny-eco/tokeny-ui/`），由 Nginx 直接挂载静态根路径即可。
