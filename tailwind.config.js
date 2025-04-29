/** @type {import('tailwindcss').Config} */
export default {
    content: [
    "./src/**/*.{js,jsx,ts,tsx,json}"
    ],
    theme: {
    extend: {
      screens: {
        '3sm': { 'max': '576px' }, // Targets devices up to 639px wide, @components: SlideCard.jsx
        '2sm': { 'min': '577px', 'max': '768px' }, // Targets devices up to 576 wide, @components: SlideCard.jsx
      },
    },
  },
      plugins: [],
  }