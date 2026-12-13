import { type ReactNode } from 'react';
import { cn } from '../lib/cn';
import type { Tone } from '../lib/types';
import { useAiWorkspaceOptional } from '../lib/aiWorkspace';
import { AiProposalCard, type AiProposalChange, type AiProposalStatus } from './AiCopilotBlocks';
import { AiThoughtChain, type AiThoughtStep } from './AiInline';
import { Badge } from './Badge';
import { Button, type ButtonVariant } from './Button';
import {
  Alert,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Progress,
  Skeleton,
  Statistic,
} from './DataDisplay';
import { Descriptions, Timeline } from './RichDisplay';

/* ─────────────────────────────────────────────────────────────────────────────
 * AiBlockRenderer — Component-Constrained Generative UI (A2UI / json-render style)
 *
 * Renders declarative JSON UI trees emitted by an AI agent strictly through
 * @tokeny/ui's trusted component catalog — zero raw HTML injection, zero visual
 * drift, tolerant of streaming/partial payloads, extensible via customRenderers.
 * ───────────────────────────────────────────────────────────────────────────── */

export interface AiBlockActionButton {
  label: string;
  action: string;
  payload?: Record<string, unknown>;
  variant?: ButtonVariant;
  disabled?: boolean;
}

export interface AiStackBlock {
  type: 'stack';
  id?: string;
  direction?: 'vertical' | 'horizontal';
  gap?: 'sm' | 'md' | 'lg';
  children: AiBlockNode[];
}

export interface AiGridBlock {
  type: 'grid';
  id?: string;
  columns?: 1 | 2 | 3;
  gap?: 'sm' | 'md' | 'lg';
  children: AiBlockNode[];
}

export interface AiTextBlock {
  type: 'text';
  id?: string;
  heading?: string;
  body?: string;
  badges?: Array<{ label: string; tone?: Tone }>;
}

export interface AiAlertBlock {
  type: 'alert';
  id?: string;
  tone?: Tone;
  title: string;
  description?: string;
  action?: AiBlockActionButton;
}

export interface AiCardBlock {
  type: 'card';
  id?: string;
  title?: string;
  description?: string;
  badge?: string;
  badgeTone?: Tone;
  children?: AiBlockNode[];
  actions?: AiBlockActionButton[];
}

export interface AiMetricsBlock {
  type: 'metrics';
  id?: string;
  columns?: 1 | 2 | 3;
  items: Array<{
    label: string;
    value: string | number;
    prefix?: string;
    suffix?: string;
    delta?: string;
    deltaTone?: 'success' | 'danger' | 'neutral';
    sparkline?: number[];
  }>;
}

export interface AiDescriptionsBlock {
  type: 'descriptions';
  id?: string;
  title?: string;
  columns?: 1 | 2 | 3;
  bordered?: boolean;
  items: Array<{
    key?: string;
    label: string;
    value: string;
    span?: 1 | 2 | 3;
  }>;
}

export interface AiTableBlock {
  type: 'table';
  id?: string;
  title?: string;
  columns: Array<{
    key: string;
    label: string;
    align?: 'left' | 'center' | 'right';
    badge?: boolean;
  }>;
  rows: Array<Record<string, string | number | boolean | null | undefined>>;
  rowAction?: string;
}

export interface AiTimelineBlock {
  type: 'timeline';
  id?: string;
  items: Array<{
    id?: string;
    title: string;
    description?: string;
    time?: string;
    tone?: Tone;
    active?: boolean;
  }>;
}

export interface AiProgressBlock {
  type: 'progress';
  id?: string;
  items: Array<{
    label: string;
    value: number;
    tone?: 'brand' | 'success' | 'warning' | 'danger';
  }>;
}

export interface AiProposalBlock {
  type: 'proposal';
  id?: string;
  title?: string;
  baseRevision?: string;
  impactSummary?: string;
  changes: AiProposalChange[];
  status?: AiProposalStatus;
  applyAction?: string;
  rejectAction?: string;
  payload?: Record<string, unknown>;
}

export interface AiThoughtBlock {
  type: 'thought';
  id?: string;
  title?: string;
  status?: 'thinking' | 'done' | 'error';
  durationMs?: number;
  defaultOpen?: boolean;
  steps: AiThoughtStep[];
}

export interface AiActionsBlock {
  type: 'actions';
  id?: string;
  align?: 'start' | 'end';
  buttons: AiBlockActionButton[];
}

export interface AiCustomBlock {
  type: string;
  id?: string;
  [key: string]: unknown;
}

export type AiBuiltInBlockNode =
  | AiStackBlock
  | AiGridBlock
  | AiTextBlock
  | AiAlertBlock
  | AiCardBlock
  | AiMetricsBlock
  | AiDescriptionsBlock
  | AiTableBlock
  | AiTimelineBlock
  | AiProgressBlock
  | AiProposalBlock
  | AiThoughtBlock
  | AiActionsBlock;

export type AiBlockNode = AiBuiltInBlockNode | AiCustomBlock;

export interface AiBlockActionContext {
  dispatch: (action: string, payload?: Record<string, unknown>, node?: AiBlockNode) => void;
  renderNode: (node: AiBlockNode, key: string) => ReactNode;
}

export type AiBlockCustomRenderer = (
  node: AiCustomBlock,
  ctx: AiBlockActionContext,
) => ReactNode;

export interface AiBlockRendererProps {
  /** 结构化 UI 块数组（或单块）；支持直接传入流式解析中的部分块 */
  blocks: AiBlockNode | AiBlockNode[];
  /** 业务自定义块渲染器（按 block.type 扩展产品专属卡片，如架构图预览/甘特迷你图） */
  customRenderers?: Record<string, AiBlockCustomRenderer>;
  /** 统一动作回调（按钮点击、表格行点击、Proposal 应用/拒绝） */
  onAction?: (action: string, payload?: Record<string, unknown>, node?: AiBlockNode) => void;
  /** 若处于 AiWorkspaceProvider 内且动作名已通过 useAiAction 注册，是否自动派发（默认 true） */
  autoDispatchWorkspaceActions?: boolean;
  /** 流式输出中时在末尾展示克制的扁平骨架占位 */
  streaming?: boolean;
  className?: string;
  testId?: string;
}

/** 面向后端 Agent / LLM System Prompt 的标准生成式 UI 白名单 Schema 摘要 */
export const AI_BLOCK_CATALOG_SCHEMA = {
  version: '1.0',
  library: '@tokeny/ui',
  description:
    'Component-constrained Generative UI catalog for @tokeny/ui. Emit a JSON array of block objects using ONLY these declared types.',
  blocks: {
    stack: { props: 'direction?: "vertical"|"horizontal", gap?: "sm"|"md"|"lg", children: AiBlockNode[]' },
    grid: { props: 'columns?: 1|2|3, gap?: "sm"|"md"|"lg", children: AiBlockNode[]' },
    text: { props: 'heading?: string, body?: string, badges?: Array<{ label: string, tone?: Tone }>' },
    alert: { props: 'tone?: Tone, title: string, description?: string, action?: ActionButton' },
    card: { props: 'title?: string, description?: string, badge?: string, badgeTone?: Tone, children?: AiBlockNode[], actions?: ActionButton[]' },
    metrics: { props: 'columns?: 1|2|3, items: Array<{ label, value, prefix?, suffix?, delta?, deltaTone?, sparkline?: number[] }>' },
    descriptions: { props: 'title?: string, columns?: 1|2|3, bordered?: boolean, items: Array<{ label, value, span? }>' },
    table: { props: 'title?: string, columns: Array<{ key, label, align?, badge? }>, rows: Record[], rowAction?: string' },
    timeline: { props: 'items: Array<{ title, description?, time?, tone?, active? }>' },
    progress: { props: 'items: Array<{ label, value: number, tone?: "brand"|"success"|"warning"|"danger" }>' },
    proposal: { props: 'title?, baseRevision?, impactSummary?, changes: Array<{ op, summary }>, status?, applyAction?, rejectAction?' },
    thought: { props: 'title?, status?: "thinking"|"done"|"error", durationMs?, steps: AiThoughtStep[]' },
    actions: { props: 'align?: "start"|"end", buttons: Array<{ label, action, payload?, variant? }>' },
  },
} as const;

/**
 * 容错解析 Agent 返回的结构化块（支持 JSON 字符串、Markdown ```json 代码块、单块对象或 { blocks: [] }）。
 */
export function parseAiBlocks(input: unknown): AiBlockNode[] {
  let value: unknown = input;
  if (typeof value === 'string') {
    const trimmed = value
      .trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();
    if (!trimmed) return [];
    try {
      value = JSON.parse(trimmed);
    } catch {
      return [];
    }
  }

  if (Array.isArray(value)) {
    return value.filter(
      (item): item is AiBlockNode =>
        Boolean(item) && typeof item === 'object' && typeof (item as { type?: unknown }).type === 'string',
    );
  }

  if (value && typeof value === 'object') {
    const obj = value as { blocks?: unknown; type?: unknown };
    if (Array.isArray(obj.blocks)) {
      return parseAiBlocks(obj.blocks);
    }
    if (typeof obj.type === 'string') {
      return [obj as AiBlockNode];
    }
  }

  return [];
}

const GAP_CLS = {
  sm: 'gap-2',
  md: 'gap-3',
  lg: 'gap-4',
} as const;

const GRID_COLS = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
} as const;

const VALID_TONES = new Set<Tone>(['neutral', 'brand', 'success', 'warning', 'danger', 'info']);

function safeTone(tone: unknown, fallback: Tone = 'neutral'): Tone {
  return typeof tone === 'string' && VALID_TONES.has(tone as Tone) ? (tone as Tone) : fallback;
}

export function AiBlockRenderer({
  blocks,
  customRenderers,
  onAction,
  autoDispatchWorkspaceActions = true,
  streaming = false,
  className,
  testId,
}: AiBlockRendererProps) {
  const ws = useAiWorkspaceOptional();
  const list = Array.isArray(blocks) ? blocks : blocks ? [blocks] : [];

  const dispatch = (action: string, payload?: Record<string, unknown>, node?: AiBlockNode) => {
    onAction?.(action, payload, node);
    if (autoDispatchWorkspaceActions && ws) {
      const hasRegistered = ws.actions.some((item) => item.name === action);
      if (hasRegistered) {
        void ws.invokeAction(action, payload ?? {});
      }
    }
  };

  const renderNode = (node: AiBlockNode, key: string): ReactNode => {
    if (!node || typeof node !== 'object' || typeof node.type !== 'string') return null;

    const custom = customRenderers?.[node.type];
    if (custom) {
      return (
        <div key={key} data-slot="ai-block" data-block-type={node.type}>
          {custom(node as AiCustomBlock, { dispatch, renderNode })}
        </div>
      );
    }

    switch (node.type) {
      case 'stack': {
        const b = node as AiStackBlock;
        const children = Array.isArray(b.children) ? b.children : [];
        return (
          <div
            key={key}
            data-slot="ai-block"
            data-block-type="stack"
            className={cn(
              'flex',
              b.direction === 'horizontal' ? 'flex-wrap items-stretch' : 'flex-col',
              GAP_CLS[b.gap ?? 'md'],
            )}
          >
            {children.map((child, idx) => renderNode(child, `${key}-s-${child.id ?? idx}`))}
          </div>
        );
      }

      case 'grid': {
        const b = node as AiGridBlock;
        const children = Array.isArray(b.children) ? b.children : [];
        const cols = b.columns === 1 || b.columns === 3 ? b.columns : 2;
        return (
          <div
            key={key}
            data-slot="ai-block"
            data-block-type="grid"
            className={cn('grid', GRID_COLS[cols], GAP_CLS[b.gap ?? 'md'])}
          >
            {children.map((child, idx) => renderNode(child, `${key}-g-${child.id ?? idx}`))}
          </div>
        );
      }

      case 'text': {
        const b = node as AiTextBlock;
        return (
          <div key={key} data-slot="ai-block" data-block-type="text" className="space-y-1.5">
            {b.heading && (
              <h4 className="tk-heading-balance text-sm font-bold text-fg">{b.heading}</h4>
            )}
            {b.body && (
              <p className="whitespace-pre-wrap text-xs leading-relaxed text-fg-secondary">
                {b.body}
              </p>
            )}
            {Array.isArray(b.badges) && b.badges.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {b.badges.map((item, idx) => (
                  <Badge key={`${key}-b-${idx}`} size="sm" tone={safeTone(item.tone)}>
                    {item.label}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        );
      }

      case 'alert': {
        const b = node as AiAlertBlock;
        if (!b.title) return null;
        return (
          <div key={key} data-slot="ai-block" data-block-type="alert">
            <Alert
              tone={safeTone(b.tone, 'info')}
              title={b.title}
              description={b.description}
              action={
                b.action ? (
                  <Button
                    size="sm"
                    variant={b.action.variant ?? 'secondary'}
                    disabled={b.action.disabled}
                    onClick={() => dispatch(b.action!.action, b.action!.payload, node)}
                  >
                    {b.action.label}
                  </Button>
                ) : undefined
              }
            />
          </div>
        );
      }

      case 'card': {
        const b = node as AiCardBlock;
        const children = Array.isArray(b.children) ? b.children : [];
        const actions = Array.isArray(b.actions) ? b.actions : [];
        return (
          <Card key={key} data-slot="ai-block" data-block-type="card">
            {(b.title || b.description || b.badge) && (
              <CardHeader>
                <div className="min-w-0">
                  {b.title && <CardTitle>{b.title}</CardTitle>}
                  {b.description && <CardDescription>{b.description}</CardDescription>}
                </div>
                {b.badge && (
                  <Badge size="sm" tone={safeTone(b.badgeTone, 'brand')}>
                    {b.badge}
                  </Badge>
                )}
              </CardHeader>
            )}
            {children.length > 0 && (
              <CardContent className="space-y-3">
                {children.map((child, idx) => renderNode(child, `${key}-c-${child.id ?? idx}`))}
              </CardContent>
            )}
            {actions.length > 0 && (
              <CardFooter>
                {actions.map((btn, idx) => (
                  <Button
                    key={`${key}-act-${idx}`}
                    size="sm"
                    variant={btn.variant ?? (idx === actions.length - 1 ? 'primary' : 'secondary')}
                    disabled={btn.disabled}
                    onClick={() => dispatch(btn.action, btn.payload, node)}
                  >
                    {btn.label}
                  </Button>
                ))}
              </CardFooter>
            )}
          </Card>
        );
      }

      case 'metrics': {
        const b = node as AiMetricsBlock;
        const items = Array.isArray(b.items) ? b.items : [];
        if (items.length === 0) return null;
        const cols = b.columns === 1 || b.columns === 2 || b.columns === 3
          ? b.columns
          : items.length >= 3
            ? 3
            : items.length === 2
              ? 2
              : 1;
        return (
          <div
            key={key}
            data-slot="ai-block"
            data-block-type="metrics"
            className={cn('grid gap-3', GRID_COLS[cols])}
          >
            {items.map((item, idx) => (
              <Statistic
                key={`${key}-m-${idx}`}
                label={item.label}
                value={item.value}
                prefix={item.prefix}
                suffix={item.suffix}
                delta={item.delta}
                deltaTone={item.deltaTone}
                sparkline={Array.isArray(item.sparkline) ? item.sparkline : undefined}
              />
            ))}
          </div>
        );
      }

      case 'descriptions': {
        const b = node as AiDescriptionsBlock;
        const items = Array.isArray(b.items) ? b.items : [];
        if (items.length === 0) return null;
        return (
          <div key={key} data-slot="ai-block" data-block-type="descriptions">
            <Descriptions
              title={b.title}
              columns={b.columns ?? 2}
              bordered={b.bordered ?? true}
              items={items.map((item, idx) => ({
                key: item.key ?? `${key}-d-${idx}`,
                label: item.label,
                value: item.value,
                span: item.span,
              }))}
            />
          </div>
        );
      }

      case 'table': {
        const b = node as AiTableBlock;
        const columns = Array.isArray(b.columns) ? b.columns : [];
        const rows = Array.isArray(b.rows) ? b.rows : [];
        if (columns.length === 0) return null;
        return (
          <div
            key={key}
            data-slot="ai-block"
            data-block-type="table"
            className="overflow-hidden rounded-xl border border-line bg-surface"
          >
            {b.title && (
              <div className="border-b border-line bg-subtle/60 px-3.5 py-2 text-xs font-bold text-fg">
                {b.title}
              </div>
            )}
            <div className="overflow-x-auto tk-scrollbar">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-line bg-subtle/50 text-[11px] font-semibold text-fg-muted">
                    {columns.map((col) => (
                      <th
                        key={col.key}
                        className={cn(
                          'whitespace-nowrap px-3.5 py-2',
                          col.align === 'right' && 'text-right',
                          col.align === 'center' && 'text-center',
                        )}
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {rows.map((row, rIdx) => (
                    <tr
                      key={`${key}-r-${rIdx}`}
                      onClick={
                        b.rowAction
                          ? () => dispatch(b.rowAction!, { row, index: rIdx }, node)
                          : undefined
                      }
                      className={cn(
                        'transition-colors',
                        b.rowAction && 'cursor-pointer hover:bg-subtle/70',
                      )}
                    >
                      {columns.map((col) => {
                        const cell = row[col.key];
                        const text = cell === null || cell === undefined ? '—' : String(cell);
                        return (
                          <td
                            key={col.key}
                            className={cn(
                              'whitespace-nowrap px-3.5 py-2 text-fg-secondary tabular-nums',
                              col.align === 'right' && 'text-right',
                              col.align === 'center' && 'text-center',
                            )}
                          >
                            {col.badge ? (
                              <Badge size="sm" tone="neutral">
                                {text}
                              </Badge>
                            ) : (
                              text
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      }

      case 'timeline': {
        const b = node as AiTimelineBlock;
        const items = Array.isArray(b.items) ? b.items : [];
        if (items.length === 0) return null;
        return (
          <div key={key} data-slot="ai-block" data-block-type="timeline">
            <Timeline
              items={items.map((item, idx) => ({
                id: item.id ?? `${key}-tl-${idx}`,
                title: item.title,
                description: item.description,
                time: item.time,
                tone: safeTone(item.tone, 'neutral'),
                active: item.active,
              }))}
            />
          </div>
        );
      }

      case 'progress': {
        const b = node as AiProgressBlock;
        const items = Array.isArray(b.items) ? b.items : [];
        if (items.length === 0) return null;
        return (
          <div
            key={key}
            data-slot="ai-block"
            data-block-type="progress"
            className="space-y-3 rounded-xl border border-line bg-surface p-4"
          >
            {items.map((item, idx) => (
              <Progress
                key={`${key}-p-${idx}`}
                label={item.label}
                value={typeof item.value === 'number' ? item.value : 0}
                tone={item.tone ?? 'brand'}
                size="sm"
              />
            ))}
          </div>
        );
      }

      case 'proposal': {
        const b = node as AiProposalBlock;
        const changes = Array.isArray(b.changes) ? b.changes : [];
        return (
          <div key={key} data-slot="ai-block" data-block-type="proposal">
            <AiProposalCard
              title={b.title}
              baseRevision={b.baseRevision}
              impactSummary={b.impactSummary}
              changes={changes}
              status={b.status ?? 'pending'}
              onApply={
                b.applyAction
                  ? () => dispatch(b.applyAction!, b.payload, node)
                  : undefined
              }
              onReject={
                b.rejectAction
                  ? () => dispatch(b.rejectAction!, b.payload, node)
                  : undefined
              }
            />
          </div>
        );
      }

      case 'thought': {
        const b = node as AiThoughtBlock;
        const steps = Array.isArray(b.steps) ? b.steps : [];
        return (
          <div key={key} data-slot="ai-block" data-block-type="thought">
            <AiThoughtChain
              title={b.title}
              status={b.status ?? 'done'}
              durationMs={b.durationMs}
              defaultOpen={b.defaultOpen}
              steps={steps}
            />
          </div>
        );
      }

      case 'actions': {
        const b = node as AiActionsBlock;
        const buttons = Array.isArray(b.buttons) ? b.buttons : [];
        if (buttons.length === 0) return null;
        return (
          <div
            key={key}
            data-slot="ai-block"
            data-block-type="actions"
            className={cn(
              'flex flex-wrap items-center gap-2',
              b.align === 'end' ? 'justify-end' : 'justify-start',
            )}
          >
            {buttons.map((btn, idx) => (
              <Button
                key={`${key}-ab-${idx}`}
                size="sm"
                variant={btn.variant ?? 'secondary'}
                disabled={btn.disabled}
                onClick={() => dispatch(btn.action, btn.payload, node)}
              >
                {btn.label}
              </Button>
            ))}
          </div>
        );
      }

      default:
        return null;
    }
  };

  return (
    <div
      data-slot="ai-block-renderer"
      data-state={streaming ? 'streaming' : 'ready'}
      data-testid={testId}
      className={cn('space-y-3', className)}
    >
      {list.map((node, idx) => renderNode(node, node?.id ?? `block-${idx}`))}
      {streaming && (
        <div
          aria-label="正在流式生成界面块"
          data-slot="ai-block-streaming"
          className="space-y-2 rounded-xl border border-dashed border-line bg-surface/60 p-3.5"
        >
          <Skeleton className="h-3.5 w-1/3" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-3/4" />
        </div>
      )}
    </div>
  );
}
