/** @type {import('tailwindcss').Config} */
export default {
    content: [
    "./src/**/*.{js,jsx,ts,tsx,json}"
    ],
    theme: {
    extend: {
      screens: {
        '3sm': { 'max': '576px' }, // Targets devices up to 639px wide, @components: SlideCard.jsx
        '2sm': { 'max': '639px' }, // Targets devices up to 576 wide, @components: SlideCard.jsx
        '3xl': '1920px',            // Targets devices 1920px and wider
      },
    },
  },
      plugins: [],
  }