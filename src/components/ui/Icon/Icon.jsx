import * as CutstomIcon from './CustomIcon';
import { IconContext } from 'react-icons';
import { IconRegistry } from './registry';
import { getIconClasses } from './utils/iconConfig';
import { getReactIconClasses } from './utils/reactIconConfig';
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
  React: ({ type, size, className = '', variant = 'default', ...props }) => {
    const IconComponent = IconRegistry[type];

    if (!IconComponent) {
      console.warn(`React icon not found.`);
      return null;
    }
    const { sizeValue, colorValue, extraClass } =
      getReactIconClasses({ size, variant, className }) || {};

    return (
      <IconContext.Provider value={{}}>
        <IconComponent
          size={sizeValue} // ✅ Handles width/height
          color={colorValue} // ✅ Handles stroke/fill
          className={extraClass} // ✅ For spacing or positioning
          {...props}
        />
      </IconContext.Provider>
    );
  },
  Lucide: ({ type, size, className = '', variant = 'default', ...props }) => {
    const IconComponent = IconRegistry[type];

    if (!IconComponent) {
      console.warn(`Lucide icon not found.`);
      return null;
    }

    const classes = getIconClasses({ size, className, variant });

    return (
      <IconComponent
        className={classes}
        stroke="currentColor" // Optional: ensures `text-*` sets color
        {...props}
      />
    );
  },
};
