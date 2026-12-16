export type Size = 'sm' | 'md' | 'lg';
export type Tone = 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info';
export type ThemeMode = 'light' | 'dark' | 'system';
export interface BrandTokens {
    brand: string;
    brandHover: string;
    brandDeep: string;
    brandSoft: string;
    brandBorder: string;
    /** High-contrast foreground text color for brand accents & soft pills (auto-calibrated for Light & Dark) */
    brandText?: string;
    label: string;
    /** Optional dark-theme calibrated brand palette (prevents light brandSoft/brandBorder washout in dark mode) */
    dark?: {
        brand: string;
        brandHover: string;
        brandDeep: string;
        brandSoft: string;
        brandBorder: string;
        brandText?: string;
    };
}
export declare const BRAND_PRESETS: Record<'blue' | 'indigo' | 'amber' | 'teal' | 'violet' | 'rose', BrandTokens>;
export declare const CONTROL_HEIGHT: Record<Size, string>;
