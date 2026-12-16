import { type ThemeConfig } from '../lib/themeSystem';
export interface ThemeCustomizerProps {
    /** 受控主题配置；缺省时自动绑定外层 <ThemeProvider config={...} onConfigChange={...}> */
    value?: ThemeConfig;
    onChange?: (next: ThemeConfig) => void;
    /** 展示形态：panel 嵌入式面板（用于设置页/令牌页）/ drawer 侧滑抽屉 */
    variant?: 'panel' | 'drawer';
    /** variant="drawer" 时的开关状态 */
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    title?: string;
    description?: string;
    /** 隐藏底部 JSON/CSS 复制操作（默认 false） */
    hideExport?: boolean;
    className?: string;
    testId?: string;
}
export declare function ThemeCustomizer({ value: valueProp, onChange: onChangeProp, variant, open, onOpenChange, title, description, hideExport, className, testId, }: ThemeCustomizerProps): import("react").JSX.Element;
