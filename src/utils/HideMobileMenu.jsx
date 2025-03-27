import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useMenuContext } from '../contexts/hooks/useMenuContext';

export const HideMobileMenu = () => {
    const location = useLocation();
    const {displayMobileMenu, toggleMenu} = useMenuContext();
    
    useEffect(() => {
        if(displayMobileMenu) {
            toggleMenu();
        }
    }, [location]);

    return null;
};