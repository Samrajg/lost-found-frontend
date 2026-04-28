/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0A192F',
        'slate-blue': '#6B7280',
        'crisp-white': '#F8FAFC',
      }
    },
  },
  plugins: [],
}

