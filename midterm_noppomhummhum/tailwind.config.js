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
        newAmsterdam: ['New Amsterdam', 'sans-serif'],
        oswald: ['Oswald', 'sans-serif'],
        bebasNeue: ['Bebas Neue', 'sans-serif']
      },
      colors: {
        'color1': '#191919',
        'color2': '#FFFBE9',
        'color3': '#E3CAA5',
        'color4': '#4C3BCF'
      },
      backgroundImage: {
        'spiral-pattern': 'linear-gradient(45deg, #F7F7F7, #4C3BCF, #4C3BCF, #F7F7F7)',
      },
    },
  },
  plugins: [
    // eslint-disable-next-line no-undef
    require('@tailwindcss/forms')
  ],
}