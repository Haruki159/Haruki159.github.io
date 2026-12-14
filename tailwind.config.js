/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0A0A0B',
          surface: '#141416',
          text: '#EDEDED',
        },
        light: {
          bg: '#FAFAFA',
          surface: '#FFFFFF',
          text: '#0A0A0B',
        },
        accent: '#6366F1',
      },
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
        heading: ['"Space Grotesk"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
