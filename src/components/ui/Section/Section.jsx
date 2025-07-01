export const Section = ({
  title,
  subtitle,
  variant = 'default',
  children,
  className = '',
  ...rest
}) => {
  const variants = {
    default: 'bg-white',
    light: 'bg-slate-50',
    dark: 'bg-slate-900 text-white',
    primary: 'bg-sky-600 text-white',
  };

  const wrapperClasses = [
    'w-full',
    'py-12',
    'px-4 sm:px-6 lg:px-8',
    variants[variant] || variants.default,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section className={wrapperClasses} {...rest}>
      <div className="max-w-7xl mx-auto">
        {(title || subtitle) && (
          <header className="mb-8 text-center">
            {title && (
              <h2 className="text-3xl font-bold tracking-tight">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-2 text-lg text-slate-600 dark:text-slate-300">
                {subtitle}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
};
