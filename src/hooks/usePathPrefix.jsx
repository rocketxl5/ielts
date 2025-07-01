import { useLocation } from 'react-router-dom';

export const usePathPrefix = () => {
  const { pathname } = useLocation();
  const segments = pathname.split('/').filter(Boolean);
  return segments[0] || null; 
};
