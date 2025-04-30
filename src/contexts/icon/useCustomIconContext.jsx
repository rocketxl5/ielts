import { useContext } from 'react';
import { CustomIconContext } from './CustomIconContext';

// Custom hook to easily consume the custom icon context
export const useCustomIconContext = () => useContext(CustomIconContext);
