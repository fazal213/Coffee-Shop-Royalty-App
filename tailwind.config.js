
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        latte: {
          light: '#F4E4D7',
          DEFAULT: '#E8D5C4',
          dark: '#D6C0AD',
        },
        cream: '#FFF9F0',
        softBrown: '#A67C6D',
        peach: '#F5D5C8',
      },
      fontFamily: {
        quicksand: ['Quicksand', 'sans-serif'],
        almarai: ['Almarai', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'soft': '0 10px 40px -10px rgba(166, 124, 109, 0.2)',
        'inner-soft': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)',
      },
    },
  },
  plugins: [],
}
