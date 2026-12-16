---
name: tokeny-ui
description: Authoring and reviewing React/Tailwind UI with @tokeny/ui (v1.0.0): pure flat Precision Studio tokens, AdaptiveNavigationShell/AdaptiveSheet, business-embedded AI primitives (AiWorkspaceProvider, AiDraftHighlight, AiGhostInput, AiApprovalBar), and AiBlockRenderer Generative UI.
---

# @tokeny/ui Authoring Skill (v1.0.0)

Always consult `@tokeny/ui/llms.txt` (overview) or `@tokeny/ui/manifest.json` (exact props) before inventing components or styles.

## Non-Negotiable Visual & Architecture Rules
1. Pure Flat Neutral Enterprise aesthetic (Arco-calibrated): pure white light (`#FFFFFF` / `#F7F8FA` / `#F2F3F5`) and pure zero-blue charcoal dark (`#17171A` / `#232324` / `#2A2A2B` / `#2E2E30`) by default; NEVER add glossy `inset 0 1px 0` top bevel lines or `shadow-tk-brand` colored neon glows.
2. Filled-neutral borderless controls by default (`bg-muted` with `border-transparent`, revealing crisp `border-brand` + `bg-surface` on focus) to eliminate nested box-in-box border clutter; reserve `1px` borders for structural cards, dialogs, and outline buttons.
3. Use semantic design tokens (`bg-canvas`, `bg-surface`, `bg-subtle`, `bg-elevated`, `bg-muted`, `text-fg`, `text-fg-secondary`, `text-fg-muted`, `border-line`, `bg-brand`, `bg-brand-soft`, `text-brand-text`) so all Light/Dark surfaces stay aligned.
4. For multi-device workspaces (mobile/embedded/tablet/desktop), prefer `AdaptiveNavigationShell` instead of hand-wiring separate sidebars, rails, and bottom bars.
5. For modals/forms that must work on mobile and embedded narrow panes, prefer `AdaptiveSheet` (auto BottomSheet on compact, Dialog on medium/expanded).
6. For embedded or split-pane drawers, use `<Drawer contained />` or `AdaptiveNavigationShell` (defaults to `drawerScope="container"`).
7. For conversational AI assistants, use `<AiAssistantShell>` + `<AiPanel>` (DiagramForge 3-state standard: floating FAB launcher -> floating window <-> resizable right-docked sidebar with zero-remount switching, 44px multi-session header, borderless AI prose stream, collapsible thinking/tool rows, and all-in-one bottom composer).
8. For business-embedded AI, wrap pages in `<AiWorkspaceProvider>`, expose selection via `useAiContext`, register safe frontend mutations via `useAiAction` (with `requiresApproval: true` for writes), mark AI-modified fields with `AiDraftHighlight`, and render structured agent responses with `AiBlockRenderer` (never raw HTML).
9. Honor keyboard accessibility & CJK IME safety: use built-in `@tokeny/ui` inputs, Popover/FloatingSurface overlays, and `data-slot` / `data-state` attributes for verification.

## Anti-Patterns
- Do not use Hand-writing raw `<div className="fixed inset-0 bg-black/50">` modals. Use `Dialog`, `ConfirmDialog`, `PromptDialog`, `Drawer`, or `AdaptiveSheet`.
- Do not use Hardcoding `#ffffff` / `#0f172a` / `bg-white` / `bg-slate-900`. Use Semantic tokens (`bg-surface`, `bg-canvas`, `bg-elevated`, `text-fg`, `border-line`).
- Do not use Rendering LLM HTML via `dangerouslySetInnerHTML`. Use `<AiBlockRenderer blocks={parseAiBlocks(output)} />` with built-in or custom whitelisted renderers.
- Do not use Isolated AI chat sidebar with duplicated context props everywhere. Use `<AiWorkspaceProvider>` + `useAiContext` + `useAiAction` + `<AiApprovalBar />`.
- Do not use Glossy bevel shadows or neon brand drop shadows on flat surfaces. Use 1px borders (`border-line`) + 5-tier tonal surface contrast (`canvas` -> `surface` -> `subtle` -> `elevated` -> `muted`).

## Embedded AI Integration Pattern
1. Wrap the workspace root in `<AiWorkspaceProvider>`.
2. Call `useAiContext({ id, label, value, data })` inside selection-bearing components (tables, editors, detail drawers).
3. Register safe UI mutations via `useAiAction({ name, title, description, parameters, requiresApproval, handler })` and return `{ summary, undo }` for rollback.
4. Mount `<AiApprovalBar />` above the main work area for human-in-the-loop review and one-click undo.
5. Wrap AI-generated/edited field values with `<AiDraftHighlight active={isDraft} previousSummary={old} onAccept={...} onReject={...}>`.
6. Render structured agent responses with `<AiBlockRenderer blocks={parseAiBlocks(raw)} />` instead of raw HTML.

## Verification Hooks (`data-slot` & `data-state`)
Use semantic `data-slot`, `data-state`, `data-width-class`, and `data-testid` attributes instead of brittle Tailwind class selectors when verifying UI in Playwright or headless browsers.
