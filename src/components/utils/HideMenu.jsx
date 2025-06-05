import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useMenuContext } from '@contexts';

export const HideMenu = () => {
  const pathname = useLocation()
  const { isOpenMenu, toggleMenu } = useMenuContext();

  // close menu of page change
  useEffect(() => {
    pathname && isOpenMenu && toggleMenu();
  }, [pathname])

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
