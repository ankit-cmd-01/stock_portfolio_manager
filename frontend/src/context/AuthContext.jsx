import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [initializing, setInitializing] = useState(true);

  const checkAuth = async () => {
    try {
      await api.get("portfolios/");
      setIsAuthenticated(true);
      return true;
    } catch {
      setIsAuthenticated(false);
      return false;
    } finally {
      setInitializing(false);
    }
  };

  const login = async (username, password) => {
    try {
      await api.post("login/", { username, password });
      const hasValidSession = await checkAuth();

      if (!hasValidSession) {
        return {
          success: false,
          message: "Login succeeded, but session was not established. Open frontend and backend on the same host.",
        };
      }

      return { success: true };
    } catch (error) {
      const status = error?.response?.status;
      const backendMessage = error?.response?.data?.error || error?.response?.data?.detail;
      let message = backendMessage || "Invalid credentials.";

      if (!error?.response) {
        message = "Cannot reach backend API. Ensure Django server is running on port 8000.";
      } else if (status === 401) {
        message = backendMessage || "Invalid username or password.";
      } else if (status === 403) {
        message = backendMessage || "Login blocked by CORS/CSRF. Restart backend and retry.";
      }

      setIsAuthenticated(false);
      return { success: false, message };
    }
  };

  const logout = async () => {
    try {
      await api.post("logout/");
    } finally {
      setIsAuthenticated(false);
    }
  };

  useEffect(() => {
    checkAuth();

    const handleUnauthorized = () => setIsAuthenticated(false);
    window.addEventListener("auth:unauthorized", handleUnauthorized);

    return () => {
      window.removeEventListener("auth:unauthorized", handleUnauthorized);
    };
  }, []);

  const value = useMemo(
    () => ({
      isAuthenticated,
      initializing,
      login,
      logout,
      checkAuth,
    }),
    [isAuthenticated, initializing]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
