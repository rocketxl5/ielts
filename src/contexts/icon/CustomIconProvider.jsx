import { CustomIconContext } from './CustomIconContext';

export const CustomIconProvider = ({ value = {}, children }) => {
  // Provide default values for icons unless overridden
  const defaultValue = {
    className: '', // Default empty className (Tailwind classes can be passed in)
    style: {}, // Default empty style
    size: '1rem', // Default size
    color: 'currentColor', // Default color (Tailwind uses text color)
    ...value, // Overriding values if passed as prop
  };

  return (
    <CustomIconContext.Provider value={defaultValue}>
      {children}
    </CustomIconContext.Provider>
  );
};
