
export const base = 'inline-flex items-center justify-center w-full font-semibold rounded transition-all duration-200 shadow-md';

export const btnVariant = {
  bare: '',
  arrow: 'absolute top-1/2 transform -translate-y-1/2 z-20 rounded-full bg-slate-50/20 flex items-center justify-center',
  nav: ``,
    cta: `${base} text-slate-50 bg-orange-400 hover:bg-orange-500 rounded`,
  ghost: `${base} bg-transparent text-slate-700 hover:bg-slate-100 rounded`,
  link: `${base} border-sky-300 bg-stone-100 text-sky-600 border border-sky-300 rounded`,
  primary: `${base} bg-sky-600 text-white hover:bg-sky-700 border border-sky-600 rounded`,
  secondary: `${base} bg-green-600 text-white hover:bg-green-700 border border-green-600 rounded`,
  side: `${base} bg-slate-50/20 rounded-full hover:bg-slate-100/50 shadow-md`,
  ternary: `${base} bg-yellow-400 text-slate-900 hover:bg-yellow-500 border border-yellow-400 rounded`,
};

export const btnSize = {
  xsm: 'text-sm min-w-4 min-h-8 max-w-8 shadow-none',
  sm: 'text-sm min-w-12 min-h-12 max-w-[160x]',
  md: 'text-base min-h-10',
  lg: 'text-base min-h-10 max-w-[240px]',
  xlg: 'text-lg w-full mx-auto max-w-[500px]',
};

export const getBtnClasses = ({
  variant = 'primary',
  size = 'md',
  wide = false,
  flex = false,
  base = true, 
  className = '',
}) => {
  // console.log(variant);
  return [
    btnVariant[variant] || '',
    btnSize[size] || '',
    flex && 'flex-1',
    className,
  ]
    .filter(Boolean)
    .join(' ');
};