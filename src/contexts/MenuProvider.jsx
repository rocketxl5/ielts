import { useReducer, useRef } from 'react';
import { MenuContext } from './MenuContext';
import { menuReducer } from '../reducers/menuReducer';

const initialState = {
  openIndex: null,
  delay: 500,
  displayMenu: false,
};

export const MenuProvider = ({ children }) => {
  const hamburgerRef = useRef(null);
  const menuRef = useRef(null);

  const [state, dispatch] = useReducer(menuReducer, initialState);
  const { openIndex, delay, displayMenu } = state;

  // const  = (index) => {
  //   dispatch({ type: 'INIT_MENU', payload: index });
  // };

  // Add resetMobileMenu function
  const resetMenu = () => {
    // Dispatch the RESET_MENU action
    dispatch({ type: 'RESET_MENU' });
  };

  // Add toggleMenu function
  const toggleMenu = () => {
    // Dispatch the TOGGLE_MENU action
    document.body.classList.toggle('scroll-none');
    dispatch({ type: 'TOGGLE_MENU' });
  };

  const toggleSubmenu = (index) => {
    dispatch({ type: 'TOGGLE_SUBMENU', payload: index });
  };

  return (
    <MenuContext.Provider
      value={{
        openIndex,
        delay,
        displayMenu,
        resetMenu,
        toggleMenu,
        toggleSubmenu,
        hamburgerRef,
        menuRef,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};
