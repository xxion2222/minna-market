import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#E3F2FD',
          100: '#BBDEFB',
          200: '#90CAF9',
          300: '#64B5F6',
          400: '#42A5F5',
          500: '#2196F3',
          600: '#1E88E5',
          700: '#1976D2',
          800: '#1565C0',
          900: '#1B6CA8',
          950: '#0D47A1',
        },
        accent: {
          50: '#FEF9F3',
          100: '#FEF3E6',
          200: '#FDE8CC',
          300: '#FDD5A3',
          400: '#FCC27D',
          500: '#F5A623',
          600: '#E89B1B',
          700: '#D18D16',
          800: '#B37D12',
          900: '#95670D',
          950: '#6B4A09',
        },
        surface: '#F8F7F4',
        text: '#1A1A1A',
        success: '#2E7D32',
        error: '#C62828',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-sora)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '8px',
        card: '16px',
      },
      minHeight: {
        tap: '48px',
      },
      minWidth: {
        tap: '48px',
      },
      spacing: {
        tap: '48px',
      },
    },
  },
  plugins: [],
};

export default config;
