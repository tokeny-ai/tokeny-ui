import { type ReactNode } from 'react';
import type { Tone } from '../lib/types';
import { type AiProposalChange, type AiProposalStatus } from './AiCopilotBlocks';
import { type AiThoughtStep } from './AiInline';
import { type ButtonVariant } from './Button';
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
    badges?: Array<{
        label: string;
        tone?: Tone;
    }>;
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
export type AiBuiltInBlockNode = AiStackBlock | AiGridBlock | AiTextBlock | AiAlertBlock | AiCardBlock | AiMetricsBlock | AiDescriptionsBlock | AiTableBlock | AiTimelineBlock | AiProgressBlock | AiProposalBlock | AiThoughtBlock | AiActionsBlock;
export type AiBlockNode = AiBuiltInBlockNode | AiCustomBlock;
export interface AiBlockActionContext {
    dispatch: (action: string, payload?: Record<string, unknown>, node?: AiBlockNode) => void;
    renderNode: (node: AiBlockNode, key: string) => ReactNode;
}
export type AiBlockCustomRenderer = (node: AiCustomBlock, ctx: AiBlockActionContext) => ReactNode;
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
export declare const AI_BLOCK_CATALOG_SCHEMA: {
    readonly version: "1.0";
    readonly library: "@tokeny/ui";
    readonly description: "Component-constrained Generative UI catalog for @tokeny/ui. Emit a JSON array of block objects using ONLY these declared types.";
    readonly blocks: {
        readonly stack: {
            readonly props: "direction?: \"vertical\"|\"horizontal\", gap?: \"sm\"|\"md\"|\"lg\", children: AiBlockNode[]";
        };
        readonly grid: {
            readonly props: "columns?: 1|2|3, gap?: \"sm\"|\"md\"|\"lg\", children: AiBlockNode[]";
        };
        readonly text: {
            readonly props: "heading?: string, body?: string, badges?: Array<{ label: string, tone?: Tone }>";
        };
        readonly alert: {
            readonly props: "tone?: Tone, title: string, description?: string, action?: ActionButton";
        };
        readonly card: {
            readonly props: "title?: string, description?: string, badge?: string, badgeTone?: Tone, children?: AiBlockNode[], actions?: ActionButton[]";
        };
        readonly metrics: {
            readonly props: "columns?: 1|2|3, items: Array<{ label, value, prefix?, suffix?, delta?, deltaTone?, sparkline?: number[] }>";
        };
        readonly descriptions: {
            readonly props: "title?: string, columns?: 1|2|3, bordered?: boolean, items: Array<{ label, value, span? }>";
        };
        readonly table: {
            readonly props: "title?: string, columns: Array<{ key, label, align?, badge? }>, rows: Record[], rowAction?: string";
        };
        readonly timeline: {
            readonly props: "items: Array<{ title, description?, time?, tone?, active? }>";
        };
        readonly progress: {
            readonly props: "items: Array<{ label, value: number, tone?: \"brand\"|\"success\"|\"warning\"|\"danger\" }>";
        };
        readonly proposal: {
            readonly props: "title?, baseRevision?, impactSummary?, changes: Array<{ op, summary }>, status?, applyAction?, rejectAction?";
        };
        readonly thought: {
            readonly props: "title?, status?: \"thinking\"|\"done\"|\"error\", durationMs?, steps: AiThoughtStep[]";
        };
        readonly actions: {
            readonly props: "align?: \"start\"|\"end\", buttons: Array<{ label, action, payload?, variant? }>";
        };
    };
};
/**
 * 容错解析 Agent 返回的结构化块（支持 JSON 字符串、Markdown ```json 代码块、单块对象或 { blocks: [] }）。
 */
export declare function parseAiBlocks(input: unknown): AiBlockNode[];
export declare function AiBlockRenderer({ blocks, customRenderers, onAction, autoDispatchWorkspaceActions, streaming, className, testId, }: AiBlockRendererProps): import("react").JSX.Element;
