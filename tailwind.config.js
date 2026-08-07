/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./*.html', './projects/*.html'],
  theme: {
    extend: {
      colors: {
        primary: '#C8202B',
        primaryHover: '#E43A44',
        'brand-dark': '#111111',
        'brand-gray': '#6E7378',
        'brand-light': '#F8F6F6',
        dark: {
          800: '#1E2A3A',
          900: '#141B24',
          950: '#0F1620'
        },
        gray: {
          400: '#9ca3af',
          500: '#6b7280',
          800: '#1f2937'
        }
      },
      fontFamily: {
        display: ['Archivo', 'Arial', 'sans-serif'],
        body: ['Inter', 'Arial', 'sans-serif']
      }
    }
  }
};
