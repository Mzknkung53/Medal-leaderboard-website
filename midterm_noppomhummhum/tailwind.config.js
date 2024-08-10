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
        'color1': '#CEAB93',
        'color2': '#FFFBE9',
        'color3': '#E3CAA5',
        'color4': '#AD8B73'
      }
    },
  },
  plugins: [],
}