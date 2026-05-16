/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      colors: {
        rose: {
          50:  '#FFF0F3',
          100: '#FFE4EC',
          200: '#FECDD3',
          300: '#FDA4AF',
          400: '#FB7185',
          500: '#F43F5E',
          600: '#E11D48',
          700: '#BE123C',
          800: '#9F1239',
          900: '#881337',
        },
        plum: {
          DEFAULT: '#1A0A12',
          light: '#4C1D2F',
          mid: '#7F1D3F',
        },
        blush: '#FFF0F3',
        cream: '#FFFBFC',
        teal: {
          DEFAULT: '#0D9488',
          light: '#14B8A6',
        },
        amber: {
          DEFAULT: '#F59E0B',
          light: '#FCD34D',
        },
      },
      boxShadow: {
        'rose-sm': '0 2px 16px rgba(251,113,133,0.1)',
        'rose-md': '0 8px 40px rgba(225,29,72,0.15)',
        'rose-lg': '0 20px 60px rgba(225,29,72,0.2)',
      },
    },
  },
  plugins: [],
}
