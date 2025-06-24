// tailwind.config.js
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx,json}"],
  safelist: [
    // 2xsm
    '2xsm:left-1/2',
    '2xsm:-translate-x-1/2',

    // xsm
    'xsm:left-1/2',
    'xsm:-translate-x-[calc(50%+90px)]',
    'xsm:-translate-x-[calc(50%-90px)]',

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
        '4xsm': '385px',
        '3xsm': '480px',
        '2xsm': { 'max': '576px' },
        'xsm': { min: '577px', max: '639px' },
        '3xl': '1281px',
      },
      fontSize: {
        'responsive-xsm': 'clamp(0.8rem, 1vw, 0.9rem)', // e.g. small body
        'responsive-sm': 'clamp(0.975rem, 1.5vw, 1rem)', // e.g. small body
        'responsive-base': 'clamp(1rem, 2vw, 1.25rem)',
        'responsive-md': 'clamp(1.3rem, 3vw, 1.5rem)', // e.g. small body
        'responsive-lg': 'clamp(1.5rem, 3vw, 2rem)', // e.g. section headings
        'responsive-xl': 'clamp(1.5rem, 4vw, 3rem)', // e.g. page title
      }
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.scrollbar-hidden': {
          'scrollbar-width': 'none',         // Firefox
          '-ms-overflow-style': 'none',      // Internet Explorer 10+
        },
        '.scrollbar-hidden::-webkit-scrollbar': {
          display: 'none',                   // WebKit (Chrome, Safari)
        },
      })
    },
  ],
}
