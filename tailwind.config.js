/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          dark:  '#1a4a2e',
          mid:   '#2d7a4f',
          light: '#4caf75',
          footer:'#0f2d1c',
        },
        gold: {
          DEFAULT: '#c8a84b',
          light:   '#e8c96e',
        },
        cream: '#f8f5ef',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans:  ['Inter', 'system-ui', 'sans-serif'],
      },
      gridTemplateColumns: {
        timeline: '1fr 48px 1fr',
      },
    },
  },
  plugins: [],
};
