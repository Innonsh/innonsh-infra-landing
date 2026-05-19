/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        ink: {
          50:  '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
          950: '#020617',
        },
        indigo: {
          50:  '#EEF2FF',
          100: '#E0E7FF',
          500: '#6366F1',
          600: '#4F46E5',
          700: '#4338CA',
          800: '#3730A3',
          900: '#312E81',
        },
        teal: {
          50:  '#F0FDFA',
          100: '#CCFBF1',
          400: '#2DD4BF',
          500: '#14B8A6',
          600: '#0D9488',
          700: '#0F766E',
        }
      },
      boxShadow: {
        'soft':   '0 1px 2px rgba(15,23,42,.04), 0 4px 12px rgba(15,23,42,.04)',
        'card':   '0 1px 2px rgba(15,23,42,.05), 0 8px 24px rgba(15,23,42,.06)',
        'lift':   '0 10px 30px -10px rgba(67,56,202,.25), 0 4px 14px rgba(15,23,42,.06)',
        'inner-line': 'inset 0 0 0 1px rgba(15,23,42,.06)',
      }
    },
  },
  plugins: [],
}
