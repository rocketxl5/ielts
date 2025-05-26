import { IconContext } from './IconContext';

export const IconProvider = ({ value = {}, children }) => {
  // Define default styles with the custom Tailwind color class
  const defaults = {
    className: 'light-icon', // Use your custom Tailwind class here
    style: {},
    size: '2rem', // Default size
    color: '#f5f5f4', // Default color equivalent to tailwind slate-100
  };

  const mergeIconStyles = (localProps = {}, iconType) => {
    // console.log(localProps);
    
    const merged = {
      className: localProps.className ?? value.className ?? defaults.className,
      style: {
        ...defaults.style,
        ...value.style,
        ...localProps.style,
      },
      size: localProps.size ?? value.size ?? defaults.size,
      color: localProps.color ?? value.color ?? defaults.color,
    };
  
    switch (iconType) {
      case 'react':
        return {
          size: merged.size,
          color: merged.color,
        };
  
      case 'custom':
        return {
          className: merged.className,
          style: merged.style,
        };
  
      default:
        console.warn(`Unknown icon type: ${iconType}`);
        return merged; // fallback: full merged object
    }
  };
  
  
  return (
    <IconContext.Provider
      value={{
        ...defaults, // pass base defaults
        ...value, // pass any provider overrides
        mergeIconStyles, // pass the merging function to components
      }}
    >
      {children}
    </IconContext.Provider>
  );
};
