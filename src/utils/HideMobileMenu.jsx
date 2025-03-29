import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useMenuContext } from '../contexts/hooks/useMenuContext';

export const HideMobileMenu = () => {
    const location = useLocation();
    const { displayMenu, resetMenu } = useMenuContext();

    useEffect(() => {
      if (displayMenu) {
        resetMenu();
      }
    }, [location]);

    return null;
};