import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type UserRole = "admin" | "user";

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (fullName: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS_STORAGE_KEY = "@baraka_users";
const CURRENT_USER_KEY = "@baraka_current_user";
const LOGIN_ATTEMPTS_KEY = "@baraka_login_attempts";

const RATE_LIMIT_MAX_ATTEMPTS = 3;
const RATE_LIMIT_COOLDOWN_MS = 2 * 60 * 1000;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadCurrentUser();
  }, []);

  const loadCurrentUser = async () => {
    try {
      const userData = await AsyncStorage.getItem(CURRENT_USER_KEY);
      if (userData) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error("Error loading user:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getUsers = async (): Promise<{ [email: string]: { user: User; password: string } }> => {
    try {
      const usersData = await AsyncStorage.getItem(USERS_STORAGE_KEY);
      return usersData ? JSON.parse(usersData) : {};
    } catch {
      return {};
    }
  };

  const saveUsers = async (users: { [email: string]: { user: User; password: string } }) => {
    await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  };

  const getLoginAttempts = async (email: string): Promise<{ count: number; lastAttempt: number }> => {
    try {
      const attemptsData = await AsyncStorage.getItem(LOGIN_ATTEMPTS_KEY);
      const attempts = attemptsData ? JSON.parse(attemptsData) : {};
      return attempts[email] || { count: 0, lastAttempt: 0 };
    } catch {
      return { count: 0, lastAttempt: 0 };
    }
  };

  const updateLoginAttempts = async (email: string, count: number) => {
    try {
      const attemptsData = await AsyncStorage.getItem(LOGIN_ATTEMPTS_KEY);
      const attempts = attemptsData ? JSON.parse(attemptsData) : {};
      attempts[email] = { count, lastAttempt: Date.now() };
      await AsyncStorage.setItem(LOGIN_ATTEMPTS_KEY, JSON.stringify(attempts));
    } catch {
    }
  };

  const clearLoginAttempts = async (email: string) => {
    try {
      const attemptsData = await AsyncStorage.getItem(LOGIN_ATTEMPTS_KEY);
      const attempts = attemptsData ? JSON.parse(attemptsData) : {};
      delete attempts[email];
      await AsyncStorage.setItem(LOGIN_ATTEMPTS_KEY, JSON.stringify(attempts));
    } catch {
    }
  };

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    const normalizedEmail = email.toLowerCase().trim();

    const attempts = await getLoginAttempts(normalizedEmail);
    const timeSinceLastAttempt = Date.now() - attempts.lastAttempt;

    if (attempts.count >= RATE_LIMIT_MAX_ATTEMPTS && timeSinceLastAttempt < RATE_LIMIT_COOLDOWN_MS) {
      const remainingSeconds = Math.ceil((RATE_LIMIT_COOLDOWN_MS - timeSinceLastAttempt) / 1000);
      return { success: false, error: `تم تجاوز الحد المسموح. انتظر ${remainingSeconds} ثانية` };
    }

    if (timeSinceLastAttempt >= RATE_LIMIT_COOLDOWN_MS) {
      await clearLoginAttempts(normalizedEmail);
    }

    const users = await getUsers();
    const userData = users[normalizedEmail];

    if (!userData || userData.password !== password) {
      await updateLoginAttempts(normalizedEmail, (attempts.count % RATE_LIMIT_MAX_ATTEMPTS) + 1);
      return { success: false, error: "البريد الإلكتروني أو كلمة المرور غير صحيحة" };
    }

    await clearLoginAttempts(normalizedEmail);
    setUser(userData.user);
    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userData.user));

    return { success: true };
  };

  const register = async (fullName: string, email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    const normalizedEmail = email.toLowerCase().trim();

    if (!fullName.trim()) {
      return { success: false, error: "الاسم الكامل مطلوب" };
    }

    if (!normalizedEmail) {
      return { success: false, error: "البريد الإلكتروني مطلوب" };
    }

    if (password.length < 6) {
      return { success: false, error: "كلمة المرور يجب أن تكون 6 أحرف على الأقل" };
    }

    const users = await getUsers();

    if (users[normalizedEmail]) {
      return { success: false, error: "البريد الإلكتروني مسجل مسبقاً" };
    }

    const newUser: User = {
      id: Date.now().toString(),
      fullName: fullName.trim(),
      email: normalizedEmail,
      role: "user",
    };

    users[normalizedEmail] = { user: newUser, password };
    await saveUsers(users);

    setUser(newUser);
    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));

    return { success: true };
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem(CURRENT_USER_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
