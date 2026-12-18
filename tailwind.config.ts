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
          950: '#050706',
          900: '#090D0B',
          850: '#0E1411',
          800: '#131C18',
          700: '#1B2822',
        },
        signal: {
          DEFAULT: '#10B981',
          bright: '#34D399',
          dim: '#065F46',
        },
        bone: '#F1F5F3',
        sage: '#8FA39A',
        'control-border': '#557065',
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
