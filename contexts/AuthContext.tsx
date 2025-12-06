import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
import * as Crypto from "expo-crypto";
import { Platform } from "react-native";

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
const CREDENTIALS_PREFIX = "baraka_cred_";

const RATE_LIMIT_MAX_ATTEMPTS = 3;
const RATE_LIMIT_COOLDOWN_MS = 2 * 60 * 1000;

const hashPassword = async (password: string): Promise<string> => {
  const digest = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    password
  );
  return digest;
};

const secureSet = async (key: string, value: string): Promise<void> => {
  if (Platform.OS === "web") {
    await AsyncStorage.setItem(key, value);
  } else {
    await SecureStore.setItemAsync(key, value);
  }
};

const secureGet = async (key: string): Promise<string | null> => {
  if (Platform.OS === "web") {
    return await AsyncStorage.getItem(key);
  } else {
    return await SecureStore.getItemAsync(key);
  }
};

const secureDelete = async (key: string): Promise<void> => {
  if (Platform.OS === "web") {
    await AsyncStorage.removeItem(key);
  } else {
    await SecureStore.deleteItemAsync(key);
  }
};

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

  const getUsers = async (): Promise<{ [email: string]: User }> => {
    try {
      const usersData = await AsyncStorage.getItem(USERS_STORAGE_KEY);
      return usersData ? JSON.parse(usersData) : {};
    } catch {
      return {};
    }
  };

  const saveUsers = async (users: { [email: string]: User }) => {
    await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  };

  const getPasswordHash = async (email: string): Promise<string | null> => {
    const key = CREDENTIALS_PREFIX + email.replace(/[^a-zA-Z0-9]/g, "_");
    return await secureGet(key);
  };

  const savePasswordHash = async (email: string, hashedPassword: string): Promise<void> => {
    const key = CREDENTIALS_PREFIX + email.replace(/[^a-zA-Z0-9]/g, "_");
    await secureSet(key, hashedPassword);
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

    if (!userData) {
      await updateLoginAttempts(normalizedEmail, (attempts.count % RATE_LIMIT_MAX_ATTEMPTS) + 1);
      return { success: false, error: "البريد الإلكتروني أو كلمة المرور غير صحيحة" };
    }

    const storedHash = await getPasswordHash(normalizedEmail);
    const inputHash = await hashPassword(password);

    if (!storedHash || storedHash !== inputHash) {
      await updateLoginAttempts(normalizedEmail, (attempts.count % RATE_LIMIT_MAX_ATTEMPTS) + 1);
      return { success: false, error: "البريد الإلكتروني أو كلمة المرور غير صحيحة" };
    }

    await clearLoginAttempts(normalizedEmail);
    setUser(userData);
    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userData));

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

    const hashedPassword = await hashPassword(password);
    await savePasswordHash(normalizedEmail, hashedPassword);

    users[normalizedEmail] = newUser;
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
