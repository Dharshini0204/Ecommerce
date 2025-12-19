/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        amazon: {
          orange: '#FF9900',
          blue: '#232F3E',
          light: '#F3F3F3'
        },
        theme: {
          primary: '#2D4A5A',
          secondary: '#4A6B7A',
          tertiary: '#6B8A9A',
          light: '#E5E7EB',
          accent: '#374151'
        }
      }
    },
  },
  plugins: [],
}