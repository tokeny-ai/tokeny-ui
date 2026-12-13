import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  Bell,
  Check,
  CheckCheck,
  CheckCircle2,
  ChevronsUpDown,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Inbox,
  KeyRound,
  Link2,
  LoaderCircle,
  Lock,
  LogIn,
  Moon,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
  Trash2,
  User,
  UserPlus,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { cn } from '../lib/cn';
import {
  announceToScreenReader,
  copyTextToClipboard,
  handleRovingKeyDown,
} from '../lib/webPlatform';
import { Avatar } from './DataDisplay';
import { Button } from './Button';
import { FloatingSurface } from './FloatingSurface';
import { Drawer } from './Overlay';
import { Select } from './Select';
import { TokenyLogoMark } from './TokenyShell';

/* ─────────────────────────────────────────────────────────────────────────────
 * 1. SpaceSwitcher (Personal / Team workspace switcher with upward Portal menu)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface WorkspaceSpaceItem {
  id: string;
  name: string;
  kind: 'personal' | 'team';
  roleLabel?: string;
  memberCount?: number;
  linked?: boolean;
}

export interface SpaceSwitcherProps {
  spaces: WorkspaceSpaceItem[];
  activeId: string;
  onSelect: (id: string) => void;
  onCreateTeam?: () => void;
  compact?: boolean;
  className?: string;
}

export function SpaceSwitcher({
  spaces,
  activeId,
  onSelect,
  onCreateTeam,
  compact = false,
  className,
}: SpaceSwitcherProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const active = spaces.find((s) => s.id === activeId) ?? spaces[0];
  const personal = spaces.filter((s) => s.kind === 'personal');
  const teams = spaces.filter((s) => s.kind === 'team');

  if (!active) return null;

  const isPersonal = active.kind === 'personal';
  const subtitle = isPersonal
    ? '私有空间 · 仅自己可见'
    : ['团队空间', active.roleLabel, typeof active.memberCount === 'number' ? `${active.memberCount}人` : '']
        .filter(Boolean)
        .join(' · ');

  const renderOption = (space: WorkspaceSpaceItem) => {
    const selected = space.id === active.id;
    const p = space.kind === 'personal';
    return (
      <button
        key={space.id}
        type="button"
        role="option"
        aria-selected={selected}
        onClick={() => {
          setOpen(false);
          if (!selected) onSelect(space.id);
        }}
        className={cn(
          'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors',
          selected ? 'bg-brand-soft text-brand' : 'text-fg hover:bg-subtle',
        )}
      >
        <span
          className={cn(
            'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg',
            p
              ? 'bg-subtle text-fg-secondary'
              : 'bg-brand-soft text-brand',
          )}
        >
          {p ? <User className="h-3.5 w-3.5" /> : <Users className="h-3.5 w-3.5" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1.5 text-[12.5px] font-semibold">
            <span className="truncate">{space.name}</span>
            {p && (
              <span className="inline-flex shrink-0 items-center gap-0.5 rounded bg-subtle px-1 py-0.5 text-[10px] font-medium text-fg-muted">
                <Lock className="h-2.5 w-2.5" />
                私有
              </span>
            )}
          </span>
          <span className="block truncate text-[11px] text-fg-muted">
            {p
              ? '仅自己可见 · 私有工作空间'
              : [space.roleLabel ?? '团队成员', typeof space.memberCount === 'number' ? `${space.memberCount}人` : '']
                  .filter(Boolean)
                  .join(' · ')}
          </span>
        </span>
        {selected && <Check className="h-4 w-4 shrink-0 text-brand" />}
      </button>
    );
  };

  return (
    <div className={cn('relative', className)}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'flex w-full items-center gap-2.5 rounded-xl border border-line bg-surface px-2.5 py-2 text-left transition-colors hover:border-line-strong hover:bg-subtle/60',
          compact && 'w-auto justify-center p-1.5',
        )}
      >
        <span
          className={cn(
            'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg',
            isPersonal ? 'bg-subtle text-fg-secondary' : 'bg-brand text-white',
          )}
        >
          {isPersonal ? <User className="h-3.5 w-3.5" /> : <Users className="h-3.5 w-3.5" />}
        </span>
        {!compact && (
          <>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12.5px] font-semibold text-fg">
                {active.name}
              </span>
              <span className="block truncate text-[11px] text-fg-muted">{subtitle}</span>
            </span>
            <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 text-fg-muted" />
          </>
        )}
      </button>

      <FloatingSurface
        open={open}
        onClose={() => setOpen(false)}
        triggerRef={triggerRef}
        popoverMode="auto"
        placement="top"
        align="start"
        minWidth={256}
        offset={8}
        estimatedHeight={280}
      >
        {({ placement }) => (
          <div
            ref={menuRef}
            role="listbox"
            aria-label="切换个人或团队空间"
            onKeyDown={(e) => {
              if (!menuRef.current) return;
              handleRovingKeyDown(e, menuRef.current, 'button:not(:disabled)', {
                orientation: 'vertical',
              });
            }}
            className={cn(
              'min-w-[256px] rounded-xl border border-line bg-elevated p-1.5 shadow-tk-lg',
              placement === 'top' ? 'origin-bottom animate-tk-menu-in-up' : 'origin-top animate-tk-menu-in',
            )}
          >
            {personal.length > 0 && (
              <>
                <div className="px-2.5 pb-1 pt-1 text-[10.5px] font-semibold text-fg-muted">
                  个人空间
                </div>
                <div className="space-y-0.5">{personal.map(renderOption)}</div>
                <hr aria-hidden="true" className="my-1.5 border-0 border-t border-line" />
              </>
            )}
            <div className="flex items-center justify-between px-2.5 pb-1 text-[10.5px] font-semibold text-fg-muted">
              <span>团队空间</span>
              {teams.length > 0 && <span>{teams.length}</span>}
            </div>
            <div className="max-h-52 space-y-0.5 overflow-y-auto">
              {teams.length > 0 ? (
                teams.map(renderOption)
              ) : (
                <p className="px-2.5 py-2 text-[11.5px] leading-relaxed text-fg-muted">
                  暂无团队空间。创建团队后可邀请成员协作。
                </p>
              )}
            </div>
            {onCreateTeam && (
              <>
                <hr aria-hidden="true" className="my-1.5 border-0 border-t border-line" />
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onCreateTeam();
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-brand transition-colors hover:bg-brand-soft"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>新建团队空间</span>
                </button>
              </>
            )}
          </div>
        )}
      </FloatingSurface>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 2. QuotaPromptCard (Non-blocking Tokeny 402 credits / quota prompt card)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface QuotaPromptCardProps {
  open: boolean;
  /** CE zero-commercial-noise invariant: when true, the card never renders. */
  communityEdition?: boolean;
  title?: string;
  message: string;
  rechargeUrl?: string;
  onRecharge?: () => void;
  onConfigureByok?: () => void;
  onSwitchOffline?: () => void;
  onClose: () => void;
  testId?: string;
  rechargeTestId?: string;
  className?: string;
}

export function QuotaPromptCard({
  open,
  communityEdition = false,
  title = 'Tokeny 积分余额不足',
  message,
  rechargeUrl,
  onRecharge,
  onConfigureByok,
  onSwitchOffline,
  onClose,
  testId = 'quota-prompt-card',
  rechargeTestId = 'quota-recharge-cta',
  className,
}: QuotaPromptCardProps) {
  if (!open || communityEdition) return null;

  return (
    <div
      role="alert"
      data-testid={testId}
      className={cn(
        'w-80 rounded-2xl border border-amber-500/35 bg-elevated p-4 text-[12px] shadow-tk-lg animate-tk-menu-in-up',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5 font-semibold text-amber-600 dark:text-amber-400">
          <Zap className="h-4 w-4 shrink-0" />
          <span>{title}</span>
        </div>
        <button
          type="button"
          aria-label="关闭"
          onClick={onClose}
          className="inline-flex h-5 w-5 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-subtle hover:text-fg"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      <p className="mt-1.5 leading-relaxed text-fg-secondary">{message}</p>

      <div className="mt-3 flex flex-col gap-1.5">
        {(rechargeUrl || onRecharge) &&
          (rechargeUrl ? (
            <a
              href={rechargeUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid={rechargeTestId}
              onClick={onClose}
              className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg bg-brand px-3 font-medium text-white transition-colors hover:bg-brand-hover"
            >
              <span>前往 Tokeny 充值 / 领取积分</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <Button
              variant="primary"
              size="sm"
              trailingIcon={<ExternalLink className="h-3.5 w-3.5" />}
              onClick={() => {
                onRecharge?.();
                onClose();
              }}
            >
              前往 Tokeny 充值 / 领取积分
            </Button>
          ))}
        {onConfigureByok && (
          <Button
            variant="secondary"
            size="sm"
            leadingIcon={<KeyRound className="h-3.5 w-3.5" />}
            onClick={() => {
              onConfigureByok();
              onClose();
            }}
          >
            配置自有 API Key / 本地 Ollama (BYOK)
          </Button>
        )}
        {onSwitchOffline && (
          <Button
            variant="soft"
            size="sm"
            leadingIcon={<Sparkles className="h-3.5 w-3.5" />}
            onClick={() => {
              onSwitchOffline();
              onClose();
            }}
          >
            切换离线基础规则模式
          </Button>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 3. SsoLoginGate (Unified Tokeny SSO + local login/register dual-mode gate)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface SsoLoginGateProps {
  productName: string;
  tagline?: string;
  benefits?: string[];
  ssoEnabled?: boolean;
  providerName?: string;
  onSsoLogin?: () => void;
  onLocalSubmit?: (payload: {
    mode: 'login' | 'register';
    email: string;
    password: string;
    displayName?: string;
  }) => Promise<void> | void;
  onAutoLogin?: () => Promise<void> | void;
  autoLoginLabel?: string;
  onBackHome?: () => void;
  themeMode?: 'light' | 'dark';
  onToggleTheme?: () => void;
  testId?: string;
  className?: string;
}

export function SsoLoginGate({
  productName,
  tagline = '一个 Tokeny 账号，畅通矩阵全线云端空间与 AI 积分网关。',
  benefits = [
    '本地单二进制与云端团队空间无缝切换，草稿实时保存不丢失',
    '内置多模型 AI 助手与统一 Tokeny 积分计量，支持 BYOK 逃生',
    '企业级权限隔离、多人协作分享与高清无损多格式导出',
  ],
  ssoEnabled = true,
  providerName = 'Tokeny',
  onSsoLogin,
  onLocalSubmit,
  onAutoLogin,
  autoLoginLabel = '一键快速进入体验空间',
  onBackHome,
  themeMode,
  onToggleTheme,
  testId = 'sso-login-gate',
  className,
}: SsoLoginGateProps) {
  const uid = useId();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy || !onLocalSubmit) return;
    if (!email.trim() || !password.trim()) {
      setError('请输入完整的邮箱与密码');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await onLocalSubmit({
        mode,
        email: email.trim(),
        password,
        displayName: mode === 'register' ? displayName.trim() : undefined,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : '认证失败，请重试');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      data-testid={testId}
      className={cn(
        'overflow-hidden rounded-2xl border border-line bg-surface shadow-tk-md',
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div className="flex items-center gap-2.5">
          <TokenyLogoMark size={26} />
          <span className="text-[14px] font-semibold text-fg">{productName}</span>
        </div>
        <div className="flex items-center gap-1.5">
          {onBackHome && (
            <Button variant="ghost" size="sm" onClick={onBackHome}>
              返回首页
            </Button>
          )}
          {onToggleTheme && (
            <button
              type="button"
              aria-label="切换主题"
              onClick={onToggleTheme}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line text-fg-secondary hover:bg-subtle hover:text-fg"
            >
              {themeMode === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-6 p-6 md:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col justify-between gap-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand">
              <Sparkles className="h-3 w-3" />
              {providerName} 统一通行证
            </span>
            <h3 className="mt-3 text-[20px] font-bold tracking-tight text-fg">
              欢迎使用 {productName}
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-fg-secondary">{tagline}</p>
          </div>

          <ul className="space-y-2.5">
            {benefits.map((item) => (
              <li key={item} className="flex items-start gap-2 text-[12.5px] leading-relaxed text-fg-secondary">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-line bg-canvas p-5">
          {ssoEnabled ? (
            <div className="space-y-4">
              <div>
                <div className="text-[15px] font-semibold text-fg">单点登录工作空间</div>
                <p className="mt-1 text-[12px] text-fg-secondary">
                  通过 {providerName} SSO 安全授权后将自动返回当前页面。
                </p>
              </div>
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                leadingIcon={<LogIn className="h-4 w-4" />}
                onClick={onSsoLogin}
              >
                使用 {providerName} 账号一键登录
              </Button>
              {onLocalSubmit && (
                <div className="text-center text-[11.5px] text-fg-muted">
                  私有化部署环境可使用管理员分配的本地账号登录
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-semibold text-fg">
                  {mode === 'login' ? '本地账号登录' : '注册本地账号'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMode((m) => (m === 'login' ? 'register' : 'login'));
                    setError(null);
                  }}
                  className="text-[12px] font-medium text-brand hover:underline"
                >
                  {mode === 'login' ? '去注册' : '已有账号？登录'}
                </button>
              </div>

              {mode === 'register' && (
                <div>
                  <label htmlFor={`${uid}-name`} className="sr-only">
                    显示昵称
                  </label>
                  <input
                    id={`${uid}-name`}
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="显示昵称（可选）"
                    className="h-9 w-full rounded-lg border border-line bg-surface px-3 text-[13px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/20"
                  />
                </div>
              )}
              <div>
                <label htmlFor={`${uid}-email`} className="sr-only">
                  工作邮箱
                </label>
                <input
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  autoComplete="username"
                  spellCheck={false}
                  autoCapitalize="none"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="工作邮箱"
                  className="h-9 w-full rounded-lg border border-line bg-surface px-3 text-[13px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/20"
                />
              </div>
              <div className="relative">
                <label htmlFor={`${uid}-password`} className="sr-only">
                  密码
                </label>
                <input
                  id={`${uid}-password`}
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="密码"
                  className="h-9 w-full rounded-lg border border-line bg-surface pl-3 pr-9 text-[13px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/20"
                />
                <button
                  type="button"
                  aria-label={showPassword ? '隐藏密码' : '显示密码'}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-1.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-fg-muted transition hover:bg-subtle hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
                >
                  {showPassword ? <EyeOff className="h-3.5 w-3.5" aria-hidden="true" /> : <Eye className="h-3.5 w-3.5" aria-hidden="true" />}
                </button>
              </div>

              {error && (
                <p role="alert" className="text-[12px] text-red-600 dark:text-red-400">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                variant="primary"
                className="w-full"
                loading={busy}
                leadingIcon={mode === 'login' ? <LogIn className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
              >
                {mode === 'login' ? '立即登录' : '创建账号并进入'}
              </Button>
              {onAutoLogin && (
                <Button
                  type="button"
                  variant="soft"
                  size="sm"
                  className="w-full"
                  disabled={busy}
                  onClick={() => void onAutoLogin()}
                >
                  {autoLoginLabel}
                </Button>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 4. MemberPicker (Debounced member search + role assignment)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface MemberCandidate {
  id: string;
  name: string;
  email?: string;
  avatarUrl?: string;
  currentRole?: string;
}

export interface MemberPickerProps {
  onSearch: (query: string) => Promise<MemberCandidate[]> | MemberCandidate[];
  onAdd: (member: MemberCandidate, role: string) => Promise<boolean | void> | boolean | void;
  roleOptions?: Array<{ value: string; label: string }>;
  defaultRole?: string;
  title?: string;
  placeholder?: string;
  className?: string;
}

const DEFAULT_ROLES = [
  { value: 'member', label: '协同成员' },
  { value: 'admin', label: '管理员' },
  { value: 'viewer', label: '只读访客' },
];

export function MemberPicker({
  onSearch,
  onAdd,
  roleOptions = DEFAULT_ROLES,
  defaultRole = 'member',
  title = '搜索组织内成员直接加入',
  placeholder = '输入姓名或邮箱搜索...',
  className,
}: MemberPickerProps) {
  const [query, setQuery] = useState('');
  const [role, setRole] = useState(defaultRole);
  const [results, setResults] = useState<MemberCandidate[]>([]);
  const [searching, setSearching] = useState(false);
  const [addingId, setAddingId] = useState<string | null>(null);
  const [addedIds, setAddedIds] = useState<Record<string, string>>({});

  useEffect(() => {
    const q = query.trim();
    if (!q) {
      setResults([]);
      setSearching(false);
      return;
    }
    let cancelled = false;
    setSearching(true);
    const timer = window.setTimeout(async () => {
      try {
        const list = await onSearch(q);
        if (!cancelled) setResults(list);
      } finally {
        if (!cancelled) setSearching(false);
      }
    }, 220);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [query, onSearch]);

  const handleAdd = async (member: MemberCandidate) => {
    if (addingId) return;
    setAddingId(member.id);
    try {
      const ok = await onAdd(member, role);
      if (ok !== false) {
        const roleLabel = roleOptions.find((r) => r.value === role)?.label ?? role;
        setAddedIds((prev) => ({ ...prev, [member.id]: roleLabel }));
      }
    } finally {
      setAddingId(null);
    }
  };

  return (
    <div className={cn('space-y-3 rounded-xl border border-line bg-subtle/40 p-3.5', className)}>
      <div className="flex items-center justify-between gap-2 text-[12.5px] font-semibold text-fg">
        <span className="inline-flex items-center gap-1.5">
          <UserPlus className="h-3.5 w-3.5 text-brand" />
          <span>{title}</span>
        </span>
      </div>

      <div className="grid gap-2 sm:grid-cols-[1fr_132px]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fg-muted" />
          <input
            type="text"
            aria-label={placeholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="h-9 w-full rounded-lg border border-line bg-surface pl-8 pr-8 text-[13px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
          />
          {searching && (
            <LoaderCircle className="absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 animate-spin text-fg-muted" />
          )}
        </div>
        <Select value={role} onValueChange={(v) => v && setRole(v)} options={roleOptions} size="md" />
      </div>

      {query.trim().length > 0 && (
        <div className="max-h-48 divide-y divide-line overflow-y-auto rounded-lg border border-line bg-surface tk-scrollbar">
          {results.length === 0 && !searching ? (
            <div className="py-5 text-center text-[12px] text-fg-muted">未找到匹配的组织成员</div>
          ) : (
            results.map((member) => {
              const joinedRole = addedIds[member.id] ?? member.currentRole;
              return (
                <div key={member.id} className="flex items-center justify-between gap-2.5 px-3 py-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Avatar name={member.name} src={member.avatarUrl} size="sm" />
                    <div className="min-w-0">
                      <div className="truncate text-[12.5px] font-medium text-fg">{member.name}</div>
                      {member.email && (
                        <div className="truncate text-[11px] text-fg-muted">{member.email}</div>
                      )}
                    </div>
                  </div>
                  {joinedRole ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-emerald-500/12 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                      <Check className="h-3 w-3" />
                      {joinedRole}
                    </span>
                  ) : (
                    <Button
                      size="sm"
                      variant="soft"
                      loading={addingId === member.id}
                      onClick={() => void handleAdd(member)}
                    >
                      添加
                    </Button>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 5. InviteLinkPanel (Share / team invite link generator & revocation)
 * ───────────────────────────────────────────────────────────────────────────── */

export interface InviteLinkItem {
  id: string;
  url: string;
  roleLabel: string;
  expiresLabel: string;
  usedCount?: number;
  maxUses?: number;
}

export interface InviteLinkPanelProps {
  links: InviteLinkItem[];
  onCreateLink?: (options: { role: string; expiresInDays: number }) => void;
  onRevokeLink?: (id: string) => void;
  roleOptions?: Array<{ value: string; label: string }>;
  className?: string;
}

export function InviteLinkPanel({
  links,
  onCreateLink,
  onRevokeLink,
  roleOptions = DEFAULT_ROLES,
  className,
}: InviteLinkPanelProps) {
  const [role, setRole] = useState(roleOptions[0]?.value ?? 'member');
  const [days, setDays] = useState('7');
  const [copyState, setCopyState] = useState<{ id: string; status: 'copied' | 'failed' } | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const copyLink = async (item: InviteLinkItem) => {
    const ok = await copyTextToClipboard(item.url);
    setCopyState({ id: item.id, status: ok ? 'copied' : 'failed' });
    announceToScreenReader(ok ? '已复制邀请链接' : '复制失败，请手动复制');
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setCopyState((cur) => (cur?.id === item.id ? null : cur));
    }, 1800);
  };

  return (
    <div className={cn('space-y-3 rounded-xl border border-line bg-surface p-3.5', className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-fg">
          <Link2 className="h-3.5 w-3.5 text-brand" />
          <span>团队邀请链接</span>
        </div>
        {onCreateLink && (
          <div className="flex flex-wrap items-center gap-1.5">
            <Select value={role} onValueChange={(v) => v && setRole(v)} options={roleOptions} size="sm" className="w-28" />
            <Select
              value={days}
              onValueChange={(v) => v && setDays(v)}

              size="sm"
              className="w-24"
              options={[
                { value: '1', label: '1 天有效' },
                { value: '7', label: '7 天有效' },
                { value: '30', label: '30 天有效' },
              ]}
            />
            <Button
              size="sm"
              variant="primary"
              leadingIcon={<Plus className="h-3.5 w-3.5" />}
              onClick={() => onCreateLink({ role, expiresInDays: Number(days) })}
            >
              生成链接
            </Button>
          </div>
        )}
      </div>

      {links.length === 0 ? (
        <div className="rounded-lg border border-dashed border-line py-5 text-center text-[12px] text-fg-muted">
          暂无有效邀请链接，点击上方按钮即可生成
        </div>
      ) : (
        <div className="space-y-2">
          {links.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-subtle/40 px-3 py-2"
            >
              <div className="min-w-0 flex-1">
                <div className="truncate font-mono text-[12px] text-fg">{item.url}</div>
                <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-fg-muted">
                  <span className="rounded bg-brand-soft px-1.5 py-0.5 font-medium text-brand">
                    {item.roleLabel}
                  </span>
                  <span>{item.expiresLabel}</span>
                  {typeof item.usedCount === 'number' && (
                    <span>
                      已加入 {item.usedCount}
                      {item.maxUses ? `/${item.maxUses}` : ''} 人
                    </span>
                  )}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <Button
                  size="sm"
                  variant="secondary"
                  leadingIcon={
                    copyState?.id === item.id && copyState.status === 'copied' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )
                  }
                  onClick={() => void copyLink(item)}
                >
                  {copyState?.id === item.id
                    ? copyState.status === 'copied'
                      ? '已复制'
                      : '复制失败'
                    : '复制'}
                </Button>
                {onRevokeLink && (
                  <button
                    type="button"
                    title="撤销该邀请链接"
                    aria-label="撤销链接"
                    onClick={() => onRevokeLink(item.id)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-red-500/12 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/35 dark:hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 6. NotificationCenter (Bell trigger + categorized drawer + mark-all-read undo)
 * ───────────────────────────────────────────────────────────────────────────── */

export type NotificationCategory = 'system' | 'mention' | 'approval' | 'comment';

export interface NotificationItem {
  id: string;
  title: string;
  description?: string;
  category: NotificationCategory;
  time: string;
  read: boolean;
  actor?: string;
}

export interface NotificationCenterProps {
  items: NotificationItem[];
  onToggleRead?: (id: string, read: boolean) => void;
  onMarkAllRead?: () => void;
  onUndoMarkAllRead?: (ids: string[]) => void;
  onItemClick?: (item: NotificationItem) => void;
  onRefresh?: () => void;
  className?: string;
}

const NOTIFY_TABS: Array<{ id: 'all' | 'unread' | 'mention' | 'approval'; label: string }> = [
  { id: 'all', label: '全部' },
  { id: 'unread', label: '未读' },
  { id: 'mention', label: '@我' },
  { id: 'approval', label: '审批' },
];

const CATEGORY_BADGE: Record<NotificationCategory, { label: string; cls: string }> = {
  system: { label: '系统', cls: 'bg-subtle text-fg-secondary' },
  mention: { label: '@提及', cls: 'bg-brand-soft text-brand' },
  approval: { label: '审批', cls: 'bg-amber-500/12 text-amber-600 dark:text-amber-400' },
  comment: { label: '评论', cls: 'bg-sky-500/12 text-sky-600 dark:text-sky-400' },
};

export function NotificationCenter({
  items,
  onToggleRead,
  onMarkAllRead,
  onUndoMarkAllRead,
  onItemClick,
  onRefresh,
  className,
}: NotificationCenterProps) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'all' | 'unread' | 'mention' | 'approval'>('all');
  const [undoIds, setUndoIds] = useState<string[] | null>(null);

  const unreadItems = useMemo(() => items.filter((i) => !i.read), [items]);
  const unreadCount = unreadItems.length;

  const filtered = useMemo(() => {
    if (tab === 'unread') return items.filter((i) => !i.read);
    if (tab === 'mention') return items.filter((i) => i.category === 'mention');
    if (tab === 'approval') return items.filter((i) => i.category === 'approval');
    return items;
  }, [items, tab]);

  const handleMarkAll = () => {
    const ids = unreadItems.map((i) => i.id);
    if (ids.length === 0) return;
    onMarkAllRead?.();
    if (onUndoMarkAllRead) setUndoIds(ids);
  };

  return (
    <div className={cn('inline-flex', className)}>
      <button
        type="button"
        aria-label={`通知中心${unreadCount > 0 ? `，${unreadCount} 条未读` : ''}`}
        onClick={() => setOpen(true)}
        className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-fg-secondary transition-colors hover:bg-subtle hover:text-fg"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title="通知中心"
        description={unreadCount > 0 ? `当前有 ${unreadCount} 条未读消息` : '全部消息均已读'}
        size="md"
      >
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1 rounded-lg bg-subtle p-1">
              {NOTIFY_TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={cn(
                    'rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors',
                    tab === t.id
                      ? 'bg-surface text-fg shadow-tk-xs'
                      : 'text-fg-secondary hover:text-fg',
                  )}
                >
                  {t.label}
                  {t.id === 'unread' && unreadCount > 0 && (
                    <span className="ml-1 font-mono text-[10.5px] text-brand">{unreadCount}</span>
                  )}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1">
              {onRefresh && (
                <button
                  type="button"
                  title="刷新"
                  aria-label="刷新通知"
                  onClick={onRefresh}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-fg-muted hover:bg-subtle hover:text-fg"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </button>
              )}
              {onMarkAllRead && unreadCount > 0 && (
                <Button
                  size="sm"
                  variant="ghost"
                  leadingIcon={<CheckCheck className="h-3.5 w-3.5" />}
                  onClick={handleMarkAll}
                >
                  全部已读
                </Button>
              )}
            </div>
          </div>

          {undoIds && undoIds.length > 0 && onUndoMarkAllRead && (
            <div className="flex items-center justify-between rounded-xl border border-brand/25 bg-brand-soft px-3 py-2 text-[12px] text-brand">
              <span>已将 {undoIds.length} 条通知标为已读</span>
              <button
                type="button"
                onClick={() => {
                  onUndoMarkAllRead(undoIds);
                  setUndoIds(null);
                }}
                className="inline-flex items-center gap-1 font-semibold hover:underline"
              >
                <RotateCcw className="h-3 w-3" />
                撤销
              </button>
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center text-fg-muted">
              <Inbox className="h-8 w-8 opacity-40" />
              <p className="mt-2 text-[12.5px]">当前分组暂无通知</p>
            </div>
          ) : (
            <div className="space-y-2">
              {filtered.map((item) => {
                const badge = CATEGORY_BADGE[item.category];
                return (
                  <div
                    key={item.id}
                    onClick={() => onItemClick?.(item)}
                    className={cn(
                      'group relative rounded-xl border p-3 transition-colors',
                      item.read
                        ? 'border-line bg-surface hover:bg-subtle/50'
                        : 'border-brand/25 bg-brand-soft/30 hover:bg-brand-soft/50',
                      onItemClick && 'cursor-pointer',
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        {!item.read && <span className="h-2 w-2 shrink-0 rounded-full bg-brand" />}
                        <span className={cn('rounded px-1.5 py-0.5 text-[10.5px] font-medium', badge.cls)}>
                          {badge.label}
                        </span>
                        <span className="text-[13px] font-semibold text-fg">{item.title}</span>
                      </div>
                      <span className="shrink-0 text-[11px] text-fg-muted">{item.time}</span>
                    </div>
                    {item.description && (
                      <p className="mt-1.5 text-[12px] leading-relaxed text-fg-secondary">
                        {item.description}
                      </p>
                    )}
                    <div className="mt-2 flex items-center justify-between text-[11px] text-fg-muted">
                      <span>{item.actor ?? 'Tokeny 通知'}</span>
                      {onToggleRead && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleRead(item.id, !item.read);
                          }}
                          className="font-medium text-brand opacity-0 transition-opacity hover:underline focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 group-hover:opacity-100"
                        >
                          {item.read ? '标为未读' : '标为已读'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Drawer>
    </div>
  );
}
