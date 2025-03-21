import { useReducer, useRef } from 'react';
import { MenuContext } from './MenuContext';
import menuReducer from '../reducers/menuReducer';

const initialState = {
  currentIndex: -1,
  previousIndex: -1,
  delay: 500,
  displayMenu: false,
  displaySubmenu: false,
};

export const MenuProvider = ({ children }) => {
  const btnRefs = useRef([]);
  const submenuRefs = useRef([]);
  const [state, dispatch] = useReducer(menuReducer, initialState);
  const { currentIndex, previousIndex, delay, displayMenu, displaySubmenu } =
    state;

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
    // Dispatch the TOGGLE_MENU action
    dispatch({ type: 'TOGGLE_MENU' });
  };

  return (
    <MenuContext.Provider
      value={{
        currentIndex,
        previousIndex,
        delay,
        displayMenu,
        displaySubmenu,
        resetMenu,
        toggleMenu,
        updateIndex,
        btnRefs,
        submenuRefs,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};
