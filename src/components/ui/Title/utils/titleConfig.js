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

const fontWeight = {
  regular: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
  extrabold: 'font-extrabold',
};

const lineHeight = {
  tight: 'leading-tight',
  snug: 'leading-snug',
  normal: 'leading-normal',
  relaxed: 'leading-relaxed',
  loose: 'leading-loose',
};

const textAlign = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

const tone = {
  light: 'text-stone-100',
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

const paddingY = {
  none: '',
  xs: 'py-1 sm:py-1.5 md:py-2',
  sm: 'py-2 sm:py-2.5 md:py-3',
  md: 'py-3 sm:py-4 md:py-5',
  lg: 'py-4 sm:py-6 md:py-8',
  xl: 'py-6 sm:py-8 md:py-10',
};


const marginBottom = {
  none: '',
  xs: 'mb-1 sm:mb-2 md:mb-2',
  sm: 'mb-2 sm:mb-3 md:mb-4',
  base: 'mb-4 sm:mb-5 md:mb-6',
  md: 'mb-6 sm:mb-8 md:mb-10',
  lg: 'mb-8 sm:mb-10 md:mb-12',
  xl: 'mb-12 sm:mb-16 md:mb-20',
};


const base = 'py-4 mx-2 mb-4 font-bold leading-none';

export const titlePresets = {
  main: {
    as: 'h1',
    size: 'xl',
    align: 'center',
    line: 'tight',         // tighter for top-level
    weight: 'bold',
    color: 'dark',
    underline: 'none',
    padding: 'xl',
    margin: 'xl',
  },
  hero: {
    as: 'h2',
    size: 'xl',
    align: 'center',
    line: 'tight',
    weight: 'bold',
    color: 'dark',
    underline: 'none',
    padding: 'lg',
    margin: 'lg',
  },
  section: {
    as: 'h2',
    size: 'lg',
    align: 'left',
    line: 'snug',
    weight: 'bold',
    color: 'dark',
    underline: 'dark',
    padding: 'md',
    margin: 'md',
  },
  article: {
    as: 'h3',
    size: 'md',
    align: 'left',
    line: 'normal',
    weight: 'bold',
    color: 'dark',
    underline: 'dark',
    padding: 'md',
    margin: 'base',
  },
  paragraph: {
    as: 'h4',
    size: 'base',
    align: 'left',
    line: 'relaxed',
    weight: 'bold',
    color: 'dark',
    underline: 'light',
    padding: 'sm',
    margin: 'sm',
  },
  item: {
    as: 'h5',
    size: 'sm',
    align: 'left',
    line: 'relaxed',
    weight: 'bold',
    color: 'dark',
    underline: 'lightest',
    padding: 'sm',
    margin: 'xs',
  },
  card: {
    as: 'h3',
    size: 'base',
    align: 'center',
    line: 'normal',
    weight: 'semibold',
    color: 'dark',
    underline: 'none',
    padding: 'sm',
    margin: 'base',
  },
};


export const getTitleClasses = ({
  variant = '',
  as,
  align,
  color,
  line,
  size,
  underline,
  weight,
  margin,
  padding,
  isBase = false,
  className = '',
}) => {
  const presetStyles = titlePresets[variant] || {};

  const settings = {
    size: size ?? presetStyles.size,
    align: align ?? presetStyles.align,
    weight: weight ?? presetStyles.weight,
    color: color ?? presetStyles.color,
    underline: underline ?? presetStyles.underline,
    line: line ?? presetStyles.line,
    padding: padding ?? presetStyles.padding,
    marginBottom: margin ?? presetStyles.margin,
  };

  const Tag = as || presetStyles.as || 'h2';

  const sizeClass = fontSize[settings.size] || '';
  const alignClass = textAlign[settings.align] || '';
  const weightClass = fontWeight[settings.weight] || '';
  const toneClass = tone[settings.color] || '';
  const borderClass = border[settings.underline] || '';
  const lineHeightClass = lineHeight[settings.line] || '';
  const paddingClass = paddingY[settings.padding] || '';
  const marginBottomClass = marginBottom[settings.marginBottom] || '';
  const baseClass = isBase ? base : '';

  const finalClassName = [
    sizeClass,
    alignClass,
    weightClass,
    toneClass,
    borderClass,
    lineHeightClass,
    paddingClass,
    marginBottomClass,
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
