/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        editorial: ['"Instrument Serif"', 'serif'],
        heading: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        ink: {
          DEFAULT: '#070709',
          soft: '#101014',
          card: '#16161D',
        },
        paper: '#F7F8FA',
        cobalt: {
          DEFAULT: '#2563EB',
          dark: '#1D4ED8',
          light: '#60A5FA',
          deep: '#172554',
        },
        'emerald-active': '#10B981',
      },
    },
  },
  plugins: [],
};
