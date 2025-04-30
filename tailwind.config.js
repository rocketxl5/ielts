// tailwind.config.js
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx,json}"],
  safelist: [
    // 3sm
    '3sm:left-1/2',
    '3sm:-translate-x-1/2',

    // sm
    'sm:left-1/2',
    'sm:-translate-x-[calc(50%+90px)]',
    'sm:-translate-x-[calc(50%-90px)]',

    // md
    'md:left-1/2',
    'md:-translate-x-[calc(50%+120px)]',
    'md:-translate-x-[calc(50%-120px)]',

    // lg
    'lg:left-1/2',
    'lg:-translate-x-[calc(50%+225px)]',
    'lg:-translate-x-[calc(50%-225px)]',

    // xl
    'xl:left-1/2',
    'xl:-translate-x-[calc(50%+275px)]',
    'xl:-translate-x-[calc(50%-275px)]',

    // 3xl
    '3xl:left-1/2',
    '3xl:-translate-x-[calc(50%+350px)]',
    '3xl:-translate-x-[calc(50%-350px)]',

    // icon cole
    'dark-icon',
    'light-icon'
  ],

  theme: {
    extend: {
      screens: {
        '3sm': { 'max': '576px' },
        '3xl': '1281px',
      },
    },
  },
  plugins: [],
}
