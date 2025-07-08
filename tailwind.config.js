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
        'xxl': '1281px',
      },
      fontSize: {
        'responsive-xsm': 'clamp(0.7rem, 0.9vw, 0.85rem)',
        'responsive-sm': 'clamp(0.80rem, 1.2vw, 0.95rem)',
        'responsive-base': 'clamp(0.9rem, 1.5vw, 1.05rem)',  // ✅ Reduced
        'responsive-md': 'clamp(1.05rem, 2vw, 1.3rem)',
        'responsive-lg': 'clamp(1.2rem, 2.5vw, 1.65rem)',
        'responsive-xl': 'clamp(1.4rem, 3.5vw, 2.2rem)',
        'responsive-2xl': 'clamp(1.4rem, 3.75vw, 2.25rem)',
      },
      minHeight: {
        'btn-xsm': 'clamp(2rem, 2vw, 2.25rem)',    // lowered min from 1.75rem to 2rem, max kept 2.25rem
        'btn-sm': 'clamp(2rem, 2.5vw, 2.5rem)',    // min 2rem, max 2.5rem
        'btn-md': 'clamp(2rem, 3vw, 2.5rem)',     // min 2rem, max 2.75rem
        'btn-base': 'clamp(2rem, 3.5vw, 2.5rem)', // min 2rem, max 2.75rem (reduced max from 3rem)
        'btn-lg': 'clamp(2rem, 4vw, 2.5rem)',     // min 2rem, max 2.75rem (reduced max)
        'btn-xl': 'clamp(2rem, 5vw, 2.5rem)',    // min 2rem, max 2.75rem (reduced max)
      },
      minWidth: {
        'btn-xsm': 'clamp(5rem,12vw,7rem)',
        'btn-sm': 'clamp(6rem,13vw,9rem)',
        'btn-md': 'clamp(7rem,15vw,10rem)',
        'btn-base': 'clamp(7.5rem,16vw,11rem)',
        'btn-lg': 'clamp(8rem,18vw,12rem)',
        'btn-xl': 'clamp(9rem,20vw,14rem)',
      },
      padding: {
        'btn-xsm': 'clamp(0.4rem,1vw,0.6rem)',
        'btn-sm': 'clamp(0.5rem,1.5vw,0.75rem)',
        'btn-md': 'clamp(0.65rem,2vw,0.9rem)',
        'btn-base': 'clamp(0.7rem,2.2vw,1rem)',
        'btn-lg': 'clamp(0.8rem,3vw,1.2rem)',
        'btn-xl': 'clamp(1rem,4vw,1.5rem)',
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
