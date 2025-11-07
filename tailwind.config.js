/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef7ff',
          100: '#d7ebff',
          200: '#b4d7ff',
          300: '#86bbff',
          400: '#589aff',
          500: '#3a78f2',
          600: '#2b5fd0',
          700: '#234aa6',
          800: '#1f3f86',
          900: '#1d366e',
        }
      }
    },
  },
  plugins: [],
}
