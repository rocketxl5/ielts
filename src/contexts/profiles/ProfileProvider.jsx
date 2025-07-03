import { ProfileContext } from './ProfileContext';
import { useTranslationContext } from '@contexts';

export const ProfileProvider = ({ children }) => {
  const { translate } = useTranslationContext();
    const profiles = {
    teachers: translate('teachers.cards'),
    courses: translate('courses.cards'),
    mocktests: translate('mocktests.cards'),
    // add more here as needed
  };

  return (
    <ProfileContext.Provider value={profiles}>
      {children}
    </ProfileContext.Provider>
  );
};
