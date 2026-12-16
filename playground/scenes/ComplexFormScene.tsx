import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CheckboxGroup,
  CopyableText,
  DateRangePicker,
  Descriptions,
  Divider,
  IconButton,
  Input,
  NumberInput,
  OtpInput,
  RadioGroup,
  Rate,
  Result,
  Select,
  Slider,
  Steps,
  Switch,
  TagInput,
  Textarea,
  TimePicker,
  Upload,
  useToast,
} from '../../src';

interface WebhookRule {
  id: string;
  event: string;
  url: string;
  enabled: boolean;
}

export function ComplexFormIntegrationScene() {
  const toast = useToast();
  const [step, setStep] = useState(0);

  // Step 1: Basic & Identity
  const [companyName, setCompanyName] = useState('星云智能科技有限公司');
  const [companyError, setCompanyError] = useState<string | undefined>(undefined);
  const [domainSlug, setDomainSlug] = useState('nebula-cloud');
  const [industry, setIndustry] = useState<string | null>('saas');
  const [region, setRegion] = useState<string | null>('cn-sh');
  const [deployMode, setDeployMode] = useState('hybrid');
  const [tags, setTags] = useState<string[]>(['重点客户', 'AI 协同', '多活容灾']);

  // Step 2: Quotas & Dynamic Rules
  const [seats, setSeats] = useState(80);
  const [qpsLimit, setQpsLimit] = useState(200);
  const [aiBudget, setAiBudget] = useState(5000);
  const [autoScale, setAutoScale] = useState(true);
  const [contractRange, setContractRange] = useState<[string | null, string | null]>([
    '2026-12-20',
    '2027-12-20',
  ]);
  const [maintTime, setMaintTime] = useState<string | null>('03:00');
  const [policies, setPolicies] = useState<string[]>(['sso', 'audit', 'mask']);
  const [webhooks, setWebhooks] = useState<WebhookRule[]>([
    { id: 'wh-1', event: 'member.joined', url: 'https://hooks.nebula.io/sso-sync', enabled: true },
    { id: 'wh-2', event: 'quota.threshold', url: 'https://hooks.nebula.io/billing-alert', enabled: true },
  ]);

  // Step 3: Verification
  const [rootPass, setRootPass] = useState('Nebula#2026!');
  const [otp, setOtp] = useState('842619');
  const [priorityScore, setPriorityScore] = useState(4.5);
  const [notes, setNotes] = useState('需要优先开通绘界与序格模块，并配置华东 2 主备集群自动切换。');

  const estimatedMonthly = useMemo(() => {
    const basePerSeat = deployMode === 'private' ? 58 : deployMode === 'hybrid' ? 39 : 25;
    const seatCost = seats * basePerSeat;
    const aiCost = Math.round(aiBudget * 0.12);
    const qpsCost = Math.max(0, qpsLimit - 100) * 4;
    return seatCost + aiCost + qpsCost;
  }, [aiBudget, deployMode, qpsLimit, seats]);

  const validateStep0 = () => {
    if (!companyName.trim()) {
      setCompanyError('请填写企业或组织全称');
      return false;
    }
    setCompanyError(undefined);
    return true;
  };

  const handleNext = () => {
    if (step === 0 && !validateStep0()) return;
    if (step === 2 && otp.length < 6) {
      toast.push({ tone: 'warning', title: '请输入完整的 6 位安全验证码' });
      return;
    }
    if (step < 3) {
      setStep((s) => s + 1);
      if (step === 2) {
        toast.push({ tone: 'success', title: `租户「${companyName}」编排任务已提交` });
      }
    }
  };

  const addWebhook = () => {
    setWebhooks((prev) => [
      ...prev,
      { id: `wh-${Date.now()}`, event: 'audit.export', url: 'https://hooks.nebula.io/events', enabled: true },
    ]);
  };

  const updateWebhook = (id: string, patch: Partial<WebhookRule>) => {
    setWebhooks((prev) => prev.map((w) => (w.id === id ? { ...w, ...patch } : w)));
  };

  const removeWebhook = (id: string) => {
    setWebhooks((prev) => prev.filter((w) => w.id !== id));
  };

  return (
    <div data-scene="complex-form" className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
      {/* LEFT: 4-Step Enterprise Form Wizard */}
      <div className="space-y-5 lg:col-span-8">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>企业租户开通与资源编排向导</CardTitle>
              <CardDescription>
                演示分步校验、动态增删表单数组（Webhook 规则）、组合域名输入、日历区间与双因子核验的完整表单闭环。
              </CardDescription>
            </div>
            <Badge size="sm" tone="brand">
              步骤 {step + 1} / 4
            </Badge>
          </CardHeader>

          <CardContent className="space-y-6">
            <Steps
              current={step}
              onStepClick={(idx) => {
                if (idx <= step || (step === 0 && validateStep0())) setStep(idx);
              }}
              items={[
                { title: '基础与域名', description: '身份与部署架构' },
                { title: '配额与规则', description: '算力及动态数组' },
                { title: '安全与核验', description: '口令及 2FA 校验' },
                { title: '提交结果', description: '配置汇总回执' },
              ]}
            />

            <Divider />

            {/* STEP 0: Identity & Architecture */}
            {step === 0 && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
                  <Input
                    label="企业 / 组织全称"
                    required
                    value={companyName}
                    error={companyError}
                    onChange={(e) => {
                      setCompanyName(e.target.value);
                      if (companyError && e.target.value.trim()) setCompanyError(undefined);
                    }}
                    clearable
                    showCount
                    maxLength={40}
                  />
                  <Input
                    label="专属工作区域名"
                    required
                    addonBefore="https://"
                    addonAfter=".tokeny.ai"
                    value={domainSlug}
                    onChange={(e) => setDomainSlug(e.target.value)}
                    hint="开通后即可通过独立域名访问"
                  />
                </div>

                <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
                  <Select
                    label="所属行业"
                    searchable
                    value={industry}
                    onValueChange={setIndustry}
                    options={[
                      { value: 'saas', label: '软件研发 / SaaS 互联网' },
                      { value: 'finance', label: '金融科技 / 证券银行' },
                      { value: 'mfg', label: '智能制造 / 工业互联网' },
                      { value: 'edu', label: '高校科研 / 教育机构' },
                    ]}
                  />
                  <Select
                    label="主数据中心区域"
                    value={region}
                    onValueChange={setRegion}
                    options={[
                      { value: 'cn-sh', label: '华东 2（上海 · 低延迟）' },
                      { value: 'cn-bj', label: '华北 2（北京 · 等保三级）' },
                      { value: 'cn-sz', label: '华南 1（深圳 · 跨境专线）' },
                      { value: 'ap-sg', label: '亚太节点（新加坡）' },
                    ]}
                  />
                </div>

                <div className="space-y-2">
                  <div className="text-[13px] text-fg-secondary">部署架构形态</div>
                  <RadioGroup
                    variant="cards"
                    value={deployMode}
                    onChange={setDeployMode}
                    options={[
                      {
                        value: 'cloud',
                        label: 'Tokeny 云端多租户托管',
                        description: '零运维即开即用，¥25 / 席位 / 月起',
                      },
                      {
                        value: 'hybrid',
                        label: '混合双活专有云（推荐）',
                        description: '独立数据库实例 + 统一 AI 网关，¥39 / 席位 / 月',
                      },
                      {
                        value: 'private',
                        label: '全内网单二进制私有化',
                        description: 'SQLite / MySQL 双擎支持，零公网外联，¥58 / 席位 / 月',
                      },
                    ]}
                  />
                </div>

                <TagInput
                  label="业务标签（回车新增）"
                  value={tags}
                  onChange={setTags}
                  maxTags={6}
                />

                <Upload
                  multiple
                  maxCount={2}
                  maxSizeMB={5}
                  hint="可选上传企业 Logo 或架构拓扑附件（≤ 5MB）"
                />
              </div>
            )}

            {/* STEP 1: Quotas & Dynamic Form Array */}
            {step === 1 && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
                  <NumberInput
                    label="初始授权席位"
                    value={seats}
                    min={5}
                    max={2000}
                    step={5}
                    suffix="席"
                    onChange={setSeats}
                  />
                  <NumberInput
                    label="API 网关并发限流"
                    value={qpsLimit}
                    min={50}
                    max={2000}
                    step={50}
                    suffix="QPS"
                    onChange={setQpsLimit}
                  />
                </div>

                <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
                  <DateRangePicker
                    label="服务合同生效周期"
                    value={contractRange}
                    onChange={setContractRange}
                  />
                  <TimePicker
                    label="每日定时备份与维护窗口"
                    value={maintTime}
                    onChange={setMaintTime}
                  />
                </div>

                <div className="rounded-lg bg-subtle p-4 space-y-3.5">
                  <Slider
                    label="月度 AI 算力积分预算上限"
                    value={aiBudget}
                    min={1000}
                    max={20000}
                    step={500}
                    unit=" 积分"
                    onChange={setAiBudget}
                  />
                  <Switch
                    checked={autoScale}
                    onChange={setAutoScale}
                    label="峰值流量超过 85% 时自动弹性扩容并触发飞书/钉钉通知"
                  />
                </div>

                {/* Dynamic Array of Webhook Rules */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[13px] font-medium text-fg">
                        动态 Webhook 事件订阅规则（{webhooks.length} 条）
                      </div>
                      <div className="text-xs text-fg-muted">
                        支持动态新增、修改事件类型与移除规则行
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="secondary"
                      data-testid="complex-form-add-webhook"
                      leadingIcon={<Plus size={13} />}
                      onClick={addWebhook}
                    >
                      新增规则
                    </Button>
                  </div>

                  <div className="space-y-2">
                    {webhooks.map((rule, index) => (
                      <div
                        key={rule.id}
                        className="grid grid-cols-1 items-center gap-2 rounded-lg border border-line bg-subtle/45 p-2.5 sm:grid-cols-12"
                      >
                        <div className="sm:col-span-4">
                          <Select
                            size="sm"
                            value={rule.event}
                            onValueChange={(v) => v && updateWebhook(rule.id, { event: v })}
                            options={[
                              { value: 'member.joined', label: '成员加入 / 离职' },
                              { value: 'quota.threshold', label: '算力配额预警' },
                              { value: 'audit.export', label: '敏感数据导出' },
                              { value: 'deploy.done', label: '主题/版本发布' },
                            ]}
                          />
                        </div>
                        <div className="sm:col-span-6">
                          <Input
                            size="sm"
                            aria-label={`规则 ${index + 1} 回调地址`}
                            value={rule.url}
                            onChange={(e) => updateWebhook(rule.id, { url: e.target.value })}
                            placeholder="https://hooks.example.com/..."
                          />
                        </div>
                        <div className="flex items-center justify-end gap-2 sm:col-span-2">
                          <Switch
                            size="sm"
                            checked={rule.enabled}
                            onChange={(checked) => updateWebhook(rule.id, { enabled: checked })}
                          />
                          <IconButton
                            label="移除规则"
                            size="sm"
                            variant="ghost"
                            onClick={() => removeWebhook(rule.id)}
                          >
                            <Trash2 size={13} className="text-red-500" />
                          </IconButton>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <CheckboxGroup
                  showSelectAll
                  orientation="horizontal"
                  value={policies}
                  onChange={setPolicies}
                  options={[
                    { value: 'sso', label: '强制企业 SSO 登录' },
                    { value: 'audit', label: '180 天操作审计归档' },
                    { value: 'ip', label: '启用办公网 IP 白名单' },
                    { value: 'mask', label: '导出报表自动脱敏' },
                  ]}
                />
              </div>
            )}

            {/* STEP 2: Security & Final Approval */}
            {step === 2 && (
              <div className="space-y-5">
                <Alert
                  tone="info"
                  title="安全校验提示"
                  description="开通企业专有租户需设置初始根管理员口令，并完成 6 位双因子动态验证码核验。"
                />

                <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
                  <Input
                    label="根管理员初始口令"
                    type="password"
                    passwordToggle
                    value={rootPass}
                    onChange={(e) => setRootPass(e.target.value)}
                    hint="首次登录将强制要求重置口令"
                  />
                  <div className="space-y-1.5">
                    <div className="text-[13px] text-fg-secondary">双因子安全核验码（6 位）</div>
                    <OtpInput length={6} value={otp} onChange={setOtp} />
                  </div>
                </div>

                <Textarea
                  label="补充架构说明与特殊 SLA 要求"
                  autoSize={{ minRows: 3, maxRows: 5 }}
                  showCount
                  maxLength={300}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-subtle px-4 py-3">
                  <span className="text-xs font-medium text-fg-secondary">本次交付响应优先级评估</span>
                  <Rate
                    allowHalf
                    value={priorityScore}
                    onChange={setPriorityScore}
                    tooltips={['常规', '较急', '重要', '高优', '特急']}
                  />
                </div>
              </div>
            )}

            {/* STEP 3: Completion Result */}
            {step === 3 && (
              <div className="space-y-5">
                <Result
                  status="success"
                  title="企业租户编排申请已提交"
                  subtitle={`专属域名 https://${domainSlug}.tokeny.ai 预计 2 分钟内完成集群初始化并发送激活通知。`}
                  extra={
                    <div className="flex flex-wrap justify-center gap-2">
                      <Button variant="secondary" leadingIcon={<RotateCcw size={13} />} onClick={() => setStep(0)}>
                        重新填写
                      </Button>
                      <Button
                        variant="primary"
                        onClick={() => toast.push({ tone: 'success', title: '已复制初始化工单编号 TEN-20261216' })}
                      >
                        复制工单编号
                      </Button>
                    </div>
                  }
                />

                <Descriptions
                  columns={2}
                  items={[
                    { key: 'org', label: '企业名称', value: companyName },
                    { key: 'domain', label: '专属域名', value: <CopyableText text={`https://${domainSlug}.tokeny.ai`} /> },
                    { key: 'seats', label: '授权规模', value: `${seats} 席位 · ${qpsLimit} QPS` },
                    { key: 'hooks', label: '订阅规则', value: `${webhooks.length} 条 Webhook · ${policies.length} 项合规策略` },
                  ]}
                />
              </div>
            )}
          </CardContent>

          {step < 3 && (
            <CardFooter className="justify-between">
              <Button
                variant="secondary"
                disabled={step === 0}
                leadingIcon={<ArrowLeft size={14} />}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
              >
                上一步
              </Button>
              <Button
                variant="primary"
                data-testid="complex-form-next-btn"
                trailingIcon={step === 2 ? <Check size={14} /> : <ArrowRight size={14} />}
                onClick={handleNext}
              >
                {step === 2 ? '确认提交编排' : '下一步'}
              </Button>
            </CardFooter>
          )}
        </Card>
      </div>

      {/* RIGHT: Sticky Live Summary & Cost Estimator */}
      <div className="space-y-4 lg:sticky lg:top-[80px] lg:col-span-4">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>实时配置摘要与估算</CardTitle>
              <CardDescription>随左侧表单每一项修改实时同步</CardDescription>
            </div>
            <ShieldCheck size={16} className="text-brand-text" />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg bg-subtle p-3.5">
              <div className="text-xs text-fg-muted">预估月度订阅费用</div>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="font-mono text-2xl font-semibold text-fg">
                  ¥{estimatedMonthly.toLocaleString('zh-CN')}
                </span>
                <span className="text-xs text-fg-muted">/ 月</span>
              </div>
              <div className="mt-1 text-[11px] text-fg-dim">
                年付可享 8 折：约 ¥{Math.round(estimatedMonthly * 12 * 0.8).toLocaleString('zh-CN')} / 年
              </div>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-fg-muted">企业主体</span>
                <span className="truncate font-medium text-fg">{companyName || '未填写'}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-fg-muted">访问入口</span>
                <span className="truncate font-mono text-brand-text">{domainSlug}.tokeny.ai</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-fg-muted">部署形态</span>
                <Badge size="sm" tone="brand">
                  {deployMode === 'private' ? '私有化' : deployMode === 'hybrid' ? '混合双活' : '云端托管'}
                </Badge>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-fg-muted">配额规模</span>
                <span className="font-mono text-fg">{seats} 席 · {qpsLimit} QPS</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-fg-muted">AI 月度积分</span>
                <span className="font-mono text-fg">{aiBudget.toLocaleString('zh-CN')} 积分</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-fg-muted">动态规则数</span>
                <span className="font-mono text-fg">{webhooks.filter((w) => w.enabled).length} / {webhooks.length} 启用</span>
              </div>
            </div>

            <div className="border-t border-line pt-3">
              <div className="mb-2 text-[11px] text-fg-muted">已选合规标签</div>
              <div className="flex flex-wrap gap-1.5">
                {tags.map((t) => (
                  <Badge key={t} size="sm" tone="neutral">{t}</Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
