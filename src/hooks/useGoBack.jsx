// src/hooks/useGoBack.js
import { useNavigate, useLocation } from 'react-router-dom';

export const useGoBack = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const goBack = () => {
    // If there's no meaningful history, fallback to homepage
    if (location.key === 'default') {
      window.history.length > 1 ? window.history.back() : navigate('/');
    } else {
      navigate(-1);
    }
  };

  return goBack;
};
