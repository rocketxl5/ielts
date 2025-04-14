import { useState, useEffect } from 'react';
import { AuthContext } from './AuthContext';

export const AuthProvider = ({ children }) => {
  // Get the auth state from the local storage (lazy initialization)
  const [auth, setAuth] = useState(
    () => JSON.parse(localStorage.getItem('auth')) || null
  );

  const logout = () => {
    setAuth(null);
  };

  const login = (authData) => {
    setAuth(authData);
  };

  useEffect(() => {
    if (auth) {
      // Save to localStorage when auth state changes
      localStorage.setItem('auth', JSON.stringify(auth));
    } else {
      // Remove from localStorage when auth state is null
      localStorage.removeItem('auth');
    }
  }, [auth]); // Only re-run the effect if auth changes

  return (
    <AuthContext.Provider
      value={{
        auth,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
