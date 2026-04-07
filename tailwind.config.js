/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        sage: {
          light: '#F5F8F3',
          DEFAULT: '#F0F4ED',
          dark: '#E0E8DC',
        },
        forest: {
          light: '#0A7558',
          DEFAULT: '#064E3B',
          dark: '#032B20',
        },
        mint: {
          light: '#E5FDF4',
          DEFAULT: '#D1FAE5',
          dark: '#A7F3D0',
        }
      },
    },
  },
  plugins: [],
}
