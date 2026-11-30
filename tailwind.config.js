/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './_layouts/**/*.html',
    './_includes/**/*.html',
    './*.html',
    './_posts/**/*.{html,md}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Pacific water
        ocean: {
          50: '#effcfb',
          100: '#d6f5f2',
          200: '#aeebe5',
          300: '#7ad9d2',
          400: '#45bfb9',
          500: '#22a39f',
          600: '#168482',
          700: '#156a69',
          800: '#155555',
          900: '#144747',
          950: '#052a2b',
        },
        // Sunset accent
        coral: {
          300: '#ffb4a1',
          400: '#ff8a6b',
          500: '#f9694a',
          600: '#e64f30',
          700: '#c03d22',
        },
        // Beach
        sand: {
          50: '#fdf9f3',
          100: '#f8efe0',
          200: '#f0dcc0',
        },
        // Black volcanic sand (dark mode)
        volcanic: {
          700: '#3a3532',
          800: '#23201e',
          900: '#171513',
          950: '#0e0d0c',
        },
      },
    },
  },
  plugins: [],
};
