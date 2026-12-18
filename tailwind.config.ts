import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: 'rgb(var(--c-bg) / <alpha-value>)',
          900: 'rgb(var(--c-surface) / <alpha-value>)',
          850: 'rgb(var(--c-surface-alt) / <alpha-value>)',
          800: 'rgb(var(--c-surface-alt) / <alpha-value>)',
          700: 'rgb(var(--c-border-subtle) / <alpha-value>)',
        },
        signal: {
          DEFAULT: 'rgb(var(--c-accent) / <alpha-value>)',
          bright: 'rgb(var(--c-accent-bright) / <alpha-value>)',
          dim: '#065F46',
        },
        'accent-fg': 'rgb(var(--c-accent-fg) / <alpha-value>)',
        bone: 'rgb(var(--c-text) / <alpha-value>)',
        sage: 'rgb(var(--c-muted) / <alpha-value>)',
        'control-border': 'rgb(var(--c-control-border) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
