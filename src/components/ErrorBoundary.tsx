import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertOctagon, ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { cn } from '../lib/cn';
import { Button } from './Button';
import { Result } from './RichDisplay';

export interface ErrorBoundaryProps {
  children: ReactNode;
  variant?: 'panel' | 'card' | 'page';
  panelName?: string;
  title?: string;
  description?: string;
  resetLabel?: string;
  showDetails?: boolean;
  extraActions?: ReactNode | ((args: { error: Error; reset: () => void }) => ReactNode);
  onError?: (error: Error, info: ErrorInfo) => void;
  onReset?: () => void;
  fallback?: (args: { error: Error; reset: () => void }) => ReactNode;
  className?: string;
}

interface ErrorBoundaryState {
  error: Error | null;
  detailsOpen: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null, detailsOpen: false };

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    this.props.onError?.(error, info);
  }

  reset = () => {
    this.setState({ error: null, detailsOpen: false });
    this.props.onReset?.();
  };

  render() {
    const { error, detailsOpen } = this.state;
    const {
      children,
      variant = 'card',
      panelName,
      title = panelName ? `${panelName} 暂时不可用` : '当前视图遇到异常',
      description = '您的本地草稿与数据不会被清除，可以尝试重新加载该区域。',
      resetLabel = '重新加载',
      showDetails = true,
      extraActions,
      fallback,
      className,
    } = this.props;

    if (!error) return children;
    if (fallback) return fallback({ error, reset: this.reset });

    const resolvedExtra =
      typeof extraActions === 'function' ? extraActions({ error, reset: this.reset }) : extraActions;

    if (variant === 'panel') {
      return (
        <div
          role="alert"
          className={cn(
            'flex h-full flex-col items-center justify-center gap-2.5 p-4 text-center text-xs',
            className,
          )}
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-rose-500/12 text-rose-500">
            <AlertOctagon className="h-4.5 w-4.5" />
          </span>
          <div className="font-semibold text-fg">{title}</div>
          <div className="max-w-[240px] break-words text-[11px] text-fg-muted">
            {error.message || description}
          </div>
          <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              leadingIcon={<RotateCcw className="h-3.5 w-3.5" />}
              onClick={this.reset}
            >
              {resetLabel}
            </Button>
            {resolvedExtra}
          </div>
        </div>
      );
    }

    const content = (
      <div
        role="alert"
        className={cn(
          'w-full rounded-2xl border border-line bg-surface p-6 shadow-tk-sm',
          variant === 'page' && 'max-w-lg shadow-tk-lg',
          className,
        )}
      >
        <Result
          status="error"
          title={title}
          subtitle={description}
          extra={
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button variant="primary" size="sm" leadingIcon={<RotateCcw className="h-3.5 w-3.5" />} onClick={this.reset}>
                {resetLabel}
              </Button>
              {resolvedExtra}
              {showDetails && (
                <Button
                  variant="secondary"
                  size="sm"
                  trailingIcon={detailsOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  onClick={() => this.setState((s) => ({ detailsOpen: !s.detailsOpen }))}
                >
                  {detailsOpen ? '收起详情' : '查看错误详情'}
                </Button>
              )}
            </div>
          }
        />
        {showDetails && detailsOpen && (
          <pre className="mt-4 max-h-44 overflow-auto rounded-xl border border-line bg-subtle p-3 font-mono text-[11px] leading-relaxed text-rose-600 dark:text-rose-400">
            {error.message}
            {error.stack ? `\n\n${error.stack}` : ''}
          </pre>
        )}
      </div>
    );

    if (variant === 'page') {
      return (
        <div className="flex min-h-screen w-screen items-center justify-center bg-canvas p-6 text-fg">
          {content}
        </div>
      );
    }

    return content;
  }
}
