// /components/Icon/Icon.jsx
import { IconRegistry, ReactIcon } from './ReactIcon';
import * as CustomIcon from './CustomIcon';

export const Icon = {
  React: ({ type, value = {} }) => {
    const IconComponent = IconRegistry[type];
    if (!IconComponent) {
      console.warn(`React icon "${type}" not found.`);
      return null;
    }
    return <ReactIcon value={value} IconComponent={IconComponent} />;
  },
  ...CustomIcon, // directly expose Expand, Hamburger, etc.
};
