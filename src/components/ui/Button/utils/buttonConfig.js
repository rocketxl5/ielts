export const base =
  'inline-flex items-center justify-center font-semibold transition';

export const variant = {
  bare: '',
  primary:
    'bg-sky-600 text-white hover:bg-sky-700 border border-sky-600 rounded shadow-md',
  secondary:
    'bg-green-600 text-white hover:bg-green-700 border border-green-600 rounded shadow-md',
    ternary: 'bg-yellow-400 text-slate-900 hover:bg-yellow-500 border border-yellow-400 rounded shadow-md',
  link: 'bg-transparent text-sky-600 hover:underline border-transparent',
  ghost: 'bg-transparent text-slate-700 hover:bg-slate-100 rounded',
  cta: 'bg-orange-500 text-white hover:bg-orange-600 rounded shadow-lg',
};

export const size = {
  sm: 'px-3 py-1.5 text-sm min-h-8',
  md: 'px-4 py-2 text-base min-h-10',
  lg: 'px-6 py-3 text-lg min-h-12',
};

export const getButtonClasses = ({
  variant = 'primary',
  size = 'md',
  wide = false,
  className = '',
}) => {
  return [
    base,
    variant[variant] || '',
    size[size] || '',
    wide && 'w-full',
    className,
  ]
    .filter(Boolean)
    .join(' ');
};