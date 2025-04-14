import { useEffect, useReducer } from 'react';
import { MenuContext } from './MenuContext';
import { menuReducer } from '../../reducers/menuReducer';

const initialState = {
  openIndex: null,
  isOpenMenu: false,
};

export const MenuProvider = ({ children }) => {
  const [state, dispatch] = useReducer(menuReducer, initialState);
  const { openIndex, isOpenMenu } = state;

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
    if (!isOpenMenu) {
      setOpenIndex(null);
    }
  }, [isOpenMenu]);

  return (
    <MenuContext.Provider
      value={{
        openIndex,
        isOpenMenu,
        toggleMenu,
        setOpenIndex,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};
