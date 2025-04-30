// Icon.jsx
import { IconContext } from 'react-icons';
import { icons } from './iconRegistry'; // Import the icons registry
import { useCustomIconContext } from '../../contexts/icon/useCustomIconContext'; // Custom hook to get the theme context
import { mergeStyleProps } from '../../assets/utils/mergeStyleProps'; // Utility to merge props

export const Icon = ({ type, value = {} }) => {
  // Get the current context for the icon (from the custom context)
  const context = useCustomIconContext();

  // Fetch the icon entry from the registry
  const entry = icons[type];
  if (!entry) return null; // If no icon found, return null

  // Extract the icon component (either react-icon or custom icon)
  const IconComponent = entry.icon;

  // Check if it's a react-icon (true for react-icons, false for custom icons)
  const isReact = entry.isReactIcon ?? true;

  // Merge the passed props with the context (for custom icons)
  const merged = !isReact ? mergeStyleProps(value, context) : null;

  // If it's a React Icon, we need to wrap it with the IconContext.Provider
  if (isReact) {
    return (
      <IconContext.Provider value={{ ...value }}>
        <IconComponent /> {/* Render the React Icon */}
      </IconContext.Provider>
    );
  }

  // If it's a custom icon, just render it directly with merged styles and classNames
  return <IconComponent className={merged.className} style={merged.style} />;
};
