/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        livestock: {
          bg: '#0a1a0f',
          card: '#0f2015',
          border: '#1a3a20',
          primary: '#22c55e',
          warning: '#f59e0b',
          danger: '#ef4444',
          textMuted: '#86efac',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
