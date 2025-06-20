export const Loader = ({
  size = 'md',       // 'sm' | 'md' | 'lg'
  color = 'sky-500', // Tailwind color suffix
  fullPage = false,  // If true, covers the whole screen
  text = '',
}) => {
  const sizeMap = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-4',
    lg: 'h-12 w-12 border-4',
  };

  const loader = (
    <div className={`flex flex-col items-center justify-center gap-2`}>
      <div
        className={`animate-spin rounded-full border-t-transparent border-solid ${sizeMap[size]} border-${color}`}
      />
      {text && <p className="text-sm text-gray-500">{text}</p>}
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-80">
        {loader}
      </div>
    );
  }

  return loader;
};
