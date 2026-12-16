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

export const BRAND_PRESETS: Record<'blue' | 'indigo' | 'amber' | 'teal' | 'violet' | 'rose', BrandTokens> = {
  blue: {
    label: '极简科技蓝',
    brand: '22 93 255',
    brandHover: '64 128 255',
    brandDeep: '14 66 210',
    brandSoft: '232 243 255',
    brandBorder: '190 218 255',
    brandText: '22 93 255',
    dark: {
      brand: '60 126 255',
      brandHover: '106 161 255',
      brandDeep: '48 111 232',
      brandSoft: '28 40 66',
      brandBorder: '52 84 148',
      brandText: '106 161 255',
    },
  },
  indigo: {
    label: '电弧靛蓝',
    brand: '79 70 229',
    brandHover: '67 56 202',
    brandDeep: '55 48 163',
    brandSoft: '238 242 255',
    brandBorder: '199 210 254',
    brandText: '67 56 202',
    dark: {
      brand: '99 102 241',
      brandHover: '120 126 248',
      brandDeep: '79 70 229',
      brandSoft: '36 43 92',
      brandBorder: '76 88 172',
      brandText: '165 180 252',
    },
  },
  amber: {
    label: '熔金琥珀',
    brand: '217 119 6',
    brandHover: '180 83 9',
    brandDeep: '146 64 14',
    brandSoft: '255 251 235',
    brandBorder: '253 230 138',
    brandText: '180 83 9',
    dark: {
      brand: '217 119 6',
      brandHover: '245 158 11',
      brandDeep: '180 83 9',
      brandSoft: '66 42 16',
      brandBorder: '146 92 28',
      brandText: '252 211 77',
    },
  },
  teal: {
    label: '棱镜翡翠',
    brand: '13 148 136',
    brandHover: '15 118 110',
    brandDeep: '17 94 89',
    brandSoft: '240 253 250',
    brandBorder: '153 246 228',
    brandText: '15 118 110',
    dark: {
      brand: '13 148 136',
      brandHover: '20 184 166',
      brandDeep: '15 118 110',
      brandSoft: '17 56 56',
      brandBorder: '36 122 118',
      brandText: '94 234 212',
    },
  },
  violet: {
    label: '量子紫晶',
    brand: '124 58 237',
    brandHover: '109 40 217',
    brandDeep: '91 33 182',
    brandSoft: '245 243 255',
    brandBorder: '221 214 254',
    brandText: '109 40 217',
    dark: {
      brand: '139 92 246',
      brandHover: '157 120 250',
      brandDeep: '124 58 237',
      brandSoft: '48 34 92',
      brandBorder: '98 72 178',
      brandText: '196 181 253',
    },
  },
  rose: {
    label: '绯红激光',
    brand: '225 29 72',
    brandHover: '190 18 60',
    brandDeep: '159 18 57',
    brandSoft: '255 241 242',
    brandBorder: '254 205 211',
    brandText: '190 18 60',
    dark: {
      brand: '225 29 72',
      brandHover: '244 63 94',
      brandDeep: '190 18 60',
      brandSoft: '74 24 42',
      brandBorder: '156 52 84',
      brandText: '253 164 175',
    },
  },
};

export const CONTROL_HEIGHT: Record<Size, string> = {
  sm: 'h-tk-sm text-xs',
  md: 'h-tk-md text-[13px]',
  lg: 'h-tk-lg text-sm',
};
