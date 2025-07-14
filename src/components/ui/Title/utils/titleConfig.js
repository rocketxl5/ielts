// titleConfig.js

const fontSize = {
  xsm: 'text-responsive-xsm',
  sm: 'text-responsive-sm',
  base: 'text-responsive-base',
  md: 'text-responsive-md',
  lg: 'text-responsive-lg',
  xl: 'text-responsive-xl',
  banner: 'text-responsive-xl font-bold mb-4',
};

const textAlign = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

const fontWeight = {
  regular: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
  extrabold: 'font-extrabold',
};

const tone = {
  light: 'text-slate-100',
  dark: 'text-stone-800',
};

const border = {
  lightest: 'border-b border-stone-100',  // softest line
  light: 'border-b border-stone-200',
  medium: 'border-b border-stone-400',    // new
  dark: 'border-b border-stone-700',
  darkest: 'border-b border-stone-900',   // new
  none: '',
};

const base = 'py-4 mx-2 mb-4 font-bold leading-none';

export const titlePresets = {
  hero: {
    as: 'h1',
    size: 'xl',
    align: 'center',
    weight: 'extrabold',
    color: 'dark',
    underline: 'none',
  },
  section: {
    as: 'h2',
    size: 'lg',
    align: 'left',
    weight: 'bold',
    color: 'dark',
    underline: 'dark',
  },
  article: {
    as: 'h3',
    size: 'md',
    align: 'left',
    weight: 'bold',
    color: 'dark',
    underline: 'dark',
  },
  paragraph: {
    as: 'h4',
    size: 'base',
    align: 'left',
    weight: 'bold',
    color: 'dark',
    underline: 'light',
  },
  list: {
    as: 'h5',
    size: 'sm',
    align: 'left',
    weight: 'bold',
    color: 'dark',
    underline: 'lightest',
  },
  card: {
    as: 'h3',
    size: 'sm',
    align: 'center',
    weight: 'semibold',
    color: 'dark',
    underline: 'none',
  },
};

export const getTitleClasses = ({
  preset = '',
  as,
  size,
  align,
  weight,
  color,
  underline,
  isBase = true,
  className = '',
}) => {
  const presetStyles = titlePresets[preset] || {};

  const settings = {
    size: size ?? presetStyles.size,
    align: align ?? presetStyles.align,
    weight: weight ?? presetStyles.weight,
    color: color ?? presetStyles.color,
    underline: underline ?? presetStyles.underline,
  };

  const Tag = as || presetStyles.as || 'h2';

  const sizeClass = fontSize[settings.size] || '';
  const alignClass = textAlign[settings.align] || '';
  const weightClass = fontWeight[settings.weight] || '';
  const toneClass = tone[settings.color] || '';
  const borderClass = border[settings.underline] || '';
  const baseClass = isBase ? base : '';

  const finalClassName = [
    sizeClass,
    alignClass,
    weightClass,
    toneClass,
    borderClass,
    baseClass,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return { className: finalClassName, as: Tag };
};

// Optionally export the full config if you need it elsewhere
export const titleConfig = {
  fontSize,
  textAlign,
  fontWeight,
  tone,
  border,
  titlePresets,
};
