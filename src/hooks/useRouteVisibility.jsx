// useRouteVisibility.js
import { useLocation } from 'react-router-dom';

export const useRouteVisibility = ({ hiddenRoutes = [] }) => {
  const { pathname } = useLocation();
  return !hiddenRoutes.includes(pathname);
};
