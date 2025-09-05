/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './index.html',
  ],
  theme: {
    extend: {
      colors: {
        'baby-blue': {
          DEFAULT: '#7CD1F9',
          light: '#A0E0FF',
          dark: '#5ABFE0',
        },
        'blush-pink': '#FFC7D1',
        'mint': {
          DEFAULT: '#B8F2E6',
          light: '#D0FCEF',
          dark: '#9FE0D0',
        },
        'sunshine': '#FFD866',
        'navy': '#16223A',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
      }
    },
  },
  plugins: [],
};
