
export const base = 'inline-flex items-center justify-center w-full font-semibold rounded transition-all duration-200 shadow-md';

export const btnVariant = {
  bare: '',
  icon: 'absolute top-1/2 transform -translate-y-1/2 rounded-full bg-slate-50/20 flex items-center justify-center text-gray-300 z-20',
  nav: `bg-tranparent`,
  password: 'absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm',
  cta: `${base} text-slate-50 bg-orange-400 hover:bg-orange-500 rounded`,
  ghost: `${base} bg-transparent text-slate-700 hover:bg-slate-100 rounded`,
  link: `${base} border-sky-300 bg-stone-100 text-sky-600 border border-sky-300 rounded`,
  primary: `${base} bg-sky-600 text-white hover:bg-sky-700 border border-sky-600 rounded`,
  secondary: `${base} bg-green-600 text-white hover:bg-green-700 border border-green-600 rounded`,
  side: `${base} bg-slate-50/20 rounded-full hover:bg-slate-100/50 shadow-md`,
  ternary: `${base} bg-yellow-400 text-slate-900 hover:bg-yellow-500 border border-yellow-400 rounded`,
  wide: 'inline-block w-full mx-auto max-w-[500px] px-6 py-3 text-slate-50 bg-orange-400 hover:bg-orange-500 rounded-lg text-lg font-semibold shadow-md transition',
  feature: 'inline-block w-full mx-auto max-w-[500px] px-6 py-3 text-slate-50 bg-orange-400 hover:bg-orange-500 rounded-lg text-lg font-semibold shadow-md transition'
};

export const btnSize = {
  xsm: 'text-responsive-xsm min-h-[clamp(1.75rem,3vw,2.25rem)] px-[clamp(0.5rem,2vw,0.75rem)]',
  sm: 'text-responsive-sm  min-h-[clamp(2rem,3.5vw,2.5rem)] px-[clamp(0.6rem,2vw,0.85rem)]',
  md: 'text-responsive-base min-h-[clamp(2.25rem,4vw,2.75rem)] px-[clamp(0.65rem,2.5vw,0.9rem)]',
  base: 'text-responsive-base min-h-[clamp(2.5rem,4.5vw,3rem)] px-[clamp(0.7rem,2.8vw,1rem)]', // ⭐️ new base size
  lg: 'text-responsive-md   min-h-[clamp(2.75rem,5vw,3.25rem)] px-[clamp(0.8rem,3vw,1.2rem)]',
  xlg: 'text-responsive-md   min-h-[clamp(3rem,6vw,3.5rem)] px-[clamp(1rem,4vw,1.5rem)]',
  fixedSm: 'w-8 h-8 min-w-8 min-h-8',
  fixedBase: 'w-12 h-12 min-w-12 min-h-12',
  fixedMd: 'w-[3.5rem] h-[3.5rem] min-w-[3.5rem] min-h-[3.5rem]',
  fixedLg: 'w-14 h-14 min-w-14 min-h-14',
  fixedLg: 'w-20 h-20 min-w-20 min-h-20',
};
// export const btnSize = {
//   xsm: 'text-responsive-xsm min-h-[clamp(2rem,3vw,2.25rem)] min-w-[clamp(2.5rem,8vw,3.5rem)]',
//   sm: 'text-responsive-sm  min-h-[clamp(2rem,3.2vw,2.4rem)] min-w-[clamp(3rem,10vw,4rem)]',
//   md: 'text-responsive-base min-h-[clamp(2.25rem,3.5vw,2.5rem)] min-w-[clamp(3.5rem,12vw,5rem)]',
//   base: 'text-responsive-base min-h-[clamp(2.4rem,4vw,2.65rem)] min-w-[clamp(4rem,14vw,6rem)]',
//   lg: 'text-responsive-md   min-h-[clamp(2.5rem,4.5vw,2.75rem)] min-w-[clamp(5rem,16vw,7rem)]',
//   xlg: 'text-responsive-md   min-h-[clamp(2.5rem,5vw,2.75rem)]  min-w-[clamp(6rem,18vw,8rem)]',
//   fixedSm: 'w-8 h-8 min-w-8 min-h-8 text-sm',
//   fixedMd: 'w-10 h-10 min-w-10 min-h-10 text-base',
//   fixedLg: 'w-12 h-12 min-w-12 min-h-12 text-lg',
// };


export const getBtnClasses = ({
  variant = 'primary',
  wide = false,
  flex = false,
  base = true, 
  className = '',
  size
}) => {
  // console.log(variant);
  return [
    btnVariant[variant] || '',
    size && btnSize[size] || '',
    flex && 'flex-1',
    className,
  ]
    .filter(Boolean)
    .join(' ');
};