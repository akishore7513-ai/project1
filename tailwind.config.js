/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#07080C',
        slatebase: '#101116',
        ivory: '#F4F4F6',
        muted: '#8E92A4',
        gold: {
          DEFAULT: '#D4AF37',
          light: '#F3D982',
          dark: '#9C7A1B',
        },
        ambercin: '#F59E0B',
        cyan: {
          electric: '#38BDF8',
          deep: '#0284C7',
        },
      },
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0, 0, 0, 0.45)',
        goldglow: '0 0 36px rgba(212, 175, 55, 0.18)',
        cyanglow: '0 0 36px rgba(56, 189, 248, 0.18)',
      },
      animation: {
        'pulse-slow': 'pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 28s linear infinite',
      },
    },
  },
  plugins: [],
};
