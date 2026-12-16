import type { ReactNode } from 'react';
import {
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  Clock,
  FolderOpen,
  ImagePlus,
  Search,
  Sparkles,
  UploadCloud,
  WandSparkles,
} from 'lucide-react';

/**
 * 为组件总览 4 列卡片网格提供 Ant Design 风格的精致微缩示意图，
 * 全部基于 Tailwind 语义色，浅色清爽、深色通透。
 */
export function ComponentMiniPreview({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'button':
      return (
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-7 w-24 items-center justify-center rounded-md bg-brand text-[10px] font-semibold text-white shadow-tk-xs">
            Primary
          </div>
          <div className="flex h-7 w-24 items-center justify-center rounded-md border border-line-strong bg-surface text-[10px] font-semibold text-fg-secondary">
            Secondary
          </div>
          <div className="flex h-7 w-24 items-center justify-center rounded-md border border-red-300 bg-red-50/70 text-[10px] font-semibold text-red-600 dark:border-red-500/40 dark:bg-red-500/15 dark:text-red-300">
            Danger
          </div>
        </div>
      );

    case 'badge':
      return (
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-2.5 py-1 text-[10px] font-semibold text-brand-text dark:bg-brand/20">
              <i className="h-1.5 w-1.5 rounded-full bg-current" />
              进行中
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
              <i className="h-1.5 w-1.5 rounded-full bg-current" />
              已完成
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="rounded-md bg-brand px-2 py-0.5 text-[10px] font-semibold text-white">Solid</span>
            <span className="rounded-md border border-line-strong px-2 py-0.5 text-[10px] font-semibold text-fg-secondary">Outline</span>
          </div>
        </div>
      );

    case 'avatar':
      return (
        <div className="flex items-center -space-x-2">
          {['L', 'M', 'Z'].map((c, idx) => (
            <span
              key={c}
              className={`relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-surface text-xs font-bold text-white ${
                idx === 0 ? 'bg-brand' : idx === 1 ? 'bg-sky-500' : 'bg-emerald-500'
              }`}
            >
              {c}
              {idx === 2 && (
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface bg-emerald-400" />
              )}
            </span>
          ))}
          <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-surface bg-muted text-[10px] font-bold text-fg-secondary">
            +4
          </span>
        </div>
      );

    case 'tabs':
      return (
        <div className="w-40 rounded-lg border border-line bg-surface p-3 shadow-tk-xs">
          <div className="flex items-center gap-3 border-b border-line pb-2 text-[10px] font-semibold">
            <span className="relative text-brand">
              概览
              <span className="absolute -bottom-[9px] left-0 right-0 h-[2px] rounded-full bg-brand" />
            </span>
            <span className="text-fg-dim">活动</span>
            <span className="text-fg-dim">成员</span>
          </div>
          <div className="mt-2.5 space-y-1.5">
            <div className="h-2 w-24 rounded bg-muted" />
            <div className="h-2 w-16 rounded bg-muted/70" />
          </div>
        </div>
      );

    case 'segmented':
      return (
        <div className="inline-flex items-center gap-1 rounded-lg border border-line bg-muted/80 p-1">
          <span className="rounded-md bg-surface px-3 py-1 text-[10px] font-semibold text-fg shadow-tk-xs">日</span>
          <span className="px-3 py-1 text-[10px] font-medium text-fg-muted">周</span>
          <span className="px-3 py-1 text-[10px] font-medium text-fg-muted">月</span>
        </div>
      );

    case 'pagination':
      return (
        <div className="flex items-center gap-1">
          <span className="flex h-6 w-6 items-center justify-center rounded border border-line bg-surface text-[10px] text-fg-dim">‹</span>
          <span className="flex h-6 w-6 items-center justify-center rounded bg-brand text-[10px] font-bold text-white">1</span>
          <span className="flex h-6 w-6 items-center justify-center rounded text-[10px] text-fg-secondary">2</span>
          <span className="px-0.5 text-[10px] text-fg-dim">…</span>
          <span className="flex h-6 w-6 items-center justify-center rounded text-[10px] text-fg-secondary">9</span>
          <span className="flex h-6 w-6 items-center justify-center rounded border border-line bg-surface text-[10px] text-fg-dim">›</span>
        </div>
      );

    case 'steps':
      return (
        <div className="flex w-44 items-center">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-white">
            <Check size={11} strokeWidth={3} />
          </span>
          <span className="mx-1.5 h-[2px] flex-1 rounded bg-brand" />
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-brand bg-brand-soft text-[10px] font-bold text-brand dark:bg-brand/20">
            2
          </span>
          <span className="mx-1.5 h-[2px] flex-1 rounded bg-line" />
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface text-[10px] font-semibold text-fg-dim">
            3
          </span>
        </div>
      );

    case 'breadcrumb':
      return (
        <div className="flex items-center gap-1.5 text-[11px]">
          <span className="text-fg-dim">首页</span>
          <span className="text-fg-dim">/</span>
          <span className="text-fg-muted">绘界</span>
          <span className="text-fg-dim">/</span>
          <span className="font-semibold text-fg">项目详情</span>
        </div>
      );

    case 'dropdown':
      return (
        <div className="flex flex-col items-end gap-1.5">
          <span className="inline-flex h-6 items-center gap-1 rounded-md border border-line-strong bg-surface px-2 text-[10px] font-semibold text-fg">
            操作 <ChevronDown size={11} />
          </span>
          <div className="w-28 rounded-lg border border-line bg-elevated p-1 shadow-tk-sm">
            <div className="rounded bg-brand-soft/80 px-2 py-1 text-[9px] font-semibold text-brand-text dark:bg-brand/20">
              导出 PNG
            </div>
            <div className="px-2 py-1 text-[9px] text-fg-muted">复制链接</div>
            <div className="px-2 py-1 text-[9px] text-red-500">删除</div>
          </div>
        </div>
      );

    case 'input':
      return (
        <div className="w-40 space-y-2">
          <div className="flex h-8 items-center gap-2 rounded-lg border border-brand bg-surface px-2.5 ring-2 ring-brand/15">
            <Search size={12} className="text-fg-dim" />
            <span className="text-[10px] text-fg">Tokeny UI</span>
            <span className="h-3 w-[1.5px] bg-brand" />
          </div>
          <div className="h-2 w-24 rounded bg-muted" />
        </div>
      );

    case 'number':
      return (
        <div className="inline-flex h-8 w-32 items-stretch overflow-hidden rounded-lg border border-line-strong bg-surface">
          <span className="flex w-7 items-center justify-center border-r border-line text-xs text-fg-muted">−</span>
          <span className="flex flex-1 items-center justify-center font-mono text-xs font-semibold text-fg">12</span>
          <span className="flex w-7 items-center justify-center border-l border-line text-xs text-fg-muted">+</span>
        </div>
      );

    case 'select':
      return (
        <div className="w-40 space-y-1.5">
          <div className="flex h-7 items-center justify-between rounded-md border border-brand bg-surface px-2.5 text-[10px] font-medium text-fg">
            <span>产品发布计划</span>
            <ChevronDown size={12} className="rotate-180 text-brand" />
          </div>
          <div className="rounded-lg border border-line bg-elevated p-1 shadow-tk-sm">
            <div className="flex items-center justify-between rounded bg-brand-soft/80 px-2 py-1 text-[9px] font-semibold text-brand-text dark:bg-brand/20">
              <span>产品发布计划</span>
              <Check size={10} />
            </div>
            <div className="px-2 py-1 text-[9px] text-fg-muted">系统架构设计</div>
          </div>
        </div>
      );

    case 'calendar':
      return (
        <div className="w-40 rounded-xl border border-line bg-elevated p-2.5 shadow-tk-sm">
          <div className="mb-1.5 flex items-center justify-between text-[9px] font-bold text-fg">
            <span className="text-fg-dim">‹</span>
            <span className="inline-flex items-center gap-1">
              <CalendarDays size={10} className="text-brand" /> 2026年 12月
            </span>
            <span className="text-fg-dim">›</span>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-[8px] tabular-nums">
            {Array.from({ length: 14 }, (_, i) => {
              const d = i + 8;
              const start = d === 12;
              const end = d === 16;
              const mid = d > 12 && d < 16;
              return (
                <span
                  key={d}
                  className={`flex h-4 items-center justify-center rounded ${
                    start || end
                      ? 'bg-brand font-bold text-white'
                      : mid
                        ? 'bg-brand-soft text-brand-text dark:bg-brand/25'
                        : 'text-fg-muted'
                  }`}
                >
                  {d}
                </span>
              );
            })}
          </div>
        </div>
      );

    case 'timepicker':
      return (
        <div className="flex h-8 w-36 items-center gap-2 rounded-lg border border-line-strong bg-surface px-3 text-xs font-semibold tabular-nums text-fg">
          <Clock size={13} className="text-brand" />
          <span>09 : 30</span>
        </div>
      );

    case 'controls':
      return (
        <div className="flex items-center gap-4">
          <div className="flex h-5 w-9 items-center rounded-full bg-brand p-0.5">
            <span className="ml-auto h-4 w-4 rounded-full bg-white shadow-sm" />
          </div>
          <div className="flex h-5 w-5 items-center justify-center rounded bg-brand text-white">
            <Check size={12} strokeWidth={3} />
          </div>
          <div className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-brand">
            <span className="h-2 w-2 rounded-full bg-brand" />
          </div>
        </div>
      );

    case 'slider':
      return (
        <div className="relative flex w-40 items-center">
          <div className="h-1.5 w-full rounded-full bg-muted">
            <div className="h-full w-2/3 rounded-full bg-brand" />
          </div>
          <span className="absolute left-[64%] h-4 w-4 rounded-full border-2 border-brand bg-surface shadow-sm" />
        </div>
      );

    case 'upload':
      return (
        <div className="flex h-20 w-44 flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-brand/60 bg-brand-soft/30 text-brand dark:bg-brand/10">
          <UploadCloud size={18} />
          <span className="text-[10px] font-semibold">拖拽或点击上传</span>
        </div>
      );

    case 'datatable':
      return (
        <div className="w-48 overflow-hidden rounded-lg border border-line bg-surface shadow-tk-xs">
          <div className="grid grid-cols-4 gap-1 border-b border-line bg-subtle px-2 py-1.5 text-[8px] font-bold text-fg-dim">
            <span>名称</span>
            <span>状态</span>
            <span>进度</span>
            <span className="text-right">操作</span>
          </div>
          {[
            ['发布计划', 'bg-brand', 'w-8'],
            ['架构升级', 'bg-emerald-500', 'w-10'],
            ['排期日历', 'bg-amber-500', 'w-5'],
          ].map(([name, dot, bar]) => (
            <div key={name} className="grid grid-cols-4 items-center gap-1 border-t border-line/60 px-2 py-1.5 text-[8px]">
              <span className="truncate font-medium text-fg">{name}</span>
              <span className={`h-2 w-6 rounded-full ${dot} opacity-75`} />
              <span className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <span className={`block h-full rounded-full bg-brand ${bar}`} />
              </span>
              <span className="text-right font-semibold text-brand">查看</span>
            </div>
          ))}
        </div>
      );

    case 'tree':
      return (
        <div className="w-40 space-y-1.5 text-[10px] text-fg-secondary">
          <div className="flex items-center gap-1.5 font-semibold text-fg">
            <FolderOpen size={12} className="text-brand" />
            <span>Q4 发布计划</span>
          </div>
          <div className="ml-3 space-y-1 border-l border-line pl-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[3px] bg-brand" />
              <span>架构设计稿</span>
            </div>
            <div className="flex items-center gap-1.5 text-fg-dim">
              <span className="h-2.5 w-2.5 rounded-[3px] border border-line-strong" />
              <span>视觉素材</span>
            </div>
          </div>
        </div>
      );

    case 'collapse':
      return (
        <div className="w-44 overflow-hidden rounded-lg border border-line bg-surface">
          <div className="flex items-center justify-between border-b border-line px-2.5 py-1.5 text-[10px] font-semibold text-fg">
            <span>设计令牌规范</span>
            <ChevronDown size={11} className="text-brand" />
          </div>
          <div className="bg-subtle/60 px-2.5 py-2 text-[9px] text-fg-muted">
            统一颜色、圆角与间距体系
          </div>
          <div className="flex items-center justify-between border-t border-line px-2.5 py-1.5 text-[10px] text-fg-muted">
            <span>Portal 定位机制</span>
            <span>›</span>
          </div>
        </div>
      );

    case 'card':
      return (
        <div className="grid w-44 grid-cols-2 gap-2">
          <div className="rounded-lg border border-line bg-surface p-2.5 shadow-tk-xs">
            <div className="text-[8px] text-fg-dim">本周完成</div>
            <div className="mt-1 text-base font-bold text-fg">24</div>
            <div className="text-[8px] font-semibold text-emerald-500">+18%</div>
          </div>
          <div className="rounded-lg border border-line bg-surface p-2.5 shadow-tk-xs">
            <div className="text-[8px] text-fg-dim">节省耗时</div>
            <div className="mt-1 text-base font-bold text-fg">12.4h</div>
            <div className="text-[8px] font-semibold text-brand">持续增长</div>
          </div>
        </div>
      );

    case 'empty':
      return (
        <div className="flex flex-col items-center gap-1.5 text-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-dashed border-line-strong bg-subtle text-fg-dim">
            <FolderOpen size={16} />
          </div>
          <span className="text-[10px] font-semibold text-fg-muted">暂无项目数据</span>
        </div>
      );

    case 'dialog':
      return (
        <div className="relative flex h-24 w-44 items-center justify-center rounded-lg bg-slate-900/10 p-3 dark:bg-black/40">
          <div className="w-full rounded-lg border border-line bg-elevated p-2.5 shadow-tk-md">
            <div className="flex items-center justify-between">
              <span className="h-2 w-14 rounded bg-fg/75" />
              <span className="text-[9px] text-fg-dim">×</span>
            </div>
            <div className="mt-2 h-2 w-24 rounded bg-muted" />
            <div className="mt-3 flex justify-end gap-1">
              <span className="h-4 w-8 rounded bg-muted" />
              <span className="h-4 w-10 rounded bg-brand" />
            </div>
          </div>
        </div>
      );

    case 'popover':
      return (
        <div className="flex flex-col items-center gap-1.5">
          <div className="w-36 rounded-lg border border-line bg-elevated px-2.5 py-2 shadow-tk-sm">
            <div className="h-1.5 w-14 rounded bg-fg/70" />
            <div className="mt-1.5 h-1.5 w-24 rounded bg-muted" />
          </div>
          <span className="rounded-md bg-brand-soft px-2.5 py-1 text-[9px] font-semibold text-brand-text dark:bg-brand/20">
            触发元素
          </span>
        </div>
      );

    case 'alert':
      return (
        <div className="w-44 space-y-2">
          <div className="flex items-center gap-2 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-[9px] font-semibold text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-300">
            <Bell size={11} />
            <span>同步完成，共 12 项</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[9px] font-semibold text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            <span>积分余额偏低提醒</span>
          </div>
        </div>
      );

    case 'progress':
      return (
        <div className="w-44 space-y-2.5">
          <div className="space-y-1">
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full w-3/4 rounded-full bg-brand" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-muted" />
            <div className="flex-1 space-y-1">
              <div className="h-2 w-2/3 rounded bg-muted" />
              <div className="h-1.5 w-1/2 rounded bg-muted/70" />
            </div>
          </div>
        </div>
      );

    case 'shells':
      return (
        <div className="flex h-24 w-48 overflow-hidden rounded-lg border border-line bg-canvas shadow-tk-xs">
          <div className="w-11 border-r border-line bg-surface p-1.5">
            <div className="h-2.5 w-full rounded bg-brand" />
            <div className="mt-2 space-y-1">
              <div className="h-1.5 w-full rounded bg-brand-soft dark:bg-brand/30" />
              <div className="h-1.5 w-3/4 rounded bg-muted" />
              <div className="h-1.5 w-4/5 rounded bg-muted" />
            </div>
          </div>
          <div className="flex flex-1 flex-col">
            <div className="flex h-5 items-center justify-between border-b border-line bg-surface px-2">
              <span className="h-1.5 w-10 rounded bg-muted" />
              <span className="h-2.5 w-7 rounded-full bg-amber-400/50" />
            </div>
            <div className="flex flex-1">
              <div className="flex-1 p-2">
                <div className="h-full rounded border border-dashed border-line-strong bg-surface/60" />
              </div>
              <div className="w-12 border-l border-line bg-surface p-1.5">
                <div className="h-2 w-6 rounded bg-brand/60" />
                <div className="mt-1.5 h-5 rounded bg-muted" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'ai-panel':
      return (
        <div className="w-44 overflow-hidden rounded-xl border border-line bg-surface shadow-tk-xs">
          <div className="flex items-center justify-between border-b border-line px-2.5 py-1.5">
            <span className="inline-flex items-center gap-1 text-[9px] font-bold text-fg">
              <Sparkles size={10} className="text-brand" /> Tokeny AI
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </div>
          <div className="space-y-1.5 p-2">
            <div className="ml-auto h-4 w-24 rounded-lg rounded-br-sm bg-brand" />
            <div className="h-6 w-28 rounded-lg rounded-bl-sm border border-line bg-subtle" />
          </div>
        </div>
      );

    case 'ai-image':
      return (
        <div className="w-44 overflow-hidden rounded-xl border border-line bg-surface p-2 shadow-tk-xs">
          <div className="mb-2 flex items-center justify-between text-[9px] font-bold text-fg">
            <span className="inline-flex items-center gap-1">
              <WandSparkles size={10} className="text-brand" /> AI 绘画
            </span>
            <span className="font-mono text-[8px] text-brand">16:9</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <div className="h-11 rounded-md bg-gradient-to-br from-indigo-500 via-violet-500 to-sky-400" />
            <div className="h-11 rounded-md bg-gradient-to-br from-slate-800 via-indigo-900 to-cyan-700" />
            <div className="flex h-11 items-center justify-center rounded-md border border-dashed border-line-strong text-fg-dim">
              <ImagePlus size={12} />
            </div>
          </div>
        </div>
      );

    case 'typography':
      return (
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-1.5">
            <kbd className="rounded-md border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] font-bold text-fg shadow-[0_1.5px_0_rgb(var(--tkui-border-strong))]">
              ⌘
            </kbd>
            <kbd className="rounded-md border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] font-bold text-fg shadow-[0_1.5px_0_rgb(var(--tkui-border-strong))]">
              K
            </kbd>
          </div>
          <div className="w-40 rounded-lg border border-slate-800 bg-slate-950 p-2 font-mono text-[8.5px] text-indigo-300">
            <div className="mb-1 flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </div>
            <div>const ui = &apos;@tokeny/ui&apos;</div>
          </div>
        </div>
      );

    case 'theme-system':
      return (
        <div className="w-44 space-y-1.5 rounded-lg border border-line bg-surface p-2">
          <div className="flex items-center justify-between">
            <div className="flex gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-teal-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
            </div>
            <span className="font-mono text-[8px] text-fg-dim">0px · 8px · 14px</span>
          </div>
          <div className="grid grid-cols-3 gap-1">
            <span className="h-4 rounded-none border border-line-strong bg-subtle" />
            <span className="h-4 rounded-md border border-brand bg-brand-soft" />
            <span className="h-4 rounded-xl border border-line-strong bg-subtle" />
          </div>
        </div>
      );

    case 'divider':
      return (
        <div className="flex w-40 flex-col gap-3">
          <div className="h-px w-full bg-line-strong" />
          <div className="flex items-center gap-2">
            <span className="h-px flex-1 border-t border-dashed border-line-strong" />
            <span className="text-[9px] font-semibold text-fg-muted">分区</span>
            <span className="h-px flex-1 border-t border-dashed border-line-strong" />
          </div>
          <div className="h-px w-full bg-gradient-to-r from-transparent via-brand to-transparent" />
        </div>
      );

    case 'splitter':
      return (
        <div className="flex h-20 w-44 overflow-hidden rounded-xl border border-line bg-surface shadow-tk-xs">
          <div className="flex w-[42%] flex-col gap-1.5 bg-subtle/70 p-2">
            <div className="h-2 w-10 rounded bg-brand/30" />
            <div className="h-2 w-12 rounded bg-muted" />
            <div className="h-2 w-8 rounded bg-muted" />
          </div>
          <div className="flex w-2 items-center justify-center border-x border-line bg-brand/10">
            <span className="h-5 w-0.5 rounded-full bg-brand" />
          </div>
          <div className="flex-1 p-2">
            <div className="h-full rounded-md border border-dashed border-line-strong bg-subtle/40" />
          </div>
        </div>
      );

    case 'color-picker':
      return (
        <div className="w-40 rounded-xl border border-line bg-surface p-2.5 shadow-tk-xs">
          <div className="mb-2 flex items-center justify-between rounded-md border border-line bg-subtle px-2 py-1">
            <span className="h-3 w-3 rounded bg-brand" />
            <span className="font-mono text-[9px] font-bold text-fg">#4F46E5</span>
          </div>
          <div className="grid grid-cols-6 gap-1">
            {['#4F46E5', '#7C3AED', '#0D9488', '#F59E0B', '#EF4444', '#0F172A'].map((c) => (
              <span key={c} style={{ backgroundColor: c }} className="h-4 rounded" />
            ))}
          </div>
        </div>
      );

    case 'tag-input':
      return (
        <div className="flex w-44 flex-wrap items-center gap-1 rounded-lg border border-brand bg-surface p-2 ring-2 ring-brand/15">
          <span className="rounded bg-brand-soft px-1.5 py-0.5 text-[9px] font-semibold text-brand-text dark:bg-brand/20">
            AI 架构 ×
          </span>
          <span className="rounded bg-brand-soft px-1.5 py-0.5 text-[9px] font-semibold text-brand-text dark:bg-brand/20">
            Design ×
          </span>
          <span className="h-3 w-px bg-brand" />
        </div>
      );

    case 'rate-otp':
      return (
        <div className="flex flex-col items-center gap-2.5">
          <div className="flex items-center gap-0.5 text-amber-400">
            {'★★★★☆'.split('').map((s, i) => (
              <span key={i} className="text-sm leading-none">{s}</span>
            ))}
          </div>
          <div className="flex items-center gap-1">
            {['4', '8', '2', '·'].map((n, i) => (
              <span
                key={i}
                className={`flex h-6 w-5 items-center justify-center rounded border font-mono text-[10px] font-bold ${
                  i === 2 ? 'border-brand bg-brand-soft/40 text-brand' : 'border-line-strong bg-surface text-fg'
                }`}
              >
                {n}
              </span>
            ))}
          </div>
        </div>
      );

    case 'descriptions':
      return (
        <div className="w-44 overflow-hidden rounded-lg border border-line bg-surface text-[9px]">
          {[
            ['引擎', 'Tokeny Core'],
            ['状态', '运行中'],
            ['延迟', '14ms'],
          ].map(([k, v]) => (
            <div key={k} className="flex border-b border-line last:border-b-0">
              <span className="w-12 bg-subtle px-2 py-1 font-semibold text-fg-muted">{k}</span>
              <span className="flex-1 px-2 py-1 font-medium text-fg">{v}</span>
            </div>
          ))}
        </div>
      );

    case 'timeline':
      return (
        <div className="w-40 space-y-2">
          {[
            ['bg-emerald-500', '需求评审通过'],
            ['bg-brand', 'AI 正在生成'],
            ['bg-line-strong', '灰度发布'],
          ].map(([dot, text], idx) => (
            <div key={text} className="flex items-center gap-2 text-[10px]">
              <span className={`h-2 w-2 rounded-full ${dot} ${idx === 1 ? 'ring-4 ring-brand/20' : ''}`} />
              <span className={idx === 2 ? 'text-fg-dim' : 'font-semibold text-fg'}>{text}</span>
            </div>
          ))}
        </div>
      );

    case 'image-preview':
      return (
        <div className="relative h-20 w-40 overflow-hidden rounded-xl border border-line bg-slate-950 p-2">
          <div className="h-full w-full rounded-lg bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 opacity-90" />
          <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/70 px-2.5 py-0.5 font-mono text-[8px] text-white">
            <span>−</span>
            <span>125%</span>
            <span>+</span>
          </div>
        </div>
      );

    case 'popconfirm':
      return (
        <div className="w-40 rounded-xl border border-line bg-elevated p-2.5 shadow-tk-sm">
          <div className="text-[10px] font-bold text-fg">确认删除该项目？</div>
          <div className="mt-2 flex justify-end gap-1">
            <span className="rounded bg-muted px-1.5 py-0.5 text-[8.5px] text-fg-muted">取消</span>
            <span className="rounded bg-red-600 px-1.5 py-0.5 text-[8.5px] font-semibold text-white">删除</span>
          </div>
        </div>
      );

    case 'result-banner':
      return (
        <div className="flex w-44 flex-col items-center gap-2">
          <div className="w-full rounded-md bg-gradient-to-r from-brand to-brand-deep px-2.5 py-1 text-[9px] font-semibold text-white">
            Tokeny UI v1.0 正式发布

          </div>
          <div className="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
              <Check size={11} />
            </span>
            <span className="text-[10px] font-bold text-fg">发布成功</span>
          </div>
        </div>
      );

    case 'context-menu':
      return (
        <div className="w-36 rounded-lg border border-line bg-elevated p-1.5 shadow-tk-sm">
          <div className="flex items-center justify-between rounded bg-brand-soft px-2 py-1 text-[9px] font-medium text-brand">
            <span>复制节点</span>
            <span className="font-mono text-[8px]">⌘C</span>
          </div>
          <div className="flex items-center justify-between px-2 py-1 text-[9px] text-fg-secondary">
            <span>置于顶层</span>
            <span className="font-mono text-[8px]">]</span>
          </div>
          <div className="my-0.5 h-px bg-line" />
          <div className="px-2 py-0.5 text-[9px] text-rose-500">删除</div>
        </div>
      );

    case 'workspace-cards':
      return (
        <div className="grid w-44 grid-cols-2 gap-2">
          {['架构拓扑', '季度报表'].map((t, i) => (
            <div key={t} className="overflow-hidden rounded-lg border border-line bg-surface">
              <div className={`h-9 ${i === 0 ? 'bg-brand-soft' : 'bg-emerald-500/15'}`} />
              <div className="p-1.5 text-[8.5px] font-semibold text-fg">{t}</div>
            </div>
          ))}
        </div>
      );

    case 'kanban-board':
      return (
        <div className="grid w-44 grid-cols-3 gap-1.5">
          {['bg-slate-400', 'bg-brand', 'bg-emerald-500'].map((dot, idx) => (
            <div key={dot} className="rounded-lg border border-line bg-subtle p-1.5">
              <div className="mb-1 flex items-center gap-1">
                <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
                <span className="h-1.5 w-7 rounded bg-muted" />
              </div>
              <div className="space-y-1">
                <div className="h-4 rounded border border-line bg-surface" />
                {idx < 2 && <div className="h-3.5 rounded border border-line bg-surface" />}
              </div>
            </div>
          ))}
        </div>
      );

    case 'editor-primitives':
      return (
        <div className="flex w-44 flex-col gap-2">
          <div className="mx-auto inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2 py-1 font-mono text-[9.5px] text-fg shadow-tk-xs">
            <span>-</span>
            <span className="font-semibold text-brand">100%</span>
            <span>+</span>
          </div>
          <div className="flex h-5 items-center justify-between rounded border border-line bg-surface px-2 text-[8px] text-fg-muted">
            <span>24 图元 · 12 连线</span>
            <span>60 FPS</span>
          </div>
        </div>
      );

    case 'pro-slider':
      return (
        <div className="w-40 space-y-2 rounded-lg border border-line bg-surface p-2.5">
          <div className="flex justify-between text-[9px]">
            <span className="text-fg-secondary">色温</span>
            <span className="font-mono text-fg">+18</span>
          </div>
          <div
            className="relative h-1.5 rounded-full"
            style={{ background: 'linear-gradient(90deg,#3b82f6,#94a3b8,#f59e0b)' }}
          >
            <span className="absolute left-[64%] top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-white" />
          </div>
        </div>
      );

    case 'find-shortcuts':
      return (
        <div className="flex w-44 flex-col gap-1.5">
          <div className="flex items-center justify-between rounded-lg border border-line bg-elevated px-2 py-1 text-[9px] text-fg-muted shadow-tk-xs">
            <span>Gateway</span>
            <span className="font-mono text-brand">2 / 5</span>
          </div>
          <div className="flex justify-center gap-1">
            <span className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[8.5px] text-fg">⌘</span>
            <span className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[8.5px] text-fg">F</span>
          </div>
        </div>
      );

    case 'layer-tree':
      return (
        <div className="w-40 space-y-1 rounded-lg border border-line bg-surface p-2">
          <div className="flex items-center justify-between rounded bg-brand-soft px-1.5 py-0.5 text-[9px] font-medium text-brand">
            <span>核心网关组</span>
            <span className="text-[8px]">👁</span>
          </div>
          <div className="pl-3 text-[8.5px] text-fg-secondary">↳ API 路由层</div>
          <div className="pl-3 text-[8.5px] text-fg-muted">↳ 背景网格</div>
        </div>
      );

    case 'space-auth':
      return (
        <div className="flex w-44 flex-col gap-1.5">
          <div className="flex items-center gap-2 rounded-lg border border-line bg-surface px-2.5 py-1.5">
            <span className="h-5 w-5 rounded-md bg-brand text-center text-[9px] font-bold leading-5 text-white">T</span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[9.5px] font-semibold text-fg">产品研发团队</div>
              <div className="text-[8px] text-fg-muted">团队空间 · 8人</div>
            </div>
          </div>
        </div>
      );

    case 'collab-notify':
      return (
        <div className="flex items-center gap-3">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-[11px] text-fg">
            🔔
            <span className="absolute -right-1 -top-1 rounded-full bg-rose-600 px-1 text-[8px] font-bold text-white">3</span>
          </div>
          <div className="rounded-lg border border-line bg-surface px-2.5 py-1.5 text-[9px] text-fg-secondary">
            邀请链接 · 7天有效
          </div>
        </div>
      );

    case 'ai-copilot-kit':
      return (
        <div className="w-44 space-y-1.5 rounded-lg border border-brand/30 bg-brand-soft/30 p-2">
          <div className="flex items-center justify-between text-[9px] font-semibold text-fg">
            <span>AI 变更提案</span>
            <span className="font-mono text-[8px] text-fg-muted">Rev.12</span>
          </div>
          <div className="flex gap-1 text-[8px]">
            <span className="rounded bg-emerald-500/15 px-1 text-emerald-600">新增 2</span>
            <span className="rounded bg-brand-soft px-1 text-brand">调整 3</span>
          </div>
        </div>
      );

    case 'ai-embedded':
      return (
        <div className="w-44 space-y-1.5 rounded-lg border border-dashed border-brand/55 bg-brand-soft/25 p-2">
          <div className="flex items-center justify-between text-[8.5px]">
            <span className="rounded bg-brand-soft px-1 py-0.5 font-semibold text-brand">AI 建议</span>
            <div className="flex gap-1">
              <span className="rounded border border-line bg-surface px-1 text-fg-muted">撤回</span>
              <span className="rounded bg-brand px-1 font-semibold text-white">采纳</span>
            </div>
          </div>
          <div className="h-2 w-4/5 rounded bg-muted" />
          <div className="h-2 w-3/5 rounded bg-muted/70" />
        </div>
      );

    case 'ai-generative-ui':
      return (
        <div className="w-44 space-y-1.5 rounded-lg border border-line bg-surface p-2">
          <div className="flex items-center justify-between text-[8px] font-mono text-fg-dim">
            <span>JSON → UI</span>
            <span className="rounded bg-emerald-500/15 px-1 text-emerald-600">13 Blocks</span>
          </div>
          <div className="grid grid-cols-2 gap-1">
            <div className="rounded border border-line bg-subtle p-1">
              <div className="h-1.5 w-6 rounded bg-fg-dim/50" />
              <div className="mt-1 h-2.5 w-10 rounded bg-brand/70" />
            </div>
            <div className="rounded border border-line bg-subtle p-1">
              <div className="h-1.5 w-7 rounded bg-fg-dim/50" />
              <div className="mt-1 h-2.5 w-8 rounded bg-emerald-500/70" />
            </div>
          </div>
        </div>
      );

    case 'adaptive-shell':
      return (
        <div className="flex items-end gap-2">
          <div className="flex h-16 w-10 flex-col justify-between rounded-lg border border-line bg-surface p-1 shadow-tk-xs">
            <div className="h-1.5 w-5 rounded bg-brand/60" />
            <div className="flex justify-around border-t border-line pt-1">
              <span className="h-1.5 w-2.5 rounded-full bg-brand" />
              <span className="h-1.5 w-1.5 rounded-full bg-line-strong" />
              <span className="h-1.5 w-1.5 rounded-full bg-line-strong" />
            </div>
          </div>
          <div className="flex h-16 w-16 overflow-hidden rounded-lg border border-line bg-surface shadow-tk-xs">
            <div className="flex w-4 flex-col items-center gap-1 border-r border-line bg-subtle py-1.5">
              <span className="h-2 w-2 rounded-full bg-brand" />
              <span className="h-1.5 w-1.5 rounded-full bg-line-strong" />
            </div>
            <div className="flex-1 p-1.5">
              <div className="h-2 w-7 rounded bg-muted" />
            </div>
          </div>
          <div className="flex h-16 w-20 overflow-hidden rounded-lg border border-line bg-surface shadow-tk-xs">
            <div className="w-6 border-r border-line bg-subtle p-1">
              <div className="h-1.5 w-full rounded bg-brand/70" />
            </div>
            <div className="flex-1 p-1.5">
              <div className="h-2 w-9 rounded bg-muted" />
            </div>
          </div>
        </div>
      );

    default:
      return <div className="h-12 w-24 rounded-lg bg-muted" />;
  }
}
