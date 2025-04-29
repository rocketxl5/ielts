// tailwind.config.js
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx,json}"],
  safelist: [
    // Base positioning (both left and right)
    'left-1/2',
    '-translate-x-[calc(50%+277px)]',
    '-translate-x-[calc(50%-275px)]',

    // 3sm
    '3sm:left-1/2',
    '3sm:-translate-x-1/2',

    // sm (newly added for iPhone SE 2 landscape)
    'sm:left-1/2',
    '-translate-x-[calc(50%+90px)]',
    '-translate-x-[calc(50%-90px)]',

    // md
    'md:left-1/2',
    '-translate-x-[calc(50%+120px)]',
    '-translate-x-[calc(50%-120px)]',

    // lg
    'lg:left-1/2',
    '-translate-x-[calc(50%+225px)]',
    '-translate-x-[calc(50%-225px)]',

    // xl
    'xl:left-1/2',
    '-translate-x-[calc(50%+275px)]',
    '-translate-x-[calc(50%-275px)]',
  ],
  theme: {
    extend: {
      screens: {
        '3sm': { 'max': '576px' },
      },
    },
  },
  plugins: [],
}
