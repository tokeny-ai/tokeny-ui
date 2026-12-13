import { useEffect, useState, type ReactNode } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Info,
  RotateCw,
  ShieldAlert,
  Sparkles,
  X,
  XCircle,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { cn } from '../lib/cn';
import type { Tone } from '../lib/types';
import { useModalDialog } from '../lib/webPlatform';
import { IconButton } from './Button';

/* ---------- Descriptions (键值对详情描述列表) ---------- */
export interface DescriptionItem {
  key: string;
  label: ReactNode;
  value: ReactNode;
  span?: 1 | 2 | 3;
}

export interface DescriptionsProps {
  title?: ReactNode;
  extra?: ReactNode;
  items: DescriptionItem[];
  columns?: 1 | 2 | 3;
  bordered?: boolean;
  className?: string;
}

export function Descriptions({
  title,
  extra,
  items,
  columns = 2,
  bordered = true,
  className,
}: DescriptionsProps) {
  return (
    <div className={cn('tk-container w-full', className)}>
      {(title || extra) && (
        <div className="mb-3 flex items-center justify-between gap-3">
          {title && <h4 className="tk-heading-balance text-sm font-bold text-fg">{title}</h4>}
          {extra}
        </div>
      )}
      <dl
        data-cols={columns}
        className={cn(
          'tk-desc-grid grid',
          columns === 1 && 'grid-cols-1',
          bordered
            ? 'overflow-hidden rounded-xl border border-line bg-surface'
            : 'gap-x-6 gap-y-4',
        )}
      >
        {items.map((item) => {
          if (bordered) {
            return (
              <div
                key={item.key}
                data-span={item.span && item.span > 1 ? item.span : undefined}
                className="flex border-b border-r border-line last:border-b-0"
              >
                <dt className="w-[120px] shrink-0 bg-subtle/80 px-3.5 py-2.5 text-xs font-semibold text-fg-muted">
                  {item.label}
                </dt>
                <dd className="min-w-0 flex-1 px-3.5 py-2.5 text-[13px] font-medium text-fg">
                  {item.value}
                </dd>
              </div>
            );
          }

          return (
            <div
              key={item.key}
              data-span={item.span && item.span > 1 ? item.span : undefined}
              className="min-w-0"
            >
              <dt className="text-xs font-medium text-fg-muted">{item.label}</dt>
              <dd className="mt-1 text-[13px] font-semibold text-fg">{item.value}</dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

/* ---------- Timeline (项目动态 / AI 执行日志时间轴) ---------- */
export interface TimelineItem {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  time?: ReactNode;
  tone?: Tone;
  icon?: ReactNode;
  active?: boolean;
  extra?: ReactNode;
}

const TIMELINE_DOT: Record<Tone, string> = {
  neutral: 'border-line-strong bg-surface text-fg-muted',
  brand: 'border-brand bg-brand-soft text-brand dark:bg-brand/20',
  success: 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  warning: 'border-amber-500 bg-amber-500/15 text-amber-600 dark:text-amber-400',
  danger: 'border-red-500 bg-red-500/15 text-red-600 dark:text-red-400',
  info: 'border-sky-500 bg-sky-500/15 text-sky-600 dark:text-sky-400',
};

export function Timeline({
  items,
  className,
}: {
  items: TimelineItem[];
  className?: string;
}) {
  return (
    <ol className={cn('relative flex flex-col', className)}>
      {items.map((item, idx) => {
        const last = idx === items.length - 1;
        const tone = item.tone ?? 'brand';
        return (
          <li key={item.id} className="flex gap-3.5">
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  'relative mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2',
                  TIMELINE_DOT[tone],
                )}
              >
                {item.active && (
                  <span className="absolute inset-0 animate-ping rounded-full bg-brand/35" />
                )}
                {item.icon ?? <span className="h-2 w-2 rounded-full bg-current" />}
              </span>
              {!last && <span className="my-1 w-[2px] flex-1 min-h-[24px] rounded-full bg-line" />}
            </div>

            <div className={cn('min-w-0 flex-1', !last && 'pb-5')}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-[13px] font-semibold text-fg">{item.title}</div>
                {item.time && (
                  <time className="font-mono text-[11px] tabular-nums text-fg-dim">
                    {item.time}
                  </time>
                )}
              </div>
              {item.description && (
                <p className="mt-1 text-xs leading-relaxed text-fg-muted">{item.description}</p>
              )}
              {item.extra && <div className="mt-2">{item.extra}</div>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* ---------- Result (结果状态页：成功/失败/警告/权限/积分不足) ---------- */
export type ResultStatus = 'success' | 'error' | 'warning' | 'info' | '403' | '404' | 'credits';

export interface ResultProps {
  status?: ResultStatus;
  title: ReactNode;
  subtitle?: ReactNode;
  icon?: ReactNode;
  extra?: ReactNode;
  children?: ReactNode;
  className?: string;
}

const RESULT_META: Record<ResultStatus, { ring: string; icon: ReactNode }> = {
  success: {
    ring: 'bg-emerald-500/12 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400',
    icon: <CheckCircle2 size={28} />,
  },
  error: {
    ring: 'bg-red-500/12 text-red-600 ring-red-500/20 dark:text-red-400',
    icon: <XCircle size={28} />,
  },
  warning: {
    ring: 'bg-amber-500/12 text-amber-600 ring-amber-500/20 dark:text-amber-400',
    icon: <AlertTriangle size={28} />,
  },
  info: {
    ring: 'bg-sky-500/12 text-sky-600 ring-sky-500/20 dark:text-sky-400',
    icon: <Info size={28} />,
  },
  '403': {
    ring: 'bg-amber-500/12 text-amber-600 ring-amber-500/20 dark:text-amber-400',
    icon: <ShieldAlert size={28} />,
  },
  '404': {
    ring: 'bg-muted text-fg-muted ring-line',
    icon: <span className="font-mono text-lg font-extrabold">404</span>,
  },
  credits: {
    ring: 'bg-brand/12 text-brand ring-brand/25',
    icon: <Sparkles size={28} />,
  },
};

export function Result({
  status = 'success',
  title,
  subtitle,
  icon,
  extra,
  children,
  className,
}: ResultProps) {
  const meta = RESULT_META[status];
  return (
    <div
      className={cn(
        'tk-surface flex flex-col items-center justify-center rounded-2xl px-6 py-10 text-center',
        className,
      )}
    >
      <div
        className={cn(
          'mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl ring-8',
          meta.ring,
        )}
      >
        {icon ?? meta.icon}
      </div>
      <h3 className="tk-heading-balance text-base font-bold tracking-tight text-fg">{title}</h3>
      {subtitle && (
        <p className="mt-1.5 max-w-md text-xs leading-relaxed text-fg-muted">{subtitle}</p>
      )}
      {extra && <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">{extra}</div>}
      {children && (
        <div className="mt-6 w-full max-w-lg rounded-xl border border-line bg-subtle/70 p-4 text-left text-xs text-fg-secondary">
          {children}
        </div>
      )}
    </div>
  );
}

/* ---------- Banner (顶部通栏公告条) ---------- */
export interface BannerProps {
  tone?: 'brand' | 'info' | 'warning' | 'danger' | 'success';
  icon?: ReactNode;
  children: ReactNode;
  action?: ReactNode;
  closable?: boolean;
  onClose?: () => void;
  className?: string;
}

const BANNER_TONES: Record<NonNullable<BannerProps['tone']>, string> = {
  brand: 'bg-brand text-brand-foreground',
  info: 'bg-sky-600 text-white',
  warning: 'bg-amber-500 text-slate-950',
  danger: 'bg-red-600 text-white',
  success: 'bg-emerald-600 text-white',
};

export function Banner({
  tone = 'brand',
  icon,
  children,
  action,
  closable = true,
  onClose,
  className,
}: BannerProps) {
  const [closed, setClosed] = useState(false);
  if (closed) return null;

  return (
    <div
      role="status"
      className={cn(
        'flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-xs font-medium',
        BANNER_TONES[tone],
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        {icon && <span className="shrink-0 opacity-90">{icon}</span>}
        <span className="truncate">{children}</span>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {action}
        {closable && (
          <button
            type="button"
            aria-label="关闭公告"
            onClick={() => {
              setClosed(true);
              onClose?.();
            }}
            className="inline-flex h-6 w-6 items-center justify-center rounded-md opacity-85 transition hover:bg-black/15 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/75"
          >
            <X size={13} />
          </button>
        )}
      </div>
    </div>
  );
}

/* ---------- ImagePreview (高清灯箱图片预览器：缩放、旋转、多图切换) ---------- */
export interface ImagePreviewItem {
  src: string;
  alt?: string;
  caption?: string;
}

export interface ImagePreviewProps {
  open: boolean;
  onClose: () => void;
  images: ImagePreviewItem[];
  initialIndex?: number;
}

export function ImagePreview({
  open,
  onClose,
  images,
  initialIndex = 0,
}: ImagePreviewProps) {
  const [index, setIndex] = useState(initialIndex);
  const [scale, setScale] = useState(1);
  const [rotate, setRotate] = useState(0);
  const [fillStage, setFillStage] = useState(false);

  const isVisible = open && images.length > 0;
  const { dialogRef, mounted } = useModalDialog({
    open: isVisible,
    onClose,
    closeOnBackdrop: false,
    closeOnEsc: true,
    fullViewport: true,
  });

  useEffect(() => {
    if (isVisible) {
      setIndex(initialIndex);
      setScale(1);
      setRotate(0);
      setFillStage(false);
    }
  }, [initialIndex, isVisible]);

  useEffect(() => {
    if (!isVisible || images.length <= 1) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setIndex((i) => (i - 1 + images.length) % images.length);
        setScale(1);
        setRotate(0);
      } else if (e.key === 'ArrowRight') {
        setIndex((i) => (i + 1) % images.length);
        setScale(1);
        setRotate(0);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [images.length, isVisible]);

  if (!mounted || images.length === 0) return null;

  const current = images[index] ?? images[0];

  return (
    <dialog
      ref={dialogRef}
      aria-label={current.alt ?? '图片预览'}
      data-dialog-variant="lightbox"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="tk-dialog items-center justify-center bg-slate-950/85 p-6 backdrop-blur-md"
    >
      <div className="fixed right-5 top-5 z-20 flex items-center gap-2">
        <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-white/90">
          {index + 1} / {images.length}
        </span>
        <IconButton
          label="关闭预览"
          variant="secondary"
          size="sm"
          autoFocus
          onClick={onClose}
          className="border-white/15 bg-white/10 text-white hover:bg-white/20"
        >
          <X size={15} />
        </IconButton>
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="上一张"
            onClick={() => {
              setIndex((i) => (i - 1 + images.length) % images.length);
              setScale(1);
              setRotate(0);
            }}
            className="fixed left-5 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            aria-label="下一张"
            onClick={() => {
              setIndex((i) => (i + 1) % images.length);
              setScale(1);
              setRotate(0);
            }}
            className="fixed right-5 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}

      <div
        className={cn(
          'flex items-center justify-center',
          fillStage ? 'h-[76dvh] w-[84vw]' : 'max-h-[78dvh] max-w-[88vw]',
        )}
      >
        <img
          key={current.src}
          src={current.src}
          alt={current.alt ?? '图片预览'}
          onLoad={(e) => {
            const img = e.currentTarget;
            // Fallback for viewBox-only SVGs that lack intrinsic width/height inside flex layouts
            if (img.clientWidth === 0 || img.clientHeight === 0) {
              setFillStage(true);
            }
          }}
          style={{ transform: `scale(${scale}) rotate(${rotate}deg)` }}
          className={cn(
            'rounded-xl object-contain transition-transform duration-200',
            fillStage ? 'h-full w-full' : 'max-h-[76dvh] max-w-[84vw] shadow-2xl',
          )}
        />
      </div>

      {current.caption && (
        <div className="mt-3 text-xs font-medium text-white/80">{current.caption}</div>
      )}

      <div className="fixed bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/15 bg-slate-900/90 px-3 py-1.5 text-white shadow-xl backdrop-blur">
        <button
          type="button"
          aria-label="缩小"
          onClick={() => setScale((s) => Math.max(0.5, Number((s - 0.25).toFixed(2))))}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <ZoomOut size={15} />
        </button>
        <span className="w-12 text-center font-mono text-xs tabular-nums">
          {Math.round(scale * 100)}%
        </span>
        <button
          type="button"
          aria-label="放大"
          onClick={() => setScale((s) => Math.min(3, Number((s + 0.25).toFixed(2))))}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <ZoomIn size={15} />
        </button>
        <span className="mx-1 h-4 w-px bg-white/20" />
        <button
          type="button"
          aria-label="旋转 90 度"
          onClick={() => setRotate((r) => r + 90)}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <RotateCw size={15} />
        </button>
      </div>
    </dialog>
  );
}
