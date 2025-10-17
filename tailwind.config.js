/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'cs-orange': '#FF6B00',
        'cs-dark': '#1a202c',
        'cs-gray': '#2d3748',
        'cs-light': '#e2e8f0',
      },
      fontFamily: {
        heading: ['Oxanium', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-online': 'pulse 2s infinite',
      },
    },
  },
  plugins: [],
}