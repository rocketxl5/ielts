import { IconContext } from 'react-icons';
import { IconRegistry } from './registry';
import { HamburgerIcon, ExpandIcon } from './CustomIcon';
import { useIconContext } from '../../contexts/icon/useIconContext';

export const Icon = {
  MergeStyles: (value = {}, iconType) => {
    const { mergeIconStyles } = useIconContext();
    return mergeIconStyles(value, iconType);
  },
  React: ({ type, value = {} }) => {
    const IconComponent = IconRegistry[type];
    if (!IconComponent) {
      console.warn(`React icon "${type}" not found.`);
      return null;
    }
    const iconProps = Icon.MergeStyles(value, 'react');
    return (
      <IconContext.Provider value={iconProps}>
        <IconComponent />
      </IconContext.Provider>
    );
  },

  Hamburger: (value = {}) => {
    const iconProps = Icon.MergeStyles(value, 'custom');
    return <HamburgerIcon value={{ ...iconProps }} />;
  },

  Expand: (value = {}) => {
    const iconProps = Icon.MergeStyles(value, 'custom');
    return <ExpandIcon value={{ ...iconProps }} />;
  },
};
