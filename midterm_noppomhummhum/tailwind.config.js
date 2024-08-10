/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Avenir', 'Helvetica', 'Arial', 'sans-serif'],
      },
      colors: {
        'dark-blue': '#2D3250',
        'medium-gray': '#7077A1',
        'light-gray': '#B6BBC4',
        'cookie': '#EADBC8'
      }
    },
  },
  plugins: [],
}