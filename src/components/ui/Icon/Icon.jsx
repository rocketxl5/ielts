import * as CutstomIcon from './CustomIcon';
import { IconContext } from 'react-icons';
import { IconRegistry } from './registry';
import { getIconClasses } from './iconConfig';
import { useIconContext } from '@contexts';

export const Icon = {
  MergeStyles: (iconType, value = {}) => {
    const { mergeIconStyles } = useIconContext();
    return mergeIconStyles(value, iconType);
  },
  Dot: (value = {}) => {
    const iconProps = Icon.MergeStyles('custom', value);
    return <CutstomIcon.Dot value={{ ...iconProps }} />;
  },
  Expand: (value = {}) => {
    const iconProps = Icon.MergeStyles('custom', value);
    return <CutstomIcon.Expand value={{ ...iconProps }} />;
  },
  Hamburger: (value = {}) => {
    const iconProps = Icon.MergeStyles('custom', value);
    return <CutstomIcon.Hamburger value={{ ...iconProps }} />;
  },
  React: ({ type, value }) => {
    const IconComponent = IconRegistry[type];

    if (!IconComponent) {
      console.warn(`React icon not found.`);
      return null;
    }
    return (
      <IconContext.Provider value={value}>
        <IconComponent />
      </IconContext.Provider>
    );
  },
  Lucide: ({ type, size, className, variant, ...props }) => {
    const IconComponent = IconRegistry[type];

    if (!IconComponent) {
      console.warn(`Lucide icon not found.`);
      return null;
    }

    const classes = getIconClasses({ size, className, variant });

    return (
      <IconComponent
        className={classes}
        width="1em" // ✅ Let Tailwind control width
        height="1em" // ✅ Let Tailwind control height
        stroke="currentColor" // Optional: ensures `text-*` sets color
        {...props}
      />
    );
  },
};
