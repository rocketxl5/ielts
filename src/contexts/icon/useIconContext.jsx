import { useContext } from 'react';
import { IconContext } from './IconContext';

// Custom hook to easily consume the custom icon context
export const useIconContext = () => useContext(IconContext);
