import { useEffect } from 'react';
import { useMenuContext } from '../contexts/hooks/useMenuContext';

export const HideMenu = () => {
  const { isOpenMenu, toggleMenu } = useMenuContext();

  useEffect(() => {
    const handleClick = (e) => {
      const targets = ['hamburgerBtn', 'expandBtn'];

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
