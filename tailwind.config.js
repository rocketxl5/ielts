/** @type {import('tailwindcss').Config} */
export default {
    content: [
    "./src/**/*.{js,jsx,ts,tsx,json}"
    ],
    theme: {
    extend: {
      screens: {
        '2xsm': { 'max': '480px' }, // Targets devices up to 480px wide,
        'xsm': { 'max': '639px' }, // Targets devices up to 639px wide,
      },
    },
  },
      plugins: [],
  }