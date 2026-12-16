import { type ThemeConfig } from '../lib/themeSystem';
export interface ThemeEditorProps {
    /** 受控主题配置；缺省时自动绑定外层 <ThemeProvider config={...} onConfigChange={...}> */
    value?: ThemeConfig;
    onChange?: (next: ThemeConfig) => void;
    /** 导出或导入完成后的可选回调（可用于接入 Toast 提示） */
    onNotice?: (message: string, tone?: 'success' | 'danger' | 'info') => void;
    className?: string;
    testId?: string;
}
export declare function ThemeEditor({ value: valueProp, onChange: onChangeProp, onNotice, className, testId, }: ThemeEditorProps): import("react").JSX.Element;
