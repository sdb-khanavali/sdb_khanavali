/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        leaf: {
          900: '#0e2b20',
          800: '#153d2e',
          700: '#1e523e',
          100: '#e6f0eb',
        },
        cream: {
          50: '#fdfaf3',
          100: '#fbf7ee',
          200: '#f3ead6',
          300: '#e6d6b8',
        },
        maroon: {
          700: '#6e1c15',
          600: '#8b261d',
          500: '#a63329',
        },
        ghee: {
          400: '#e0a545',
          500: '#c88a2b',
          600: '#a36c1b',
        },
        ink: {
          900: '#241911',
          700: '#4a382b',
          500: '#735e4e',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Noto Serif Kannada"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', '"Noto Sans Kannada"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
