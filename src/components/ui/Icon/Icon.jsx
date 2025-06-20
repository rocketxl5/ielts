import * as CutstomIcon from './CustomIcon';
import { IconContext } from 'react-icons';
import { IconRegistry } from './registry';
import { useIconContext } from '@contexts';

export const Icon = {
  MergeStyles: (iconType, value = {}) => {
    const { mergeIconStyles } = useIconContext();
    return mergeIconStyles(value, iconType);
  },
  Expand: (value = {}) => {
    const iconProps = Icon.MergeStyles('custom', value);
    return <CutstomIcon.Expand value={{ ...iconProps }} />;
  },
  Hamburger: (value = {}) => {
    const iconProps = Icon.MergeStyles('custom', value);
    return <CutstomIcon.Hamburger value={{ ...iconProps }} />;
  },
  React: ({ type, value = {} }) => {
    const IconComponent = IconRegistry[type];

    if (!IconComponent) {
      console.warn(`React icon "${type}" not found.`);
      return null;
    }
    // const iconProps = Icon.MergeStyles('react', value);
    return (
      <IconContext.Provider value={value}>
        <IconComponent />
      </IconContext.Provider>
    );
  },
};
