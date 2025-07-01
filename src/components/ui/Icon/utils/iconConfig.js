export const iconSize = {
    sm: 'w-4 h-4',
    base: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12',
    full: 'w-full h-full'
};

export const iconVariant = {
    default: 'text-slate-600',
    primary: 'text-sky-600',
    secondary: 'text-green-600',
    ghost: 'text-gray-300',
    light: 'text-slate-100',
    dark: 'text-stone-600',
    blue: 'text-blue-500',
    violet: 'text-violet-500',
    green: 'text-green-500',
    orange: 'text-orange-500'
};

// FINAL VERSION

export const getIconClasses = ({
    size,
    variant = 'default',
    className = '',
}) => {
    return [
        size ? iconSize[size] : 'w-full h-full', // ✅ If size is provided, use it. Else fallback to full size.
        iconVariant[variant] || '',
        className,
    ]
        .filter(Boolean)
        .join(' ');
};

// REFACTOR VERSION
// export const getIconClasses = ({
//     size = 'md',
//     variant = 'default',
//     className = '',
//     fallback = false, // ✅ boolean fallback flag
// }) => {
//     const sizeClass = fallback ? '' : iconSize[size] || 'w-full h-full';
//     const variantClass = fallback ? '' : iconVariant[variant] || 'text-orange-500';
//     return [sizeClass, variantClass || '', className]
//         .filter(Boolean)
//         .join(' ');
// };