import { useLocation } from 'react-router-dom';

/**
 * Determines visibility for layout components (like header/footer) based on current route.
 *
 * @param {Object} options
 * @param {string[]} [options.hideHeaderOn] - Routes where header should be hidden.
 * @param {string[]} [options.hideFooterOn] - Routes where footer should be hidden.
 * @returns {{ showHeader: boolean, showFooter: boolean }}
 */
export const useRouteVisibility = ({
  hideHeaderOn = [],
  hideFooterOn = [],
} = {}) => {
  const { pathname } = useLocation();

  return {
    showHeader: !hideHeaderOn.includes(pathname),
    showFooter: !hideFooterOn.includes(pathname),
  };
};
