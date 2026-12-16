import { useState } from 'react';
import {
  Activity,
  Bell,
  Building2,
  Check,
  CreditCard,
  FileSearch,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CopyableText,
  CountBadge,
  DataTable,
  Descriptions,
  Dialog,
  Drawer,
  IconButton,
  Input,
  Popconfirm,
  Progress,
  Segmented,
  Select,
  Statistic,
  Switch,
  Timeline,
  useToast,
  type TableColumn,
  type Tone,
} from '../../src';

type AdminNavId = 'dashboard' | 'users' | 'orders' | 'audit';

interface AdminUserRow {
  id: string;
  name: string;
  email: string;
  dept: string;
  role: '超级管理员' | '研发负责人' | '产品经理' | '只读成员';
  enabled: boolean;
  lastLogin: string;
}

interface AdminOrderRow {
  id: string;
  orderNo: string;
  tenant: string;
  plan: string;
  seats: number;
  amount: string;
  status: '已支付' | '待对账' | '已退款';
  createdAt: string;
}

const INITIAL_USERS: AdminUserRow[] = [
  { id: 'u1', name: '林澈', email: 'linche@tokeny.ai', dept: '基础架构部', role: '超级管理员', enabled: true, lastLogin: '3 分钟前' },
  { id: 'u2', name: '陈默', email: 'chenmo@tokeny.ai', dept: '图形引擎组', role: '研发负责人', enabled: true, lastLogin: '18 分钟前' },
  { id: 'u3', name: '苏晚', email: 'suwan@tokeny.ai', dept: '产品设计中心', role: '产品经理', enabled: true, lastLogin: '1 小时前' },
  { id: 'u4', name: '周宁', email: 'zhouning@tokeny.ai', dept: '商业化增长部', role: '研发负责人', enabled: true, lastLogin: '昨天 19:20' },
  { id: 'u5', name: '许然', email: 'xuran@tokeny.ai', dept: '客户成功部', role: '只读成员', enabled: false, lastLogin: '5 天前' },
];

const INITIAL_ORDERS: AdminOrderRow[] = [
  { id: 'o1', orderNo: 'ORD-20261216-01', tenant: '星云科技（深圳）', plan: '企业私有化年付', seats: 120, amount: '¥96,000', status: '已支付', createdAt: '2026-12-16 10:15' },
  { id: 'o2', orderNo: 'ORD-20261215-08', tenant: '光年数科研发中心', plan: '团队专业版年付', seats: 45, amount: '¥21,492', status: '已支付', createdAt: '2026-12-15 16:40' },
  { id: 'o3', orderNo: 'ORD-20261215-03', tenant: '极客智造工作室', plan: '团队专业版月付', seats: 12, amount: '¥2,988', status: '待对账', createdAt: '2026-12-15 09:22' },
  { id: 'o4', orderNo: 'ORD-20261214-11', tenant: '远航协同软件', plan: '算力积分加油包', seats: 30, amount: '¥6,000', status: '已退款', createdAt: '2026-12-14 14:05' },
];

export function AdminIntegrationScene() {
  const toast = useToast();
  const [activeNav, setActiveNav] = useState<AdminNavId>('dashboard');
  const [collapsed, setCollapsed] = useState(false);

  // Dashboard approvals
  const [approvals, setApprovals] = useState([
    { id: 'ap1', title: '星云科技申请扩容至 200 席位', applicant: '周宁', time: '10 分钟前', tag: '配额变更' },
    { id: 'ap2', title: '开启华南 1 集群私有化镜像同步', applicant: '林澈', time: '32 分钟前', tag: '运维审批' },
    { id: 'ap3', title: '导出 Q4 财务对账明细表（脱敏）', applicant: '苏晚', time: '1 小时前', tag: '数据合规' },
  ]);

  // Users RBAC state
  const [users, setUsers] = useState<AdminUserRow[]>(INITIAL_USERS);
  const [roleFilter, setRoleFilter] = useState('all');
  const [userSearch, setUserSearch] = useState('');
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<string | null>('研发负责人');
  const [editingUser, setEditingUser] = useState<AdminUserRow | null>(null);

  // Order detail drawer
  const [activeOrder, setActiveOrder] = useState<AdminOrderRow | null>(null);

  const navItems: Array<{ id: AdminNavId; label: string; icon: typeof LayoutDashboard; badge?: number }> = [
    { id: 'dashboard', label: '总览仪表盘', icon: LayoutDashboard },
    { id: 'users', label: '用户与权限', icon: Users, badge: users.length },
    { id: 'orders', label: '订单与账单', icon: CreditCard },
    { id: 'audit', label: '系统审计日志', icon: FileSearch },
  ];

  const filteredUsers = users.filter((u) => {
    if (roleFilter !== 'all' && u.role !== roleFilter) return false;
    const q = userSearch.trim().toLowerCase();
    if (!q) return true;
    return `${u.name} ${u.email} ${u.dept} ${u.role}`.toLowerCase().includes(q);
  });

  const userColumns: TableColumn<AdminUserRow>[] = [
    {
      key: 'name',
      header: '成员',
      sortable: true,
      render: (r) => (
        <div className="flex items-center gap-2.5">
          <Avatar name={r.name} size="sm" status={r.enabled ? 'online' : 'offline'} />
          <div className="min-w-0">
            <div className="truncate font-medium text-fg">{r.name}</div>
            <div className="truncate font-mono text-[11px] text-fg-dim">{r.email}</div>
          </div>
        </div>
      ),
    },
    { key: 'dept', header: '所属部门', sortable: true },
    {
      key: 'role',
      header: '角色权限',
      render: (r) => (
        <Badge
          size="sm"
          tone={r.role === '超级管理员' ? 'brand' : r.role === '研发负责人' ? 'info' : 'neutral'}
        >
          {r.role}
        </Badge>
      ),
    },
    {
      key: 'enabled',
      header: '账号状态',
      render: (r) => (
        <Switch
          size="sm"
          checked={r.enabled}
          onChange={(checked) => {
            setUsers((prev) => prev.map((item) => (item.id === r.id ? { ...item, enabled: checked } : item)));
            toast.push({ title: `${r.name} 账号已${checked ? '启用' : '停用'}` });
          }}
        />
      ),
    },
    { key: 'lastLogin', header: '最近登录', cellClassName: 'text-fg-muted text-xs' },
  ];

  const orderColumns: TableColumn<AdminOrderRow>[] = [
    {
      key: 'orderNo',
      header: '订单号',
      render: (r) => <CopyableText text={r.orderNo} />,
    },
    { key: 'tenant', header: '企业租户', sortable: true },
    { key: 'plan', header: '订阅方案' },
    { key: 'seats', header: '席位数', align: 'right', cellClassName: 'font-mono tabular-nums' },
    { key: 'amount', header: '实付金额', align: 'right', cellClassName: 'font-mono font-medium tabular-nums text-fg' },
    {
      key: 'status',
      header: '状态',
      marker: (r) => ({
        tone: (r.status === '已支付' ? 'success' : r.status === '待对账' ? 'warning' : 'neutral') as Tone,
        label: r.status,
      }),
    },
  ];

  const currentNavLabel = navItems.find((n) => n.id === activeNav)?.label ?? '总览仪表盘';

  return (
    <div
      data-scene="admin"
      className="flex min-h-[680px] overflow-hidden rounded-xl border border-line bg-canvas text-fg"
    >
      {/* Left Collapsible Enterprise Admin Sidebar */}
      <aside
        className={`hidden shrink-0 flex-col border-r border-line bg-surface transition-[width] duration-200 md:flex ${
          collapsed ? 'w-[64px]' : 'w-[216px]'
        }`}
      >
        <div className="flex h-[52px] items-center justify-between border-b border-line px-3.5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand text-brand-foreground">
              <Building2 size={14} />
            </span>
            {!collapsed && (
              <span className="truncate text-[13.5px] font-semibold text-fg">Tokeny Admin</span>
            )}
          </div>
          {!collapsed && (
            <IconButton label="折叠侧栏" size="sm" onClick={() => setCollapsed(true)}>
              <PanelLeftClose size={14} />
            </IconButton>
          )}
        </div>

        <nav className="flex-1 space-y-1 p-2.5" aria-label="后台管理导航">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`admin-nav-${item.id}`}
                title={item.label}
                onClick={() => setActiveNav(item.id)}
                className={`flex h-9 w-full items-center gap-2.5 rounded-lg px-2.5 text-[13px] transition-colors ${
                  collapsed ? 'justify-center px-0' : ''
                } ${
                  active
                    ? 'bg-muted font-medium text-brand-text'
                    : 'font-normal text-fg-secondary hover:bg-subtle hover:text-fg'
                }`}
              >
                <Icon size={15} className="shrink-0" />
                {!collapsed && <span className="flex-1 truncate text-left">{item.label}</span>}
                {!collapsed && item.badge !== undefined && (
                  <span className="rounded bg-surface px-1.5 py-px font-mono text-[10.5px] text-fg-muted">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {collapsed && (
          <div className="flex justify-center border-t border-line p-2.5">
            <IconButton label="展开侧栏" size="sm" onClick={() => setCollapsed(false)}>
              <PanelLeftOpen size={14} />
            </IconButton>
          </div>
        )}
      </aside>

      {/* Main Admin Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* 52px Admin Topbar */}
        <header className="flex h-[52px] shrink-0 items-center justify-between gap-3 border-b border-line bg-surface px-4 sm:px-5">
          <div className="flex items-center gap-2 text-[13px]">
            <span className="text-fg-muted">管理后台</span>
            <span className="text-fg-dim">/</span>
            <span className="font-medium text-fg">{currentNavLabel}</span>
          </div>

          {/* Mobile quick module switcher */}
          <div className="flex items-center gap-2 md:hidden">
            <Select
              size="sm"
              value={activeNav}
              onValueChange={(v) => v && setActiveNav(v as AdminNavId)}
              options={navItems.map((n) => ({ value: n.id, label: n.label }))}
            />
          </div>

          <div className="hidden items-center gap-2.5 md:flex">
            <div className="w-52">
              <Input size="sm" leadingIcon={<Search size={13} />} placeholder="检索租户、订单或成员..." />
            </div>
            <CountBadge count={approvals.length} tone="danger">
              <IconButton
                label="待办通知"
                size="sm"
                variant="secondary"
                onClick={() => toast.push({ title: `当前有 ${approvals.length} 项待审批请求` })}
              >
                <Bell size={14} />
              </IconButton>
            </CountBadge>
            <Avatar name="林澈" size="sm" status="online" />
          </div>
        </header>

        {/* Admin Content Body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">
          {/* MODULE 1: DASHBOARD */}
          {activeNav === 'dashboard' && (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <Statistic
                  label="企业租户总数"
                  value="2,486"
                  delta="+12.4% 较上月"
                  sparkline={[1980, 2090, 2180, 2290, 2370, 2486]}
                  icon={<Building2 size={14} />}
                />
                <Statistic
                  label="本月实收流水"
                  prefix="¥"
                  value="184.6"
                  suffix="万"
                  delta="+18.2%"
                  sparkline={[122, 136, 148, 159, 171, 184.6]}
                  icon={<CreditCard size={14} />}
                />
                <Statistic
                  label="活跃授权席位"
                  value="18,920"
                  delta="续费率 96.4%"
                  sparkline={[15400, 16100, 16800, 17450, 18100, 18920]}
                  icon={<Users size={14} />}
                />
                <Statistic
                  label="核心网关可用率"
                  value="99.98"
                  suffix="%"
                  delta="SLA 达标"
                  sparkline={[99.94, 99.96, 99.97, 99.98, 99.98, 99.98]}
                  icon={<Activity size={14} />}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
                {/* Pending Approvals */}
                <Card className="xl:col-span-7">
                  <CardHeader>
                    <div>
                      <CardTitle>待我审批事项</CardTitle>
                      <CardDescription>支持一键通过或驳回，实时同步审计日志</CardDescription>
                    </div>
                    <Badge size="sm" tone={approvals.length > 0 ? 'warning' : 'success'}>
                      {approvals.length > 0 ? `${approvals.length} 项待处理` : '已全部处理'}
                    </Badge>
                  </CardHeader>
                  <CardContent className="space-y-2.5">
                    {approvals.length === 0 ? (
                      <Alert tone="success" title="全部审批事项已清空" description="暂无待处理的权限或配额变更申请。" />
                    ) : (
                      approvals.map((ap) => (
                        <div
                          key={ap.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-subtle px-3.5 py-2.5"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="truncate text-[13px] font-medium text-fg">{ap.title}</span>
                              <Badge size="sm" tone="neutral">{ap.tag}</Badge>
                            </div>
                            <div className="mt-0.5 text-[11.5px] text-fg-muted">
                              申请人：{ap.applicant} · {ap.time}
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-1.5">
                            <Button
                              size="sm"
                              variant="ghost"
                              leadingIcon={<X size={12} />}
                              onClick={() => {
                                setApprovals((prev) => prev.filter((x) => x.id !== ap.id));
                                toast.push({ tone: 'warning', title: `已驳回：${ap.title}` });
                              }}
                            >
                              驳回
                            </Button>
                            <Button
                              size="sm"
                              variant="primary"
                              leadingIcon={<Check size={12} />}
                              onClick={() => {
                                setApprovals((prev) => prev.filter((x) => x.id !== ap.id));
                                toast.push({ tone: 'success', title: `已批准：${ap.title}` });
                              }}
                            >
                              批准
                            </Button>
                          </div>
                        </div>
                      ))
                    )}
                  </CardContent>
                </Card>

                {/* Cluster Quota Breakdown */}
                <Card className="xl:col-span-5">
                  <CardHeader>
                    <div>
                      <CardTitle>集群资源配额使用率</CardTitle>
                      <CardDescription>华东 / 华北 / 新加坡多活节点实时水位</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Progress label="AI 推理算力配额" value={74} tone="brand" />
                    <Progress label="对象存储与素材 CDN" value={58} tone="success" />
                    <Progress label="MySQL 主从连接池" value={86} tone="warning" />
                    <Progress label="定时任务队列并发" value={34} tone="brand" />
                  </CardContent>
                </Card>
              </div>
            </>
          )}

          {/* MODULE 2: USERS & RBAC */}
          {activeNav === 'users' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Segmented
                    size="sm"
                    value={roleFilter}
                    onValueChange={setRoleFilter}
                    options={[
                      { value: 'all', label: '全部角色' },
                      { value: '超级管理员', label: '超管' },
                      { value: '研发负责人', label: '研发' },
                      { value: '产品经理', label: '产品' },
                      { value: '只读成员', label: '只读' },
                    ]}
                  />
                  <div className="w-52">
                    <Input
                      size="sm"
                      leadingIcon={<Search size={13} />}
                      placeholder="按姓名或部门搜索..."
                      value={userSearch}
                      onChange={(e) => setUserSearch(e.target.value)}
                      clearable
                    />
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="primary"
                  leadingIcon={<Plus size={13} />}
                  onClick={() => setInviteOpen(true)}
                >
                  邀请新成员
                </Button>
              </div>

              <DataTable
                columns={userColumns}
                data={filteredUsers}
                rowSelection
                actions={(r) => (
                  <div className="flex items-center gap-1">
                    <Button size="sm" variant="link" onClick={() => setEditingUser(r)}>
                      权限
                    </Button>
                    <Popconfirm
                      title={`确认移除成员「${r.name}」？`}
                      confirmText="确认移除"
                      onConfirm={() => {
                        setUsers((prev) => prev.filter((item) => item.id !== r.id));
                        toast.push({ tone: 'danger', title: `已移除成员 ${r.name}` });
                      }}
                    >
                      <IconButton label={`移除 ${r.name}`} size="sm" variant="ghost">
                        <Trash2 size={13} className="text-red-500" />
                      </IconButton>
                    </Popconfirm>
                  </div>
                )}
              />
            </div>
          )}

          {/* MODULE 3: ORDERS & BILLING */}
          {activeNav === 'orders' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Statistic label="本月实收订单" value="48" suffix="笔" delta="+9 笔较上月" />
                <Statistic label="待对账金额" prefix="¥" value="2,988" delta="1 笔待确认" deltaTone="neutral" />
                <Statistic label="平均客单价" prefix="¥" value="31,620" delta="+6.5%" />
              </div>

              <DataTable
                columns={orderColumns}
                data={INITIAL_ORDERS}
                exportable={{ filename: 'tokeny-admin-orders.csv' }}
                actions={(r) => (
                  <Button size="sm" variant="link" onClick={() => setActiveOrder(r)}>
                    账单详情
                  </Button>
                )}
              />
            </div>
          )}

          {/* MODULE 4: AUDIT LOGS */}
          {activeNav === 'audit' && (
            <div className="space-y-4">
              <Alert
                tone="info"
                title="操作审计日志已开启 180 天不可篡改归档"
                description="所有角色变更、API Key 签发与跨租户导出操作均记录来源 IP 与操作人签名。"
              />
              <Card>
                <CardHeader>
                  <CardTitle>近期关键安全审计事件</CardTitle>
                  <Badge size="sm" tone="success" dot>实时采集</Badge>
                </CardHeader>
                <CardContent>
                  <Timeline
                    items={[
                      {
                        id: 'au1',
                        title: '林澈 · 更新了企业租户「星云科技」的席位上限（80 → 120）',
                        description: '来源 IP：10.24.18.92 · TraceID: tr_98a7c4e1',
                        time: '刚刚',
                        tone: 'brand',
                        active: true,
                      },
                      {
                        id: 'au2',
                        title: '系统策略 · 自动拦截 3 次异常高频 API Key 探测请求',
                        description: '已触发 15 分钟 IP 限流规则，无敏感数据泄露风险',
                        time: '24 分钟前',
                        tone: 'warning',
                      },
                      {
                        id: 'au3',
                        title: '陈默 · 发布了全站主题配置文件 enterprise-neutral.json',
                        description: '通过 CI 校验并同步至生产 CDN',
                        time: '2 小时前',
                        tone: 'success',
                      },
                    ]}
                  />
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>

      {/* Invite Member Dialog */}
      <Dialog
        open={inviteOpen}
        onOpenChange={setInviteOpen}
        title="邀请企业新成员"
        description="创建成员后将自动发送 SSO 激活邮件并授予对应角色权限。"
        footer={
          <>
            <Button variant="secondary" onClick={() => setInviteOpen(false)}>取消</Button>
            <Button
              variant="primary"
              onClick={() => {
                const name = inviteName.trim() || '新成员';
                const email = inviteEmail.trim() || 'member@tokeny.ai';
                setUsers((prev) => [
                  {
                    id: `u-${Date.now()}`,
                    name,
                    email,
                    dept: '研发中心',
                    role: (inviteRole as AdminUserRow['role']) ?? '研发负责人',
                    enabled: true,
                    lastLogin: '刚邀请',
                  },
                  ...prev,
                ]);
                setInviteName('');
                setInviteEmail('');
                setInviteOpen(false);
                toast.push({ tone: 'success', title: `已向 ${email} 发送成员邀请` });
              }}
            >
              发送邀请
            </Button>
          </>
        }
      >
        <div className="space-y-3.5">
          <Input label="成员姓名" required value={inviteName} onChange={(e) => setInviteName(e.target.value)} placeholder="例如：顾明" />
          <Input label="工作邮箱" required value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} placeholder="guming@tokeny.ai" />
          <Select
            label="分配角色"
            value={inviteRole}
            onValueChange={setInviteRole}
            options={[
              { value: '超级管理员', label: '超级管理员（全部权限）' },
              { value: '研发负责人', label: '研发负责人（项目与发布管理）' },
              { value: '产品经理', label: '产品经理（需求与数据分析）' },
              { value: '只读成员', label: '只读成员（仅查看报表）' },
            ]}
          />
        </div>
      </Dialog>

      {/* Edit User Role Drawer */}
      <Drawer
        open={Boolean(editingUser)}
        onOpenChange={(open) => !open && setEditingUser(null)}
        title={editingUser ? `权限配置 · ${editingUser.name}` : '权限配置'}
        description={editingUser?.email}
        footer={
          <div className="flex w-full justify-end gap-2">
            <Button variant="secondary" onClick={() => setEditingUser(null)}>取消</Button>
            <Button
              variant="primary"
              leadingIcon={<ShieldCheck size={14} />}
              onClick={() => {
                if (editingUser) {
                  setUsers((prev) => prev.map((u) => (u.id === editingUser.id ? editingUser : u)));
                  toast.push({ tone: 'success', title: `已更新 ${editingUser.name} 的角色权限` });
                }
                setEditingUser(null);
              }}
            >
              保存权限
            </Button>
          </div>
        }
      >
        {editingUser && (
          <div className="space-y-4">
            <Select
              label="组织角色"
              value={editingUser.role}
              onValueChange={(v) =>
                v && setEditingUser({ ...editingUser, role: v as AdminUserRow['role'] })
              }
              options={[
                { value: '超级管理员', label: '超级管理员' },
                { value: '研发负责人', label: '研发负责人' },
                { value: '产品经理', label: '产品经理' },
                { value: '只读成员', label: '只读成员' },
              ]}
            />
            <Input
              label="所属部门"
              value={editingUser.dept}
              onChange={(e) => setEditingUser({ ...editingUser, dept: e.target.value })}
            />
            <Switch
              checked={editingUser.enabled}
              onChange={(checked) => setEditingUser({ ...editingUser, enabled: checked })}
              label="允许该成员登录管理后台"
            />
          </div>
        )}
      </Drawer>

      {/* Order Detail Drawer */}
      <Drawer
        open={Boolean(activeOrder)}
        onOpenChange={(open) => !open && setActiveOrder(null)}
        title="企业账单明细"
        description={activeOrder?.orderNo}
      >
        {activeOrder && (
          <div className="space-y-4">
            <Descriptions
              columns={1}
              items={[
                { key: 'no', label: '订单编号', value: <CopyableText text={activeOrder.orderNo} /> },
                { key: 'tenant', label: '签约企业', value: activeOrder.tenant },
                { key: 'plan', label: '订阅方案', value: activeOrder.plan },
                { key: 'seats', label: '授权席位', value: `${activeOrder.seats} 席位` },
                { key: 'amount', label: '实付金额', value: <span className="font-mono font-semibold">{activeOrder.amount}</span> },
                { key: 'time', label: '下单时间', value: activeOrder.createdAt },
              ]}
            />
            <Button
              block
              variant="secondary"
              onClick={() => toast.push({ tone: 'success', title: `已下载 ${activeOrder.orderNo} 电子发票 PDF` })}
            >
              下载电子发票 PDF
            </Button>
          </div>
        )}
      </Drawer>
    </div>
  );
}
