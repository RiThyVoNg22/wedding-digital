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
        blush: {
          50: '#f7f8f2',
          100: '#eef1e4',
          200: '#d5dcc4',
          300: '#b4be96',
          400: '#8d9868',
          500: '#6b7846',
          600: '#556336',
          700: '#3f4c2a',
          800: '#2f3a20',
        },
        ink: '#2a3320',
      },
      fontFamily: {
        khmer: ['var(--font-khmer)', 'serif'],
        kantumruy: ['var(--font-kantumruy)', 'sans-serif'],
        display: ['var(--font-display)', 'serif'],
        playfair: ['var(--font-playfair)', 'serif'],
        cinzel: ['var(--font-cinzel)', 'serif'],
        script: ['var(--font-script)', 'cursive'],
        sans: ['var(--font-kantumruy)', 'sans-serif'],
      },
      boxShadow: {
        card: '0 18px 50px rgba(47, 58, 32, 0.12)',
      },
    },
  },
  plugins: [],
};

export default config;
