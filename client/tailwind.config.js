/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4f46e5', // Indigo-600
          dark: '#4338ca',
          light: '#6366f1',
        },
        secondary: {
          DEFAULT: '#0f172a', // Slate-900
        },
        success: '#10b981', // Emerald-500
        danger: '#f43f5e', // Rose-500
        warning: '#fbbf24', // Amber-400
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
