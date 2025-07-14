const sizeMap = {
  xsm: '0.875rem', // 14px
  sm: '1rem',      // 16px
  md: '1.25rem',   // 20px
  lg: '1.5rem',    // 24px
  xl: '2rem',      // 32px
  xxl: '3rem'      // 32px
};

const colorMap = {
  default: '#334155', // slate-600
  primary: '#0284c7', // sky-600
  secondary: '#16a34a', // green-600
  ghost: '#64748b', // slate-500
  inverted: '#fff',
  light: '#f1f5f9'
};

export const getReactIconClasses = ({ size = 'md', variant = 'default', className = '' }) => {
  return {
    sizeValue: sizeMap[size] || '1.25rem',
    colorValue: colorMap[variant] || '#334155',
    extraClass: className, // ✅ For margins, flex, etc.
  };
};
