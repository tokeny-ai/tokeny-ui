# @tokeny/ui

Tokeny 生态统一 UI 组件库（v1.0.0 · Tailwind CSS 精工体系），面向绘界 DiagramForge、墨格 InkGrid、序格 PhaseGrid、光格 LumaGrid、任务格 TaskGrid、简格 VitaGrid 与后续矩阵产品。

## 核心特性

- **50 个独立组件模块与 4 大集成压测场景**：覆盖通用控件、数据录入、企业级 DataTable、多形态 Pagination、精工日历、编辑器与画布原语（`ContextMenu` / `ZoomControlBar` / `EditorStatusBar` / `ProSlider` / `FindBar` / `ShortcutsModal` / `LayerTree`）、工作台业务件（`ResourceCard` / `TemplateGallery` / `KanbanBoard`）与 Tokeny 生态及 AI 套件（`SpaceSwitcher` / `SsoLoginGate` / `MemberPicker` / `InviteLinkPanel` / `NotificationCenter` / `AiPanel` / `AiImagePanel` / `AiCopilotHeader` / `AiProposalCard` / `AiSettingsDrawer` / `QuotaPromptCard` / `ErrorBoundary`）。

## 核心架构特性


- **Tailwind CSS + 语义化 RGB 令牌**：`src/styles.css` + `tailwind.config.ts` 统一管理 Light / Dark 双主题及 5 套品牌色预设，零硬编码色值冲突。
- **全套 Portal 防裁切浮层**：`Select`、`DatePicker`、`DateRangePicker`、`TimePicker`、`Popover`、`DropdownMenu`、`Tooltip` 全部使用 `createPortal(..., document.body)` + 视口自适应上下翻转定位，在 `Dialog` / `Drawer` / 滚动容器内永不裁切。
- **统一三档尺寸体系（`sm` / `md` / `lg`）**：支持 `ThemeProvider` 全局默认尺寸或单组件覆写，严格对齐 `32px / 36px / 42px` 高度阶梯。
- **零偏移 Flex 表单布局**：`Input` / `Select` / `Picker` 全部采用 Flex 容器包裹图标与动作区，任何尺寸下图标绝对居中；`FormField` 采用顶对齐布局，底部提示/报错永不推挤输入框。
- **精致日历与 AI 绘画面板**：
  - `Calendar` / `DatePicker` / `DateRangePicker` 支持点击头部切换 12 年 / 12 月面板、直接键盘输入日期、快捷区间预设、范围悬停预览与 `dateMeta` 节假日角标。
  - `AiImagePanel` 提供提示词润色、多图参考图上传、可视化比例缩略框、视觉风格预设、可折叠高级参数与生成结果画廊。
- **企业级表格与多形态分页**：`DataTable` 内置搜索、排序、单元格 `marker` 标记、充足宽度的操作栏、列显隐设置、密度切换与批量选择条；`Pagination` 支持 `pages` / `pills` / `simple` / `compact` 四种形态及指定跳页。

## 本地开发与构建

```bash
pnpm install
pnpm dev              # 启动 Playground（http://127.0.0.1:4180/）
pnpm typecheck        # TypeScript 严格校验
pnpm build            # 构建可发布库产物（dist/index.js + dist/styles.css + .d.ts）
pnpm build:playground # 构建 Playground 静态站点
```
