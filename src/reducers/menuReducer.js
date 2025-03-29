import { INIT_MENU, RESET_MENU, TOGGLE_MENU, TOGGLE_SUBMENU } from '../actions/menuActionTypes';

export const menuReducer = (state, action) => {

  switch (action.type) {
    case INIT_MENU:
      return {
        ...state,
        currentIndex: action.payload
      };
    case RESET_MENU:
      return {
        ...state,
        openIndex: null,
        displayMenu: false,
      };
    case TOGGLE_MENU:
      return {
        ...state,
        displayMenu: !state.displayMenu,
      };
    case TOGGLE_SUBMENU:
      return {
        ...state,
        openIndex: action.payload,
      };
    default:
      if (!action.payload || typeof action.payload.current === 'undefined') {
        throw new Error('Payload for UPDATE_INDEX must include current');
      }
  }
};
