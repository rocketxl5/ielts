import { TeacherContext } from './TeacherContext';
import { useTranslationContext } from '@contexts';

export const TeacherProvider = ({ children }) => {
  const { translate } = useTranslationContext();
  const teachers = translate('teachers.cards');

  return (
    <TeacherContext.Provider value={teachers}>
      {children}
    </TeacherContext.Provider>
  );
};
