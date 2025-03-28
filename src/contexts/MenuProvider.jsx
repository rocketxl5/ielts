import { useReducer, useRef } from 'react';
import { MenuContext } from './MenuContext';
import { menuReducer } from '../reducers/menuReducer';

const initialState = {
  currentIndex: -1,
  previousIndex: -1,
  delay: 500,
  displayMobileMenu: false,
};

export const MenuProvider = ({ children }) => {
  const btnRefs = useRef([]);
  const submenuRefs = useRef([]);
  const hamburgerRef = useRef(null);
  const menuRef = useRef(null);

  const [state, dispatch] = useReducer(menuReducer, initialState);
  const { currentIndex, previousIndex, delay, displayMobileMenu } = state;

  const initializeMenu = (current) => {
    dispatch({ type: 'INIT_MENU', payload: { current } });
  };

  // Add resetMenu function
  const resetMenu = () => {
    // Dispatch the RESET_MENU action
    dispatch({ type: 'RESET_MENU' });
  };

  // Add updateIndex function
  const updateIndex = (current, previous) => {
    // Dispatch the UPDATE_INDEX action
    dispatch({ type: 'UPDATE_INDEX', payload: { current, previous } });
  };

  // Add toggleMenu function
  const toggleMenu = () => {
    // Dispatch the TOGGLE_MOBILE_MENU action
    document.body.classList.toggle('scroll-none');
    dispatch({ type: 'TOGGLE_MOBILE_MENU' });
  };

  return (
    <MenuContext.Provider
      value={{
        currentIndex,
        previousIndex,
        delay,
        displayMobileMenu,
        initializeMenu,
        resetMenu,
        toggleMenu,
        updateIndex,
        hamburgerRef,
        menuRef,
        btnRefs,
        submenuRefs,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};
