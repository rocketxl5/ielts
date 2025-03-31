import { useEffect, useReducer } from 'react';
import { MenuContext } from './MenuContext';
import { menuReducer } from '../reducers/menuReducer';

const initialState = {
  openIndex: null,
  isMenuOpen: false,
};

export const MenuProvider = ({ children }) => {
  const [state, dispatch] = useReducer(menuReducer, initialState);
  const { openIndex, isMenuOpen } = state;

  // Add toggleMenu function
  const toggleMenu = () => {
    // Dispatch the TOGGLE_MENU action
    dispatch({ type: 'TOGGLE_MENU' });
    document.body.classList.toggle('scroll-none');
  };

  const setOpenIndex = (value) => {
    dispatch({ type: 'OPEN_INDEX', payload: value });
  };

  useEffect(() => {
    if (!isMenuOpen) {
      setOpenIndex(null);
    }
  }, [isMenuOpen]);

  return (
    <MenuContext.Provider
      value={{
        openIndex,
        isMenuOpen,
        toggleMenu,
        setOpenIndex,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};
