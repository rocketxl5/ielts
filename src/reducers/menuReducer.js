import { INIT_MENU, TOGGLE_MOBILE_MENU, UPDATE_INDEX, RESET_MENU } from '../actions/menuActionTypes';

export const menuReducer = (state, action) => {

  switch (action.type) {
    case INIT_MENU:
      return {
        ...state,
        currentIndex: state.payload.current
      };
    case TOGGLE_MOBILE_MENU:
        return {
          ...state,
          displayMobileMenu: !state.displayMobileMenu,
        };
    case UPDATE_INDEX:
      return {
        ...state,
        currentIndex: action.payload.current,
        previousIndex: action.payload.previous,
      };
    case RESET_MENU:
      return {
        ...state,
        currentIndex: -1,
        previousIndex: -1,
        displayMobileMenu: false,
      };
    default:
      if (!action.payload || typeof action.payload.current === 'undefined') {
        throw new Error('Payload for UPDATE_INDEX must include current');
      }
  }
};
