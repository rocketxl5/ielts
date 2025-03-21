import { INIT_MENU, TOGGLE_MENU, UPDATE_INDEX, RESET_MENU } from '../actions/menuActionTypes';

const menuReducer = (state, action) => {

  switch (action.type) {
    case INIT_MENU:
      return {
        ...state,
      };
      case TOGGLE_MENU:
        return {
          ...state,
          displayMenu: !state.displayMenu,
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
        displayMenu: false,
        displaySubmenu: false,
      };
    default:
      if (!action.payload || typeof action.payload.current === 'undefined') {
        throw new Error('Payload for UPDATE_INDEX must include current');
      }
  }
};

export default menuReducer;
