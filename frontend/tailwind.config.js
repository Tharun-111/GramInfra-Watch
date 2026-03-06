/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#0B0C0E', surface: '#111318',
        amber: '#F5A623', danger: '#E8341A',
        safe: '#2ECC71', warn: '#F0C040',
      },
      fontFamily: {
        display: ['Bebas Neue', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
        body: ['Barlow Condensed', 'sans-serif'],
      }
    }
  },
  plugins: []
};
