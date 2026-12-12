import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}', './playground/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: 'rgb(var(--tkui-brand) / <alpha-value>)',
          hover: 'rgb(var(--tkui-brand-hover) / <alpha-value>)',
          deep: 'rgb(var(--tkui-brand-deep) / <alpha-value>)',
          soft: 'rgb(var(--tkui-brand-soft) / <alpha-value>)',
          border: 'rgb(var(--tkui-brand-border) / <alpha-value>)',
          foreground: 'rgb(var(--tkui-brand-fg) / <alpha-value>)',
        },
        canvas: 'rgb(var(--tkui-canvas) / <alpha-value>)',
        surface: 'rgb(var(--tkui-surface) / <alpha-value>)',
        elevated: 'rgb(var(--tkui-elevated) / <alpha-value>)',
        subtle: 'rgb(var(--tkui-subtle) / <alpha-value>)',
        muted: 'rgb(var(--tkui-muted) / <alpha-value>)',
        line: {
          DEFAULT: 'rgb(var(--tkui-border) / <alpha-value>)',
          strong: 'rgb(var(--tkui-border-strong) / <alpha-value>)',
        },
        fg: {
          DEFAULT: 'rgb(var(--tkui-fg) / <alpha-value>)',
          secondary: 'rgb(var(--tkui-fg-secondary) / <alpha-value>)',
          muted: 'rgb(var(--tkui-fg-muted) / <alpha-value>)',
          dim: 'rgb(var(--tkui-fg-dim) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'tk-xs': '0 1px 2px rgba(15, 23, 42, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.7)',
        'tk-sm': '0 4px 14px -2px rgba(15, 23, 42, 0.07), 0 1px 2px rgba(15, 23, 42, 0.04)',
        'tk-md': '0 14px 34px -6px rgba(15, 23, 42, 0.13), 0 4px 10px -2px rgba(15, 23, 42, 0.06)',
        'tk-lg': '0 26px 60px -14px rgba(15, 23, 42, 0.24), 0 8px 22px -6px rgba(15, 23, 42, 0.10)',
        'tk-brand': '0 4px 14px -2px rgb(var(--tkui-brand) / 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.28)',
        'tk-brand-hover': '0 8px 22px -3px rgb(var(--tkui-brand) / 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.34)',
        'tk-bevel': 'inset 0 1px 0 rgba(255, 255, 255, 0.85), 0 1px 2px rgba(15, 23, 42, 0.05)',
        'tk-inset': 'inset 0 1px 2px rgba(15, 23, 42, 0.06)',
        'tk-dark-bevel': 'inset 0 1px 0 rgba(255, 255, 255, 0.07), 0 2px 8px rgba(0, 0, 0, 0.35)',
        'tk-dark-md': '0 18px 44px -6px rgba(2, 6, 23, 0.65), 0 0 0 1px rgba(148, 163, 184, 0.09), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
        'tk-dark-lg': '0 30px 68px -12px rgba(2, 6, 23, 0.78), 0 0 0 1px rgba(148, 163, 184, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.07)',
      },
      keyframes: {
        'tk-pop-in': {
          '0%': { opacity: '0', transform: 'translateY(-5px) scale(0.96)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'tk-menu-in': {
          '0%': { opacity: '0', transform: 'translateY(-6px) scale(0.96)', filter: 'blur(2px)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)', filter: 'blur(0)' },
        },
        'tk-menu-in-up': {
          '0%': { opacity: '0', transform: 'translateY(6px) scale(0.96)', filter: 'blur(2px)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)', filter: 'blur(0)' },
        },
        'tk-menu-in-left': {
          '0%': { opacity: '0', transform: 'translateX(6px) scale(0.96)', filter: 'blur(2px)' },
          '100%': { opacity: '1', transform: 'translateX(0) scale(1)', filter: 'blur(0)' },
        },
        'tk-menu-in-right': {
          '0%': { opacity: '0', transform: 'translateX(-6px) scale(0.96)', filter: 'blur(2px)' },
          '100%': { opacity: '1', transform: 'translateX(0) scale(1)', filter: 'blur(0)' },
        },
        'tk-tooltip-in': {
          '0%': { opacity: '0', transform: 'translateY(-4px) scale(0.94)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'tk-tooltip-in-up': {
          '0%': { opacity: '0', transform: 'translateY(4px) scale(0.94)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'tk-tooltip-in-left': {
          '0%': { opacity: '0', transform: 'translateX(4px) scale(0.94)' },
          '100%': { opacity: '1', transform: 'translateX(0) scale(1)' },
        },
        'tk-tooltip-in-right': {
          '0%': { opacity: '0', transform: 'translateX(-4px) scale(0.94)' },
          '100%': { opacity: '1', transform: 'translateX(0) scale(1)' },
        },
        'tk-toast-in': {
          '0%': { opacity: '0', transform: 'translateX(24px) scale(0.96)' },
          '70%': { opacity: '1', transform: 'translateX(-2px) scale(1.005)' },
          '100%': { opacity: '1', transform: 'translateX(0) scale(1)' },
        },
        'tk-fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'tk-dialog-in': {
          '0%': { opacity: '0', transform: 'scale(0.94) translateY(10px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        'tk-slide-left': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'tk-slide-right': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'tk-slide-up': {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        'tk-slide-down': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        'tk-check-pop': {
          '0%': { opacity: '0', transform: 'scale(0.45) rotate(-12deg)' },
          '65%': { opacity: '1', transform: 'scale(1.16) rotate(2deg)' },
          '100%': { opacity: '1', transform: 'scale(1) rotate(0deg)' },
        },
        'tk-num-up': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'tk-num-down': {
          '0%': { opacity: '0', transform: 'translateY(-6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'tk-tab-panel-right': {
          '0%': { opacity: '0', transform: 'translateX(8px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'tk-tab-panel-left': {
          '0%': { opacity: '0', transform: 'translateX(-8px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'tk-panel-zoom': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'tk-row-expand': {
          '0%': { opacity: '0', transform: 'translateY(-4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'tk-step-pulse': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgb(var(--tkui-brand) / 0.34)' },
          '50%': { boxShadow: '0 0 0 6px rgb(var(--tkui-brand) / 0)' },
        },
        'tk-shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'tk-stripe': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '28px 0' },
        },
        'tk-shake': {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-4px)' },
          '75%': { transform: 'translateX(4px)' },
        },
      },
      animation: {
        'tk-pop-in': 'tk-pop-in 170ms cubic-bezier(0.16, 1, 0.3, 1)',
        'tk-menu-in': 'tk-menu-in 190ms cubic-bezier(0.16, 1, 0.3, 1)',
        'tk-menu-in-up': 'tk-menu-in-up 190ms cubic-bezier(0.16, 1, 0.3, 1)',
        'tk-menu-in-left': 'tk-menu-in-left 190ms cubic-bezier(0.16, 1, 0.3, 1)',
        'tk-menu-in-right': 'tk-menu-in-right 190ms cubic-bezier(0.16, 1, 0.3, 1)',
        'tk-tooltip-in': 'tk-tooltip-in 140ms cubic-bezier(0.16, 1, 0.3, 1)',
        'tk-tooltip-in-up': 'tk-tooltip-in-up 140ms cubic-bezier(0.16, 1, 0.3, 1)',
        'tk-tooltip-in-left': 'tk-tooltip-in-left 140ms cubic-bezier(0.16, 1, 0.3, 1)',
        'tk-tooltip-in-right': 'tk-tooltip-in-right 140ms cubic-bezier(0.16, 1, 0.3, 1)',
        'tk-toast-in': 'tk-toast-in 260ms cubic-bezier(0.16, 1, 0.3, 1)',
        'tk-fade-in': 'tk-fade-in 170ms ease-out',
        'tk-dialog-in': 'tk-dialog-in 220ms cubic-bezier(0.16, 1, 0.3, 1)',
        'tk-slide-left': 'tk-slide-left 260ms cubic-bezier(0.16, 1, 0.3, 1)',
        'tk-slide-right': 'tk-slide-right 260ms cubic-bezier(0.16, 1, 0.3, 1)',
        'tk-slide-up': 'tk-slide-up 260ms cubic-bezier(0.16, 1, 0.3, 1)',
        'tk-slide-down': 'tk-slide-down 260ms cubic-bezier(0.16, 1, 0.3, 1)',
        'tk-check-pop': 'tk-check-pop 230ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        'tk-num-up': 'tk-num-up 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        'tk-num-down': 'tk-num-down 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        'tk-tab-panel-right': 'tk-tab-panel-right 220ms cubic-bezier(0.16, 1, 0.3, 1)',
        'tk-tab-panel-left': 'tk-tab-panel-left 220ms cubic-bezier(0.16, 1, 0.3, 1)',
        'tk-panel-zoom': 'tk-panel-zoom 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        'tk-row-expand': 'tk-row-expand 200ms cubic-bezier(0.16, 1, 0.3, 1)',
        'tk-step-pulse': 'tk-step-pulse 2.2s ease-in-out infinite',
        'tk-shimmer': 'tk-shimmer 1.6s linear infinite',
        'tk-stripe': 'tk-stripe 0.8s linear infinite',
        'tk-shake': 'tk-shake 220ms ease-in-out',
      },
    },
  },
  plugins: [],
} satisfies Config;
