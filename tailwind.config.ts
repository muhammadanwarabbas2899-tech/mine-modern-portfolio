import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#08080A',
          900: '#0E0E11',
          800: '#15151A',
          700: '#1E1E24',
          600: '#2A2A32',
        },
        bone: '#F4F1EA',
        ash: '#8A8A93',
        crimson: { DEFAULT: '#C81E29', soft: '#E23B45', deep: '#7C1119' },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.055em',
      },
      screens: {
        xs: '390px',
        '3xl': '1800px',
      },
    },
  },
  plugins: [],
} satisfies Config;
