/** @type {import('tailwindcss').Config} */
export default {
  future: { hoverOnlyWhenSupported: true },
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gray: {400:'#94A3B8',500:'#94A3B8',600:'#94A3B8'},
        green: {
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          wa: '#25D366',
        },
        dark: {
          900: '#0D1320',
          800: '#111827',
          700: '#111827',
          600: '#161E2C',
          500: '#253041',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
