import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useMenuContext } from '../contexts/hooks/useMenuContext';

export const HideMenu = () => {
    const location = useLocation();
    const { isMenuOpen, toggleMenu } = useMenuContext();

    useEffect(() => {
      if (isMenuOpen) {
        toggleMenu();
      }
    }, [location]);

    return null;
};