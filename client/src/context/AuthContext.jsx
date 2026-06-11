import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../lib/api";

const defaultAuth = {
  user: null,
  login: async () => ({}),
  register: async () => ({}),
  logout: () => {},
  isAuthenticated: false,
};

const AuthContext = createContext(defaultAuth);

function loadUserFromStorage() {
  try {
    const saved = localStorage.getItem("user");
    if (!saved) return null;
    const parsed = JSON.parse(saved);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    localStorage.removeItem("user");
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUserFromStorage);

  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("token", data.token);
    const normalized = {
      id: String(data.user?.id ?? data.user?._id ?? ""),
      name: data.user?.name ?? "",
      email: data.user?.email ?? "",
      role: data.user?.role ?? "user",
    };
    setUser(normalized);
    return data;
  };

  const register = async (name, email, password) => {
    const { data } = await api.post("/auth/register", { name, email, password });
    localStorage.setItem("token", data.token);
    const normalized = {
      id: String(data.user?.id ?? data.user?._id ?? ""),
      name: data.user?.name ?? name,
      email: data.user?.email ?? email,
      role: data.user?.role ?? "user",
    };
    setUser(normalized);
    return data;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, login, register, logout, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
