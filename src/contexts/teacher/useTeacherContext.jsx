import { useContext } from 'react';
import { TeacherContext } from './TeacherContext';
export const useTeacherContext = () => {
  return useContext(TeacherContext);
};
