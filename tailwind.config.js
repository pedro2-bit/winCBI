/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00008B',
          dark: '#00008B',
          light: '#87CEEB'
        }
      }
    },
  },
  plugins: [],
}