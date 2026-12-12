import { useId, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ChevronDown,
  Grid2x2,
  Plus,
  Sparkles,
  Zap,
} from 'lucide-react';
import { cn } from '../lib/cn';
import { readPortalTheme, useFloating } from '../lib/useFloating';
import { Badge } from './Badge';
import { Button, IconButton } from './Button';
import { Avatar } from './DataDisplay';

export function TokenyLogoMark({ size = 28, className }: { size?: number; className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gradId = `tk-logo-${uid}`;
  return (
    <svg
      className={cn('shrink-0', className)}
      viewBox="0 0 128 128"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="128" y2="128" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7c6cff" />
          <stop offset="1" stopColor="#4338ca" />
        </linearGradient>
      </defs>
      <rect width="128" height="128" rx="30" fill={`url(#${gradId})`} />
      <path d="M28 39H78M53 39V90" fill="none" stroke="#fff" strokeWidth="18" strokeLinecap="round" />
      <path
        d="M92 54C95.24 68.76 95.24 68.76 110 72C95.24 75.24 95.24 75.24 92 90C88.76 75.24 88.76 75.24 74 72C88.76 68.76 88.76 68.76 92 54Z"
        fill="#fff"
      />
    </svg>
  );
}

export interface TokenyAppItem {
  id: string;
  name: string;
  nameEn?: string;
  description: string;
  href?: string;
}

const DEFAULT_APPS: TokenyAppItem[] = [
  { id: 'diagramforge', name: '绘界', nameEn: 'DiagramForge', description: '架构图与可视化设计画布' },
  { id: 'inkgrid', name: '墨格', nameEn: 'InkGrid', description: '结构化文档与知识协作空间' },
  { id: 'phasegrid', name: '序格', nameEn: 'PhaseGrid', description: '项目排期、甘特与里程碑管理' },
  { id: 'lumagrid', name: '光格', nameEn: 'LumaGrid', description: 'AI 视觉创作与图像工作台' },
];

export function AppSwitcher({
  current = 'diagramforge',
  apps = DEFAULT_APPS,
  onSelect,
}: {
  current?: string;
  apps?: TokenyAppItem[];
  onSelect?: (app: TokenyAppItem) => void;
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const floatingRef = useRef<HTMLDivElement | null>(null);
  const pos = useFloating({
    open,
    triggerRef,
    floatingRef,
    onClose: () => setOpen(false),
    align: 'start',
    minWidth: 260,
    estimatedHeight: 240,
  });

  const portalTheme = open ? readPortalTheme(triggerRef.current) : { isDark: false, themeStyle: {} };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label="切换 Tokeny 产品"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-fg-muted transition hover:bg-muted hover:text-fg"
      >
        <Grid2x2 size={16} />
      </button>
      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={floatingRef}
            role="menu"
            data-theme={portalTheme.isDark ? 'dark' : 'light'}
            style={{
              ...portalTheme.themeStyle,
              position: 'fixed',
              top: pos.top,
              left: pos.left,
              visibility: pos.ready ? 'visible' : 'hidden',
            }}
            className={cn(
              portalTheme.isDark && 'dark',
              'z-[9999] w-[276px] rounded-2xl border border-line bg-elevated p-2 text-fg shadow-tk-md dark:shadow-tk-dark-md animate-tk-pop-in',
            )}
          >
            <div className="px-2.5 py-1.5 text-[10.5px] font-bold uppercase tracking-wider text-fg-dim">
              Tokeny 产品矩阵
            </div>
            <div className="space-y-1">
              {apps.map((app) => {
                const isCurrent = app.id === current;
                return (
                  <button
                    key={app.id}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onSelect?.(app);
                      setOpen(false);
                    }}
                    className={cn(
                      'flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition',
                      isCurrent
                        ? 'bg-brand-soft/70 text-brand-hover dark:bg-brand/20 dark:text-indigo-200'
                        : 'hover:bg-muted',
                    )}
                  >
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 text-[13px] font-semibold text-fg">
                        <span>{app.name}</span>
                        {app.nameEn && <span className="text-[11px] font-normal text-fg-dim">{app.nameEn}</span>}
                      </span>
                      <span className="mt-0.5 block truncate text-[11px] text-fg-muted">{app.description}</span>
                    </span>
                    {isCurrent && (
                      <Badge size="sm" tone="brand">
                        当前
                      </Badge>
                    )}
                  </button>
                );
              })}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

export function CreditsPill({
  points,
  lowThreshold = 50,
  onClick,
}: {
  points: number;
  lowThreshold?: number;
  onClick?: () => void;
}) {
  const low = points <= lowThreshold;
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold tabular-nums transition',
        low
          ? 'border-red-300 bg-red-50 text-red-700 hover:bg-red-100 dark:border-red-500/40 dark:bg-red-500/15 dark:text-red-300'
          : 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-500/35 dark:bg-amber-500/15 dark:text-amber-300',
      )}
    >
      <Zap size={13} className="shrink-0" />
      <span>{points} 积分</span>
    </button>
  );
}

export function UserPill({
  name,
  email,
  avatarSrc,
  onClick,
}: {
  name: string;
  email?: string;
  avatarSrc?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-8 items-center gap-2 rounded-full border border-line bg-surface pl-1 pr-2.5 text-xs font-semibold text-fg transition hover:border-line-strong hover:bg-subtle"
    >
      <Avatar name={name} src={avatarSrc} size="sm" className="h-6 w-6 border-0 text-[10px]" />
      <span className="max-w-[96px] truncate">{name}</span>
      {email && <span className="hidden text-[11px] font-normal text-fg-dim md:inline">{email}</span>}
      <ChevronDown size={13} className="text-fg-dim" />
    </button>
  );
}

/* ---------- LandingHeader (64px) ---------- */
export function LandingHeader({
  productName,
  productNameEn,
  currentApp,
  nav = [],
  onLogin,
  onPrimaryAction,
  primaryLabel = '开始使用',
}: {
  productName: string;
  productNameEn?: string;
  currentApp?: string;
  nav?: Array<{ label: string; href: string }>;
  onLogin?: () => void;
  onPrimaryAction?: () => void;
  primaryLabel?: string;
}) {
  return (
    <header className="flex h-16 w-full items-center border-b border-line bg-surface/95 px-5 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <AppSwitcher current={currentApp} />
          <span className="h-4 w-px bg-line" />
          <TokenyLogoMark size={26} />
          <span className="text-sm font-bold text-fg">{productName}</span>
          {productNameEn && <span className="hidden text-xs text-fg-dim sm:inline">{productNameEn}</span>}
        </div>
        <nav className="hidden items-center gap-6 md:flex" aria-label="主导航">
          {nav.map((item, idx) => (
            <a
              key={`${item.href}-${idx}`}
              href={item.href}
              className="text-[13px] font-medium text-fg-secondary transition hover:text-fg"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={onLogin}>
            登录
          </Button>
          <Button variant="primary" size="sm" onClick={onPrimaryAction}>
            {primaryLabel}
          </Button>
        </div>
      </div>
    </header>
  );
}

/* ---------- WorkspaceShell (240px rail + 56px topbar) ---------- */
export interface WorkspaceNavItem {
  id: string;
  label: string;
  icon?: ReactNode;
  badge?: ReactNode;
  disabled?: boolean;
}

export function WorkspaceShell({
  productName,
  currentApp,
  createLabel = '新建项目',
  onCreate,
  nav,
  activeNavId,
  onNavChange,
  topbarLeft,
  topbarRight,
  railFooter,
  children,
  className,
}: {
  productName: string;
  currentApp?: string;
  createLabel?: string;
  onCreate?: () => void;
  nav: WorkspaceNavItem[];
  activeNavId: string;
  onNavChange?: (id: string) => void;
  topbarLeft?: ReactNode;
  topbarRight?: ReactNode;
  railFooter?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex min-h-[420px] w-full overflow-hidden rounded-2xl border border-line bg-canvas text-fg', className)}>
      <aside className="flex w-[240px] shrink-0 flex-col border-r border-line bg-surface">
        <div className="flex h-14 items-center gap-2 border-b border-line px-3.5">
          <AppSwitcher current={currentApp} />
          <TokenyLogoMark size={22} />
          <span className="truncate text-[13px] font-bold text-fg">{productName}</span>
        </div>
        <div className="p-3">
          <Button variant="primary" size="sm" block leadingIcon={<Plus size={14} />} onClick={onCreate}>
            {createLabel}
          </Button>
        </div>
        <nav className="flex-1 space-y-0.5 overflow-y-auto px-2.5 pb-3 tk-scrollbar" aria-label="工作台导航">
          {nav.map((item) => {
            const active = item.id === activeNavId;
            return (
              <button
                key={item.id}
                type="button"
                disabled={item.disabled}
                onClick={() => onNavChange?.(item.id)}
                className={cn(
                  'flex h-9 w-full items-center justify-between gap-2 rounded-lg px-2.5 text-[13px] font-medium transition',
                  active
                    ? 'bg-brand-soft/80 font-semibold text-brand-hover dark:bg-brand/20 dark:text-indigo-200'
                    : 'text-fg-secondary hover:bg-muted hover:text-fg',
                  item.disabled && 'cursor-not-allowed opacity-45',
                )}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  {item.icon && <span className="shrink-0 opacity-80">{item.icon}</span>}
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge}
              </button>
            );
          })}
        </nav>
        {railFooter && <div className="border-t border-line p-3 text-xs text-fg-muted">{railFooter}</div>}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-line bg-surface px-4">
          <div className="flex min-w-0 items-center gap-2">{topbarLeft}</div>
          <div className="flex shrink-0 items-center gap-2">{topbarRight}</div>
        </header>
        <main className="flex-1 overflow-auto p-5 tk-scrollbar">{children}</main>
      </div>
    </div>
  );
}

/* ---------- EditorShell (48px topbar + 380px docked AI panel + 28px statusbar) ---------- */
export function EditorShell({
  documentTitle,
  onBack,
  toolbar,
  aiOpen = false,
  onToggleAi,
  aiPanel,
  points,
  userName = '林一',
  statusLeft,
  statusRight,
  canvasDark = false,
  children,
  className,
}: {
  documentTitle: ReactNode;
  onBack?: () => void;
  toolbar?: ReactNode;
  aiOpen?: boolean;
  onToggleAi?: () => void;
  aiPanel?: ReactNode;
  points?: number;
  userName?: string;
  statusLeft?: ReactNode;
  statusRight?: ReactNode;
  canvasDark?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex min-h-[460px] w-full flex-col overflow-hidden rounded-2xl border border-line bg-canvas text-fg', className)}>
      {/* 48px Editor Topbar */}
      <header className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-line bg-surface px-3">
        <div className="flex min-w-0 items-center gap-2">
          <Button variant="ghost" size="sm" leadingIcon={<ArrowLeft size={14} />} onClick={onBack}>
            工作台
          </Button>
          <span className="h-4 w-px bg-line" />
          <span className="truncate text-[13px] font-semibold text-fg">{documentTitle}</span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {toolbar}
          {onToggleAi && (
            <Button
              variant={aiOpen ? 'soft' : 'secondary'}
              size="sm"
              leadingIcon={<Sparkles size={13} />}
              onClick={onToggleAi}
            >
              AI 助手
            </Button>
          )}
          {points !== undefined && (
            <>
              <span className="mx-1 h-4 w-px bg-line" />
              <CreditsPill points={points} />
            </>
          )}
          <IconButton label={userName} size="sm" className="rounded-full">
            <Avatar name={userName} size="sm" className="h-7 w-7 border-0" />
          </IconButton>
        </div>
      </header>

      {/* Main Stage + Right Docked 380px AI Panel */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <div
          className={cn(
            'relative flex-1 overflow-auto p-4 tk-scrollbar',
            canvasDark ? 'bg-[#181b22] text-slate-100' : 'bg-canvas',
          )}
        >
          {children}
        </div>
        {aiOpen && aiPanel && (
          <aside className="w-[380px] shrink-0 overflow-hidden border-l border-line bg-surface">
            {aiPanel}
          </aside>
        )}
      </div>

      {/* 28px Status Footer */}
      <footer className="flex h-7 shrink-0 items-center justify-between border-t border-line bg-surface px-3 text-[11px] text-fg-muted">
        <div className="flex items-center gap-3">{statusLeft}</div>
        <div className="flex items-center gap-3">{statusRight}</div>
      </footer>
    </div>
  );
}
