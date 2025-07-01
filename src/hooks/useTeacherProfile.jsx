import { useLocation, useParams } from 'react-router-dom';
import { useTeacherContext } from '@contexts';

export const useTeacherProfile = () => {
  const { name } = useParams();
  const location = useLocation();
  const { cards } = useTeacherContext();

  // Priority: from Link state
  const profileFromState = location.state?.data;

  // Fallback: lookup from context cards
  const profileFromContext = cards.find((p) => p.type === name);

  const profile = profileFromState || profileFromContext;

  return profile;
};
