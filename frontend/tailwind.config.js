/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1', // Primary Indigo
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },
        surface: {
          bg: '#09090b',        // Dark Zinc canvas
          card: '#121215',      // Card surface
          cardHover: '#18181b', // Card hover surface
          border: '#27272a',    // Subtle border
          borderHover: '#3f3f46'
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.4)',
        'indigo-glow': '0 0 25px -5px rgba(99, 102, 241, 0.25)',
        'cyan-glow': '0 0 25px -5px rgba(56, 189, 248, 0.25)',
        'emerald-glow': '0 0 25px -5px rgba(52, 211, 153, 0.25)',
      }
    },
  },
  plugins: [],
}
