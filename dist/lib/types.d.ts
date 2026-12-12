export type Size = 'sm' | 'md' | 'lg';
export type Tone = 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info';
export type ThemeMode = 'light' | 'dark';
export interface BrandTokens {
    brand: string;
    brandHover: string;
    brandDeep: string;
    brandSoft: string;
    brandBorder: string;
    label: string;
}
export declare const BRAND_PRESETS: Record<'indigo' | 'amber' | 'teal' | 'violet' | 'rose', BrandTokens>;
export declare const CONTROL_HEIGHT: Record<Size, string>;
