import { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";
import { callApi } from "@lib/apis/auth";

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("auth");
    if (stored) {
      setAuth(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (auth) {
      localStorage.setItem("auth", JSON.stringify(auth));
      callApi(auth, "tokenVerify")
        .then((response) => {
          if (!(response.status === 200 && response?.data?.status === true)) {
            localStorage.removeItem("auth");
            logout();
          }
        })
        .catch((error) => {
          console.log("Errors: " + error.toString());
          localStorage.removeItem("auth");
          logout();
        });
    } else {
      localStorage.removeItem("auth");
    }
  }, [auth]);

  //   const isTokenExpired = (token) => {
  //   const [, payload] = token.split('.')
  //   const { exp } = JSON.parse(atob(payload))
  //   return Date.now() >= exp * 1000
  // }

  const login = (authData) => setAuth(authData);
  const logout = () => setAuth(null);

  return (
    <AuthContext.Provider
      value={{
        auth,
        user: auth?.user || null,
        role: auth?.role || null,
        token: auth?.token || null,
        isAuthenticated: !!auth,
        login,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
