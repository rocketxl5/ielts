import { useContext } from 'react';
import { ProfileContext } from './ProfileContext';
export const useProfileContext = () => {
  return useContext(ProfileContext);
};
