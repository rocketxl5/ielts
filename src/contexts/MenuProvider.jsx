import { useEffect, useReducer } from 'react';
import { MenuContext } from './MenuContext';
import { menuReducer } from '../reducers/menuReducer';

const initialState = {
  openIndex: null,
  displayMenu: false,
};

export const MenuProvider = ({ children }) => {
  const [state, dispatch] = useReducer(menuReducer, initialState);
  const { openIndex, displayMenu } = state;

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
    if (!displayMenu) {
      setOpenIndex(null);
    }
  }, [displayMenu]);

  return (
    <MenuContext.Provider
      value={{
        openIndex,
        displayMenu,
        toggleMenu,
        setOpenIndex,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};
