import { Component, type ErrorInfo, type ReactNode } from 'react';
export interface ErrorBoundaryProps {
    children: ReactNode;
    variant?: 'panel' | 'card' | 'page';
    panelName?: string;
    title?: string;
    description?: string;
    resetLabel?: string;
    showDetails?: boolean;
    extraActions?: ReactNode | ((args: {
        error: Error;
        reset: () => void;
    }) => ReactNode);
    onError?: (error: Error, info: ErrorInfo) => void;
    onReset?: () => void;
    fallback?: (args: {
        error: Error;
        reset: () => void;
    }) => ReactNode;
    className?: string;
}
interface ErrorBoundaryState {
    error: Error | null;
    detailsOpen: boolean;
}
export declare class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    state: ErrorBoundaryState;
    static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState>;
    componentDidCatch(error: Error, info: ErrorInfo): void;
    reset: () => void;
    render(): string | number | bigint | boolean | Iterable<ReactNode> | Promise<string | number | bigint | boolean | import("react").ReactPortal | import("react").ReactElement<unknown, string | import("react").JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | import("react").JSX.Element | null | undefined;
}
export {};
