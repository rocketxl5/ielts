import { useEffect, useReducer, useRef } from 'react';
// import { useLocation } from 'react-router-dom';
// import { useTranslationContext } from '../contexts/hooks/useTranslationContext';
// import { useMenuContext } from '../contexts/hooks/useMenuContext';
import menuReducer from '../reducers/menuReducer';

const initialState = {
  currentIndex: -1,
  previousIndex: -1,
  delay: 500,
  displayMenu: false,
  displaySubmenu: false,
};

export const useMobileMenu = () => {
  const hamburgerRef = useRef(null);
  const menuRef = useRef(null);
  const submenuRefs = useRef([]);
  const btnRefs = useRef([]);
  // const {params} = useLocation();

  // const {toggleMenu} = useMenuContext();
  // const {language} = useTranslationContext();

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
    console.log('toggle menu');
    
    dispatch({ type: 'TOGGLE_MENU' });
  };

  // hide mobile menu if language or location changes
  // useEffect(() => {
  //   if(language || params) {
  //     toggleMenu()
  //   }
  // }, [language])

  useEffect(() => {
    console.log(menuRef.current);
    
    if (displayMenu) {
      // set hamburger animation from stack to X [opened]
      hamburgerRef.current?.setAttribute('aria-expanded', 'true');
      menuRef.current?.classList.add('mobile-menu');
      document.body.classList.add('scroll-none');
    } else {
      // set hamburger animation from X to stack [closed]
      hamburgerRef.current?.setAttribute('aria-expanded', 'false');
      menuRef.current?.classList.remove('mobile-menu');
      document.body.classList.remove('scroll-none');
    }
  }, [displayMenu])

  return {currentIndex,
    previousIndex,
    delay,
    displayMenu,
    displaySubmenu,
    resetMenu,
    toggleMenu,
    updateIndex,
    menuRef,
    hamburgerRef,
    btnRefs,
    submenuRefs,}
};
