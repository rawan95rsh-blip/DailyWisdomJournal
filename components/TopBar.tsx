import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useAuth } from "@/contexts/AuthContext";
import { Spacing, Typography } from "@/constants/theme";
import * as Haptics from "expo-haptics";

interface TopBarProps {
  onLogout?: () => void;
}

export function TopBar({ onLogout }: TopBarProps) {
  const { theme, isDark } = useTheme();
  const { user, logout } = useAuth();
  const insets = useSafeAreaInsets();

  const handleLogout = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await logout();
    if (onLogout) {
      onLogout();
    }
  };

  if (!user) return null;

  return (
    <View style={[styles.container, { paddingTop: insets.top + Spacing.sm, backgroundColor: isDark ? "#2D1A1F" : "#EFD4C4" }]}>
      <View style={styles.userInfo}>
        <View style={[styles.avatar, { backgroundColor: isDark ? "#4D3038" : "#E2B3C2" }]}>
          <Feather name="user" size={20} color={isDark ? "#E2B3C2" : "#4E0714"} />
        </View>
        <View style={styles.textContainer}>
          <ThemedText style={styles.greeting}>Welcome</ThemedText>
          <ThemedText style={styles.userName}>{user.fullName}</ThemedText>
        </View>
      </View>

      <Pressable onPress={handleLogout} style={styles.logoutButton}>
        <Feather name="log-out" size={20} color={theme.textSecondary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  textContainer: {
    alignItems: "flex-start",
  },
  greeting: {
    fontSize: Typography.small.fontSize,
    opacity: 0.7,
  },
  userName: {
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
  },
  logoutButton: {
    padding: Spacing.sm,
  },
});
