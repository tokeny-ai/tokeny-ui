import { Component, type ErrorInfo, type ReactNode } from 'react';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { cn } from '../lib/cn';
import { Button } from './Button';
import { Result } from './RichDisplay';

export interface ErrorBoundaryProps {
  children: ReactNode;
  title?: string;
  description?: string;
  resetLabel?: string;
  showDetails?: boolean;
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
      title = '当前视图遇到异常',
      description = '您的本地草稿与数据不会被清除，可以尝试重新加载该区域。',
      resetLabel = '重新加载',
      showDetails = true,
      fallback,
      className,
    } = this.props;

    if (!error) return children;
    if (fallback) return fallback({ error, reset: this.reset });

    return (
      <div
        role="alert"
        className={cn(
          'rounded-2xl border border-line bg-surface p-6 shadow-tk-sm',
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
  }
}
