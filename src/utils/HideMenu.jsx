import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useMenuContext } from '../contexts/hooks/useMenuContext';

export const HideMenu = () => {
    const location = useLocation();
    const {displayMenu, toggleMenu} = useMenuContext();
    
    useEffect(() => {
        if(displayMenu) {
            toggleMenu();
        }
    }, [location]);

    return null;
};