#!/usr/bin/env node
/**
 * @tokeny/ui — Build-time AI-Native DX Artifact Generator
 *
 * Parses `src/index.ts` via the TypeScript Compiler API + `src/tokens.css` to emit:
 *   1. dist/llms.txt        & public/llms.txt        (concise agent onboarding guide & anti-patterns)
 *   2. dist/llms-full.txt   & public/llms-full.txt   (complete AST-extracted props, hooks & block schemas)
 *   3. dist/manifest.json   & public/manifest.json   (machine-readable JSON catalog for MCP / agents)
 *   4. ai-skill/SKILL.md                             (portable Agent Skill for Tokeny matrix repos)
 *
 * Zero external runtime dependencies — uses the TypeScript compiler already in devDependencies.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SRC_INDEX = path.join(ROOT, 'src', 'index.ts');
const TOKENS_CSS = path.join(ROOT, 'src', 'tokens.css');
const PKG_JSON = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));

const DESIGN_RULES = [
  'Pure Flat Neutral Enterprise aesthetic (Arco-calibrated): pure white light (`#FFFFFF` / `#F7F8FA` / `#F2F3F5`) and pure zero-blue charcoal dark (`#17171A` / `#232324` / `#2A2A2B` / `#2E2E30`) by default; NEVER add glossy `inset 0 1px 0` top bevel lines or `shadow-tk-brand` colored neon glows.',
  'Filled-neutral borderless controls by default (`bg-muted` with `border-transparent`, revealing crisp `border-brand` + `bg-surface` on focus) to eliminate nested box-in-box border clutter; reserve `1px` borders for structural cards, dialogs, and outline buttons.',
  'Use semantic design tokens (`bg-canvas`, `bg-surface`, `bg-subtle`, `bg-elevated`, `bg-muted`, `text-fg`, `text-fg-secondary`, `text-fg-muted`, `border-line`, `bg-brand`, `bg-brand-soft`, `text-brand-text`) so all Light/Dark surfaces stay aligned.',
  'For multi-device workspaces (mobile/embedded/tablet/desktop), prefer `AdaptiveNavigationShell` instead of hand-wiring separate sidebars, rails, and bottom bars.',
  'For modals/forms that must work on mobile and embedded narrow panes, prefer `AdaptiveSheet` (auto BottomSheet on compact, Dialog on medium/expanded).',
  'For embedded or split-pane drawers, use `<Drawer contained />` or `AdaptiveNavigationShell` (defaults to `drawerScope="container"`).',
  'For conversational AI assistants, use `<AiAssistantShell>` + `<AiPanel>` (DiagramForge 3-state standard: floating FAB launcher -> floating window <-> resizable right-docked sidebar with zero-remount switching, 44px multi-session header, borderless AI prose stream, collapsible thinking/tool rows, and all-in-one bottom composer).',
  'For business-embedded AI, wrap pages in `<AiWorkspaceProvider>`, expose selection via `useAiContext`, register safe frontend mutations via `useAiAction` (with `requiresApproval: true` for writes), mark AI-modified fields with `AiDraftHighlight`, and render structured agent responses with `AiBlockRenderer` (never raw HTML).',
  'Honor keyboard accessibility & CJK IME safety: use built-in `@tokeny/ui` inputs, Popover/FloatingSurface overlays, and `data-slot` / `data-state` attributes for verification.',
];

const ANTI_PATTERNS = [
  { avoid: 'Hand-writing raw `<div className="fixed inset-0 bg-black/50">` modals', useInstead: '`Dialog`, `ConfirmDialog`, `PromptDialog`, `Drawer`, or `AdaptiveSheet`' },
  { avoid: 'Hardcoding `#ffffff` / `#0f172a` / `bg-white` / `bg-slate-900`', useInstead: 'Semantic tokens (`bg-surface`, `bg-canvas`, `bg-elevated`, `text-fg`, `border-line`)' },
  { avoid: 'Rendering LLM HTML via `dangerouslySetInnerHTML`', useInstead: '`<AiBlockRenderer blocks={parseAiBlocks(output)} />` with built-in or custom whitelisted renderers' },
  { avoid: 'Isolated AI chat sidebar with duplicated context props everywhere', useInstead: '`<AiWorkspaceProvider>` + `useAiContext` + `useAiAction` + `<AiApprovalBar />`' },
  { avoid: 'Glossy bevel shadows or neon brand drop shadows on flat surfaces', useInstead: '1px borders (`border-line`) + 5-tier tonal surface contrast (`canvas` -> `surface` -> `subtle` -> `elevated` -> `muted`)' },
];

const GENERATIVE_UI_BLOCKS = [
  { type: 'stack', description: 'Vertical/horizontal layout container', props: 'direction?: "vertical"|"horizontal", gap?: "sm"|"md"|"lg", children: AiBlockNode[]' },
  { type: 'grid', description: 'Responsive 1/2/3-column grid', props: 'columns?: 1|2|3, gap?: "sm"|"md"|"lg", children: AiBlockNode[]' },
  { type: 'text', description: 'Structured heading, body, and semantic badges', props: 'heading?: string, body?: string, badges?: Array<{ label, tone? }>' },
  { type: 'alert', description: 'Semantic status alert banner with optional action', props: 'tone?: Tone, title: string, description?: string, action?: ActionButton' },
  { type: 'card', description: 'Titled surface card with nested blocks and footer actions', props: 'title?, description?, badge?, badgeTone?, children?, actions?' },
  { type: 'metrics', description: 'KPI Statistic grid with optional delta and SVG sparkline', props: 'columns?: 1|2|3, items: Array<{ label, value, prefix?, suffix?, delta?, deltaTone?, sparkline?: number[] }>' },
  { type: 'descriptions', description: 'Bordered/borderless key-value detail grid', props: 'title?, columns?: 1|2|3, bordered?, items: Array<{ label, value, span? }>' },
  { type: 'table', description: 'Compact flat table with badge columns and optional rowAction', props: 'title?, columns: Array<{ key, label, align?, badge? }>, rows: Record[], rowAction?' },
  { type: 'timeline', description: 'Chronological milestone or execution log', props: 'items: Array<{ title, description?, time?, tone?, active? }>' },
  { type: 'progress', description: 'Multi-item progress bar breakdown', props: 'items: Array<{ label, value: number, tone?: "brand"|"success"|"warning"|"danger" }>' },
  { type: 'proposal', description: 'Structured diff approval card (`AiProposalCard`)', props: 'title?, baseRevision?, impactSummary?, changes: Array<{ op, summary }>, status?, applyAction?, rejectAction?' },
  { type: 'thought', description: 'Collapsible reasoning & tool-call chain (`AiThoughtChain`)', props: 'title?, status?: "thinking"|"done"|"error", durationMs?, steps: AiThoughtStep[]' },
  { type: 'actions', description: 'Action button row dispatching to `onAction` or `useAiAction`', props: 'align?: "start"|"end", buttons: Array<{ label, action, payload?, variant? }>' },
];

function extractCssTokens(cssText) {
  const lightBlock = cssText.match(/:root,\s*\[data-theme="light"\]\s*\{([\s\S]*?)\n\s*\}/)?.[1] ?? '';
  const darkBlock = cssText.match(/\.dark,\s*\[data-theme="dark"\]\s*\{([\s\S]*?)\n\s*\}/)?.[1] ?? '';
  const parseVars = (block) => {
    const out = {};
    for (const match of block.matchAll(/(--tkui-[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
      out[match[1]] = match[2].trim();
    }
    return out;
  };
  return { light: parseVars(lightBlock), dark: parseVars(darkBlock) };
}

function getJsDocSummary(symbol, checker) {
  const docs = symbol.getDocumentationComment(checker);
  const text = ts.displayPartsToString(docs).replace(/\s+/g, ' ').trim();
  return text || undefined;
}

function cleanTypeString(typeStr) {
  return typeStr
    .replace(/\s+/g, ' ')
    .replace(/import\([^)]+\)\./g, '')
    .trim();
}

function extractPropsFromType(propsType, checker, sourceFile) {
  if (!propsType) return [];
  const props = [];
  const seen = new Set();

  for (const propSym of propsType.getProperties()) {
    const name = propSym.getName();
    if (seen.has(name) || name.startsWith('aria-') || name.startsWith('onAnimation') || name.startsWith('onDrag')) {
      continue;
    }
    // Skip inherited native HTML DOM noise so AI gets high-signal component props
    const decls = propSym.getDeclarations() ?? [];
    const declaredInLib = decls.some((d) => {
      const file = d.getSourceFile().fileName.replace(/\\/g, '/');
      return file.includes('/node_modules/');
    });
    if (declaredInLib && !['className', 'style', 'children', 'disabled', 'placeholder', 'value', 'defaultValue', 'onChange', 'onClick', 'id', 'title'].includes(name)) {
      continue;
    }
    seen.add(name);

    const optional = Boolean(propSym.flags & ts.SymbolFlags.Optional);
    const propType = checker.getTypeOfSymbolAtLocation(propSym, decls[0] ?? sourceFile);
    const typeText = cleanTypeString(
      checker.typeToString(propType, undefined, ts.TypeFormatFlags.NoTruncation),
    );
    const description = getJsDocSummary(propSym, checker);

    props.push({
      name,
      type: typeText.length > 140 ? `${typeText.slice(0, 137)}...` : typeText,
      required: !optional,
      ...(description ? { description } : {}),
    });
  }
  return props;
}

function categorizeSourceFile(relFile) {
  const base = path.basename(relFile, path.extname(relFile));
  const map = {
    Button: 'General',
    Badge: 'General',
    Layout: 'Layout',
    Adaptive: 'Adaptive & Mobile',
    ThemeProvider: 'Foundation',
    ThemeCustomizer: 'Foundation',
    ThemeEditor: 'Foundation',
    themeSystem: 'Foundation',
    FormField: 'Data Entry',
    Input: 'Data Entry',
    Select: 'Data Entry',
    Controls: 'Data Entry',
    RichInputs: 'Data Entry',
    Calendar: 'Data Entry',
    Navigation: 'Navigation',
    Pagination: 'Navigation',
    ContextMenu: 'Navigation',
    DataTable: 'Data Display',
    DataDisplay: 'Data Display',
    RichDisplay: 'Data Display',
    Overlay: 'Feedback & Overlay',
    FloatingSurface: 'Feedback & Overlay',
    ErrorBoundary: 'Feedback & Overlay',
    TokenyShell: 'Tokeny Ecosystem',
    WorkspaceBlocks: 'Tokeny Ecosystem',
    EcosystemBlocks: 'Tokeny Ecosystem',
    EditorPrimitives: 'Editor & Canvas',
    AiPanel: 'AI & Copilot',
    AiAssistantShell: 'AI & Copilot',
    AiImagePanel: 'AI & Copilot',
    AiCopilotBlocks: 'AI & Copilot',
    AiInline: 'AI & Copilot',
    AiBlockRenderer: 'AI & Copilot',
    aiWorkspace: 'AI & Copilot',
    useWindowSizeClass: 'Hooks & Utilities',
    useEscapeStack: 'Hooks & Utilities',
    webPlatform: 'Hooks & Utilities',
    cn: 'Hooks & Utilities',
    types: 'Foundation',
  };
  return map[base] ?? 'General';
}

function analyzeLibrary() {
  const configPath = path.join(ROOT, 'tsconfig.json');
  const configFile = ts.readConfigFile(configPath, ts.sys.readFile);
  const parsed = ts.parseJsonConfigFileContent(configFile.config, ts.sys, ROOT);
  const program = ts.createProgram([SRC_INDEX], {
    ...parsed.options,
    noEmit: true,
  });
  const checker = program.getTypeChecker();
  const entryFile = program.getSourceFile(SRC_INDEX);
  if (!entryFile) {
    throw new Error(`Unable to load ${SRC_INDEX}`);
  }

  const entrySymbol = checker.getSymbolAtLocation(entryFile);
  const exportedSymbols = checker.getExportsOfModule(entrySymbol);

  const components = [];
  const hooks = [];
  const utilities = [];
  const constants = [];
  const exportedTypes = [];

  for (const sym of exportedSymbols) {
    const name = sym.getName();
    const aliased = sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym;
    const decl = aliased.valueDeclaration ?? aliased.declarations?.[0];
    const sourceFile = decl?.getSourceFile();
    const relFile = sourceFile ? path.relative(ROOT, sourceFile.fileName).replace(/\\/g, '/') : 'src/index.ts';
    const category = categorizeSourceFile(relFile);
    const description = getJsDocSummary(aliased, checker);

    // Pure type/interface exports
    const isValue = Boolean(
      aliased.flags &
        (ts.SymbolFlags.Value |
          ts.SymbolFlags.Function |
          ts.SymbolFlags.Variable |
          ts.SymbolFlags.Class |
          ts.SymbolFlags.Enum),
    );
    if (!isValue) {
      exportedTypes.push({ name, file: relFile, category, ...(description ? { description } : {}) });
      continue;
    }

    const type = checker.getTypeOfSymbolAtLocation(aliased, decl ?? entryFile);
    const callSigs = type.getCallSignatures();

    // Hook export (useXxx)
    if (name.startsWith('use') && callSigs.length > 0) {
      const sig = cleanTypeString(checker.signatureToString(callSigs[0]));
      hooks.push({ name, file: relFile, category, signature: sig, ...(description ? { description } : {}) });
      continue;
    }

    // React component export (PascalCase callable or forwardRef object)
    const isPascal = /^[A-Z][A-Za-z0-9]*$/.test(name);
    const isUpperConst = /^[A-Z0-9_]+$/.test(name);

    if (isPascal && !isUpperConst) {
      let propsType = null;
      if (callSigs.length > 0 && callSigs[0].parameters.length > 0) {
        const paramSym = callSigs[0].parameters[0];
        propsType = checker.getTypeOfSymbolAtLocation(paramSym, paramSym.valueDeclaration ?? decl ?? entryFile);
      } else {
        // React.ForwardRefExoticComponent<Props & RefAttributes<...>>
        const renderProp = type.getProperty('$$typeof');
        const typeArgs = checker.getTypeArguments(type);
        if (renderProp && typeArgs && typeArgs.length > 0) {
          propsType = typeArgs[0];
        } else if (type.aliasTypeArguments && type.aliasTypeArguments.length > 0) {
          propsType = type.aliasTypeArguments[0];
        }
      }

      const props = extractPropsFromType(propsType, checker, sourceFile ?? entryFile);
      components.push({
        name,
        file: relFile,
        category,
        ...(description ? { description } : {}),
        props,
      });
      continue;
    }

    if (callSigs.length > 0) {
      const sig = cleanTypeString(checker.signatureToString(callSigs[0]));
      utilities.push({ name, file: relFile, category, signature: sig, ...(description ? { description } : {}) });
    } else {
      constants.push({ name, file: relFile, category, ...(description ? { description } : {}) });
    }
  }

  components.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
  hooks.sort((a, b) => a.name.localeCompare(b.name));
  utilities.sort((a, b) => a.name.localeCompare(b.name));
  constants.sort((a, b) => a.name.localeCompare(b.name));
  exportedTypes.sort((a, b) => a.name.localeCompare(b.name));

  return { components, hooks, utilities, constants, exportedTypes };
}

function buildLlmsTxt(manifest) {
  const byCat = new Map();
  for (const comp of manifest.components) {
    const arr = byCat.get(comp.category) ?? [];
    arr.push(comp.name);
    byCat.set(comp.category, arr);
  }

  const lines = [
    `# ${manifest.package} (v${manifest.version})`,
    '',
    '> Tokeny Precision Studio unified React + Tailwind component library, built for modern web standards, pure flat Light/Dark aesthetics, multi-device AdaptiveShell, business-embedded AI primitives, and component-constrained Generative UI.',
    '',
    '## Quick Links',
    '- Full AST API & Props Reference: `./llms-full.txt` (or `/llms-full.txt`)',
    '- Machine-Readable JSON Catalog: `./manifest.json` (or `/manifest.json`)',
    '- Styles Entry: `import "@tokeny/ui/styles.css"` (Tailwind v3) or `@import "@tokeny/ui/v4.css"` (Tailwind v4)',
    '',
    '## Mandatory Design Rules for AI Coding Agents',
    ...DESIGN_RULES.map((r, i) => `${i + 1}. ${r}`),
    '',
    '## Anti-Patterns (Do NOT Emit)',
    ...ANTI_PATTERNS.map((a) => `- Avoid: ${a.avoid} -> Use: ${a.useInstead}`),
    '',
    '## Theme System & Visual Theme Editor (`ThemeProvider` + `ThemeEditor` + `ThemeCustomizer`)',
    '- Full `ThemeConfig` dimensions: `name`, `mode` (light/dark/system), `brandPreset` (6 presets: blue #165DFF default, indigo, amber, teal, violet, rose) or `accentHex` (any #HEX auto-calibrated for Light & Dark), `surface` (neutral default, studio, zinc, stone, midnight) + optional `surfaceOverrides` per mode, `radius` (0/4/6/8/12px) or `customRadiusPx` (0-16px), `density` or `customControlHeightPx` / `customCardPaddingPx`, `borderStyle`, `elevation`, `font` or `customFontFamily`, `motion`, `size`.',
    '- Named 1-click presets (`THEME_PRESETS`): `tokeny` (Arco-calibrated default), `linear`, `paper`, `blueprint`, `cloud`.',
    '- Full visual studio `<ThemeEditor />` with live multi-scene preview, WCAG 2.1 contrast check, JSON import (`parseThemeConfigFile`), and 1-click config file export (`formatThemeJson`, `formatThemeCss`, `formatThemeTs`, `downloadThemeFile`).',
    '',
    '## Semantic Surface & Color Hierarchy',
    '- Elevation tiers (Light Porcelain / Dark 5-tier Obsidian): `bg-canvas` -> `bg-surface` -> `bg-subtle` -> `bg-elevated` -> `bg-muted`',
    '- Typography: `text-fg` (primary), `text-fg-secondary`, `text-fg-muted`, `text-fg-dim`',
    '- Borders: `border-line`, `border-line-strong`',
    '- Brand: `bg-brand`, `bg-brand-soft`, `text-brand`, `text-brand-text` (auto-calibrated Light/Dark foreground for all 5 presets — never hardcode `dark:text-indigo-*`), `border-brand-border`, `text-brand-foreground`',
    '',
    `## Exported Components (${manifest.components.length})`,
    ...Array.from(byCat.entries()).map(([cat, names]) => `- **${cat}**: ${names.join(', ')}`),
    '',
    `## Exported Hooks (${manifest.hooks.length})`,
    ...manifest.hooks.map((h) => `- \`${h.name}\`: \`${h.signature}\`${h.description ? ` — ${h.description}` : ''}`),
    '',
    '## Built-in Generative UI Catalog (`AiBlockRenderer`)',
    ...GENERATIVE_UI_BLOCKS.map((b) => `- \`${b.type}\`: ${b.description} (\`${b.props}\`)`),
    '',
    '## Recommended Composition Recipes',
    '```tsx',
    '// 1. Multi-device App Shell + Embedded AI Context & Approval Loop',
    'import {',
    '  ThemeProvider, ToastProvider, AdaptiveNavigationShell, AdaptiveSheet,',
    '  AiWorkspaceProvider, AiApprovalBar, AiGhostInput, AiDraftHighlight, AiBlockRenderer,',
    '  useAiContext, useAiAction,',
    '} from "@tokeny/ui";',
    '```',
    '',
  ];

  return lines.join('\n');
}

function buildLlmsFullTxt(manifest) {
  const lines = [
    `# ${manifest.package} — Full Component & Props Reference (v${manifest.version})`,
    '',
    '> Auto-generated from TypeScript AST (`src/index.ts`). Treat this file as the exact source of truth for imports, props, hooks, and Generative UI schemas.',
    '',
    '## Design Rules',
    ...DESIGN_RULES.map((r) => `- ${r}`),
    '',
    '## Components',
  ];

  for (const comp of manifest.components) {
    lines.push('');
    lines.push(`### ${comp.name}`);
    lines.push(`- Category: ${comp.category} | Source: \`${comp.file}\``);
    if (comp.description) lines.push(`- Summary: ${comp.description}`);
    if (comp.props.length > 0) {
      lines.push('- Props:');
      for (const p of comp.props) {
        const req = p.required ? ' *(required)*' : '';
        const desc = p.description ? ` — ${p.description}` : '';
        lines.push(`  - \`${p.name}${p.required ? '' : '?'}: ${p.type}\`${req}${desc}`);
      }
    }
  }

  lines.push('', '## Hooks');
  for (const h of manifest.hooks) {
    lines.push(`- \`${h.name}${h.signature}\` (\`${h.file}\`)${h.description ? ` — ${h.description}` : ''}`);
  }

  lines.push('', '## Utilities & Constants');
  for (const u of manifest.utilities) {
    lines.push(`- \`${u.name}${u.signature}\` (\`${u.file}\`)`);
  }
  for (const c of manifest.constants) {
    lines.push(`- \`${c.name}\` (\`${c.file}\`)`);
  }

  lines.push('', '## Generative UI Block Catalog (`AiBlockRenderer`)');
  for (const b of GENERATIVE_UI_BLOCKS) {
    lines.push(`- \`${b.type}\`: ${b.description} — \`${b.props}\``);
  }

  lines.push('', '## Semantic CSS Tokens (`src/tokens.css`)');
  lines.push('### Light Theme (`:root`, `[data-theme="light"]`)');
  for (const [k, v] of Object.entries(manifest.tokens.light)) {
    lines.push(`- \`${k}: ${v}\``);
  }
  lines.push('### Dark Theme (`.dark`, `[data-theme="dark"]`)');
  for (const [k, v] of Object.entries(manifest.tokens.dark)) {
    lines.push(`- \`${k}: ${v}\``);
  }

  lines.push('');
  return lines.join('\n');
}

function buildSkillMarkdown(manifest) {
  return [
    '---',
    'name: tokeny-ui',
    `description: Authoring and reviewing React/Tailwind UI with @tokeny/ui (v${manifest.version}): pure flat Precision Studio tokens, AdaptiveNavigationShell/AdaptiveSheet, business-embedded AI primitives (AiWorkspaceProvider, AiDraftHighlight, AiGhostInput, AiApprovalBar), and AiBlockRenderer Generative UI.`,
    '---',
    '',
    `# @tokeny/ui Authoring Skill (v${manifest.version})`,
    '',
    'Always consult `@tokeny/ui/llms.txt` (overview) or `@tokeny/ui/manifest.json` (exact props) before inventing components or styles.',
    '',
    '## Non-Negotiable Visual & Architecture Rules',
    ...DESIGN_RULES.map((r, i) => `${i + 1}. ${r}`),
    '',
    '## Anti-Patterns',
    ...ANTI_PATTERNS.map((a) => `- Do not use ${a.avoid}. Use ${a.useInstead}.`),
    '',
    '## Embedded AI Integration Pattern',
    '1. Wrap the workspace root in `<AiWorkspaceProvider>`.',
    '2. Call `useAiContext({ id, label, value, data })` inside selection-bearing components (tables, editors, detail drawers).',
    '3. Register safe UI mutations via `useAiAction({ name, title, description, parameters, requiresApproval, handler })` and return `{ summary, undo }` for rollback.',
    '4. Mount `<AiApprovalBar />` above the main work area for human-in-the-loop review and one-click undo.',
    '5. Wrap AI-generated/edited field values with `<AiDraftHighlight active={isDraft} previousSummary={old} onAccept={...} onReject={...}>`.',
    '6. Render structured agent responses with `<AiBlockRenderer blocks={parseAiBlocks(raw)} />` instead of raw HTML.',
    '',
    '## Verification Hooks (`data-slot` & `data-state`)',
    'Use semantic `data-slot`, `data-state`, `data-width-class`, and `data-testid` attributes instead of brittle Tailwind class selectors when verifying UI in Playwright or headless browsers.',
    '',
  ].join('\n');
}

function writeOut(targetPath, content) {
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, content, 'utf8');
}

function main() {
  const { components, hooks, utilities, constants, exportedTypes } = analyzeLibrary();
  const tokens = extractCssTokens(fs.readFileSync(TOKENS_CSS, 'utf8'));

  const manifest = {
    schemaVersion: '1.0',
    package: PKG_JSON.name,
    version: PKG_JSON.version,
    designRules: DESIGN_RULES,
    antiPatterns: ANTI_PATTERNS,
    tokens,
    stats: {
      components: components.length,
      hooks: hooks.length,
      utilities: utilities.length,
      constants: constants.length,
      types: exportedTypes.length,
      generativeUiBlocks: GENERATIVE_UI_BLOCKS.length,
    },
    components,
    hooks,
    utilities,
    constants,
    types: exportedTypes,
    generativeUiCatalog: GENERATIVE_UI_BLOCKS,
  };

  const llmsTxt = buildLlmsTxt(manifest);
  const llmsFullTxt = buildLlmsFullTxt(manifest);
  const manifestJson = JSON.stringify(manifest, null, 2) + '\n';
  const skillMd = buildSkillMarkdown(manifest);

  for (const dir of ['dist', 'public']) {
    writeOut(path.join(ROOT, dir, 'llms.txt'), llmsTxt);
    writeOut(path.join(ROOT, dir, 'llms-full.txt'), llmsFullTxt);
    writeOut(path.join(ROOT, dir, 'manifest.json'), manifestJson);
  }
  writeOut(path.join(ROOT, 'ai-skill', 'SKILL.md'), skillMd);

  console.log(
    `[tokeny-ui] Generated AI artifacts: ${components.length} components, ${hooks.length} hooks, ${GENERATIVE_UI_BLOCKS.length} GenUI blocks -> dist/, public/, ai-skill/SKILL.md`,
  );
}

main();
