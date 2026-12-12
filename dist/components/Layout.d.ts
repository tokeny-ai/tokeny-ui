import { type HTMLAttributes, type ReactNode } from 'react';
export interface DividerProps extends HTMLAttributes<HTMLDivElement> {
    orientation?: 'horizontal' | 'vertical';
    dashed?: boolean;
    gradient?: boolean;
    label?: ReactNode;
    labelAlign?: 'left' | 'center' | 'right';
}
export declare function Divider({ orientation, dashed, gradient, label, labelAlign, className, ...props }: DividerProps): import("react").JSX.Element;
export interface SplitterProps {
    direction?: 'horizontal' | 'vertical';
    defaultRatio?: number;
    minRatio?: number;
    maxRatio?: number;
    primary: ReactNode;
    secondary: ReactNode;
    onRatioChange?: (ratio: number) => void;
    className?: string;
}
export declare function Splitter({ direction, defaultRatio, minRatio, maxRatio, primary, secondary, onRatioChange, className, }: SplitterProps): import("react").JSX.Element;
export declare function Kbd({ children, className, }: {
    children: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export interface CopyableTextProps {
    text: string;
    displayText?: ReactNode;
    mono?: boolean;
    className?: string;
}
export declare function CopyableText({ text, displayText, mono, className, }: CopyableTextProps): import("react").JSX.Element;
export interface CodeBlockProps {
    code: string;
    language?: string;
    filename?: string;
    showLineNumbers?: boolean;
    highlightLines?: number[];
    className?: string;
}
export declare function CodeBlock({ code, language, filename, showLineNumbers, highlightLines, className, }: CodeBlockProps): import("react").JSX.Element;
