import { OPEN_INDEX, TOGGLE_MENU } from '../actions/menuActionTypes';

export const menuReducer = (state, action) => {

  switch (action.type) {
    case OPEN_INDEX:
      return {
        ...state,
        openIndex: action.payload,
      }
    case TOGGLE_MENU:
      return {
        ...state,
        isOpenMenu: !state.isOpenMenu,
      };
    default:
      if (!action.payload || typeof action.payload.current === 'undefined') {
        throw new Error('Payload for UPDATE_INDEX must include current');
      }
  }
};
