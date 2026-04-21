import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['var(--font-space-grotesk)'],
        body: ['var(--font-plus-jakarta)'],
      },
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        text: 'var(--text)',
        muted: 'var(--muted)',
        brand: 'var(--brand)',
        accent: 'var(--accent)',
      },
      boxShadow: {
        glow: '0 10px 40px rgba(21, 94, 239, 0.25)',
      },
      animation: {
        floatIn: 'floatIn 600ms ease forwards',
        pulseSoft: 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        floatIn: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.7' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
