import { createContext, useContext, useEffect, useState } from "react";
import { adminUser } from "../data/siteData";

const AuthContext = createContext(null);
const LOCAL_STORAGE_KEY = "sbilab-admin";

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setAdmin(window.localStorage.getItem(LOCAL_STORAGE_KEY) === "true");
  }, []);

  const login = ({ username, password }) => {
    const normalized = username.trim().toLowerCase();
    if (normalized === adminUser.username && password === adminUser.password) {
      setAdmin(true);
      window.localStorage.setItem(LOCAL_STORAGE_KEY, "true");
      return true;
    }
    return false;
  };

  const logout = () => {
    setAdmin(false);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
  };

  return (
    <AuthContext.Provider value={{ admin, login, logout, user: admin ? adminUser : null }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
