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

export const BRAND_PRESETS: Record<'indigo' | 'amber' | 'teal' | 'violet' | 'rose', BrandTokens> = {
  indigo: {
    label: '电弧靛蓝',
    brand: '79 70 229',
    brandHover: '67 56 202',
    brandDeep: '55 48 163',
    brandSoft: '238 242 255',
    brandBorder: '199 210 254',
  },
  amber: {
    label: '熔金琥珀',
    brand: '217 119 6',
    brandHover: '180 83 9',
    brandDeep: '146 64 14',
    brandSoft: '255 251 235',
    brandBorder: '253 230 138',
  },
  teal: {
    label: '棱镜翡翠',
    brand: '13 148 136',
    brandHover: '15 118 110',
    brandDeep: '17 94 89',
    brandSoft: '240 253 250',
    brandBorder: '153 246 228',
  },
  violet: {
    label: '量子紫晶',
    brand: '124 58 237',
    brandHover: '109 40 217',
    brandDeep: '91 33 182',
    brandSoft: '245 243 255',
    brandBorder: '221 214 254',
  },
  rose: {
    label: '绯红激光',
    brand: '225 29 72',
    brandHover: '190 18 60',
    brandDeep: '159 18 57',
    brandSoft: '255 241 242',
    brandBorder: '254 205 211',
  },
};

export const CONTROL_HEIGHT: Record<Size, string> = {
  sm: 'h-8 text-xs',
  md: 'h-9 text-[13px]',
  lg: 'h-[42px] text-sm',
};
