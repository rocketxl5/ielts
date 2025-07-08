import { useMemo } from 'react';
import { ProfileContext } from './ProfileContext';
import { useTranslationContext } from '@contexts';

export const ProfileProvider = ({ children }) => {
  const { language, translate } = useTranslationContext();

  const profiles = useMemo(
    () => ({
      teachers: translate('teachers.cards'),
      mocktests: translate('mocktests.cards'),
      courses: {
        feature: translate('courses.feature'),
        page: translate('courses.page'),
      },
    }),
    [translate, language]
  );

  return (
    <ProfileContext.Provider value={profiles}>
      {children}
    </ProfileContext.Provider>
  );
};
