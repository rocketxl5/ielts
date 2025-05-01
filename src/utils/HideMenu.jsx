import { useEffect } from 'react';
import { useMenuContext } from '../contexts/menu/useMenuContext';

export const HideMenu = () => {
  const { isOpenMenu, toggleMenu } = useMenuContext();

  useEffect(() => {
    const handleClick = (e) => {
      const targets = ['hamburger-btn', 'expand-btn'];

      if (!targets.includes(e.target.name) && isOpenMenu) {
        toggleMenu();
      }
    };
    document.body.addEventListener('click', handleClick);

    return () => {
      document.body.removeEventListener('click', handleClick);
    };
  });

  return null;
};
