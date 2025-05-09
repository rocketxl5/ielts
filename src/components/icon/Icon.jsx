import { IconRegistry, ReactIcon } from './ReactIcon';
import { HamburgerIcon, ExpandIcon } from './CustomIcon';
import { useIconContext } from '../../contexts/icon/useIconContext';

export const Icon = {
  MergeStyles: (value = {}, iconType) => {
    const { mergeIconStyles } = useIconContext();
    // console.log(mergeIconStyles(value, iconType));

    return mergeIconStyles(value, iconType);
  },
  React: ({ type, value = {} }) => {
    const IconComponent = IconRegistry[type];
    if (!IconComponent) {
      console.warn(`React icon "${type}" not found.`);
      return null;
    }
    const iconProps = Icon.MergeStyles(value, 'react');
    return <IconComponent {...iconProps} />;
  },

  Hamburger: (value = {}) => {
    const iconProps = Icon.MergeStyles(value, 'custom');
    return <HamburgerIcon value={{ ...iconProps }} />;
  },

  Expand: (value = {}) => {
    console.log(value);

    const iconProps = Icon.MergeStyles(value, 'custom');
    return <ExpandIcon value={{ ...iconProps }} />;
  },
};
