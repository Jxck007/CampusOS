"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";

export type UserRole = "student" | "faculty" | "admin";

export interface AuthUser {
  email: string;
  uid: string;
  role: UserRole;
  displayName?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => Promise<void>;
  getDashboardPath: () => string;
}

const STORAGE_KEY = "campusos_auth";

const AuthContext = createContext<AuthContextValue | null>(null);

function loadStoredUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as AuthUser;
    return data?.email && data?.uid && data?.role ? data : null;
  } catch {
    return null;
  }
}

function saveUser(user: AuthUser | null) {
  if (typeof window === "undefined") return;
  if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  else localStorage.removeItem(STORAGE_KEY);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(loadStoredUser());
    setLoading(false);
  }, []);

  const login = useCallback(
    async (email: string, password: string, role: UserRole) => {
      setLoading(true);
      // Mock auth — replace with Firebase: signInWithEmailAndPassword(auth, email, password)
      // then fetch/set role from Firestore or custom claims
      const mockUser: AuthUser = {
        email,
        uid: `mock-${Date.now()}`,
        role,
        displayName: email.split("@")[0],
      };
      setUser(mockUser);
      saveUser(mockUser);
      setLoading(false);
    },
    []
  );

  const logout = useCallback(async () => {
    setLoading(true);
    // Replace with: await signOut(auth)
    setUser(null);
    saveUser(null);
    setLoading(false);
  }, []);

  const getDashboardPath = useCallback(() => {
    if (!user) return "/login";
    switch (user.role) {
      case "student":
        return "/student";
      case "faculty":
        return "/faculty";
      case "admin":
        return "/admin";
      default:
        return "/login";
    }
  }, [user]);

  const value: AuthContextValue = {
    user,
    loading,
    login,
    logout,
    getDashboardPath,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
