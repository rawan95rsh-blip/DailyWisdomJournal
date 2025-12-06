import React, { useState } from "react";
import { StyleSheet, View, TextInput, Pressable, Image, Switch } from "react-native";
import { Feather } from "@expo/vector-icons";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { CommonActions } from "@react-navigation/native";
import * as Haptics from "expo-haptics";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { FloatingHomeButton } from "@/components/FloatingHomeButton";
import { useTheme } from "@/hooks/useTheme";
import { useAuth } from "@/contexts/AuthContext";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import type { ProfileStackParamList } from "@/navigation/ProfileStackNavigator";

type ProfileScreenProps = {
  navigation: NativeStackNavigationProp<ProfileStackParamList, "Profile">;
};

const avatars = [
  require("../assets/avatars/avatar1.png"),
  require("../assets/avatars/avatar2.png"),
  require("../assets/avatars/avatar3.png"),
];

export default function ProfileScreen({ navigation }: ProfileScreenProps) {
  const { theme, isDark } = useTheme();
  const { user, logout } = useAuth();

  const [selectedAvatar, setSelectedAvatar] = useState(0);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(isDark);

  const selectAvatar = (index: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedAvatar(index);
  };

  const toggleNotifications = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setNotifications(!notifications);
  };

  const toggleDarkMode = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setDarkMode(!darkMode);
  };

  const handleLogout = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await logout();
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: "Login" as any }],
      })
    );
  };

  const stats = [
    { label: "Streak Days", value: "12", icon: "zap" },
    { label: "Weekly Tasks", value: "45", icon: "check-circle" },
    { label: "Daily Average", value: "85%", icon: "trending-up" },
  ];

  return (
    <>
      <ScreenScrollView contentContainerStyle={styles.scrollContent}>
        <View style={[styles.welcomeSection, { backgroundColor: isDark ? Colors.dark.primaryDark : Colors.light.primaryLight }]}>
          <View style={styles.welcomeContent}>
            <View style={[styles.welcomeAvatar, { backgroundColor: isDark ? Colors.dark.primary : Colors.light.primaryDark }]}>
              <Feather name="user" size={28} color="#FFFFFF" />
            </View>
            <View style={styles.welcomeText}>
              <ThemedText style={[styles.welcomeLabel, { color: theme.textSecondary }]}>Welcome</ThemedText>
              <ThemedText style={styles.welcomeName}>{user?.fullName || "Guest"}</ThemedText>
            </View>
          </View>
          <Pressable 
            style={[styles.signOutButton, { backgroundColor: isDark ? Colors.dark.primary : Colors.light.primaryDark }]}
            onPress={handleLogout}
          >
            <Feather name="log-out" size={18} color="#FFFFFF" />
            <ThemedText style={styles.signOutText}>Sign Out</ThemedText>
          </Pressable>
        </View>

        <View style={styles.avatarSection}>
          <ThemedText style={styles.sectionTitle}>Choose Avatar</ThemedText>
          <View style={styles.avatarGrid}>
            {avatars.map((avatar, index) => (
              <Pressable
                key={index}
                style={({ pressed }) => [
                  styles.avatarOption,
                  {
                    borderColor:
                      selectedAvatar === index
                        ? isDark
                          ? Colors.dark.primary
                          : Colors.light.primary
                        : theme.border,
                    borderWidth: selectedAvatar === index ? 3 : 1,
                    opacity: pressed ? 0.7 : 1,
                  },
                ]}
                onPress={() => selectAvatar(index)}
              >
                <Image source={avatar} style={styles.avatarImage} />
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.statsSection}>
          <ThemedText style={styles.sectionTitle}>Statistics</ThemedText>
          <View style={styles.statsGrid}>
            {stats.map((stat, index) => (
              <View
                key={index}
                style={[
                  styles.statCard,
                  {
                    backgroundColor: theme.backgroundDefault,
                    borderColor: theme.border,
                  },
                ]}
              >
                <View
                  style={[
                    styles.statIconContainer,
                    {
                      backgroundColor: isDark
                        ? Colors.dark.primary + "20"
                        : Colors.light.primary + "20",
                    },
                  ]}
                >
                  <Feather
                    name={stat.icon as any}
                    size={20}
                    color={isDark ? Colors.dark.primary : Colors.light.primary}
                  />
                </View>
                <ThemedText style={styles.statValue}>{stat.value}</ThemedText>
                <ThemedText style={styles.statLabel}>{stat.label}</ThemedText>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.settingsSection}>
          <ThemedText style={styles.sectionTitle}>Settings</ThemedText>

          <View
            style={[
              styles.settingItem,
              {
                backgroundColor: theme.backgroundDefault,
                borderColor: theme.border,
              },
            ]}
          >
            <View style={styles.settingContent}>
              <Feather
                name="moon"
                size={20}
                color={theme.text}
                style={styles.settingIcon}
              />
              <ThemedText style={styles.settingLabel}>Dark Mode</ThemedText>
            </View>
            <Switch
              value={darkMode}
              onValueChange={toggleDarkMode}
              trackColor={{
                false: theme.border,
                true: isDark ? Colors.dark.primary : Colors.light.primary,
              }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View
            style={[
              styles.settingItem,
              {
                backgroundColor: theme.backgroundDefault,
                borderColor: theme.border,
              },
            ]}
          >
            <View style={styles.settingContent}>
              <Feather
                name="bell"
                size={20}
                color={theme.text}
                style={styles.settingIcon}
              />
              <ThemedText style={styles.settingLabel}>Notifications</ThemedText>
            </View>
            <Switch
              value={notifications}
              onValueChange={toggleNotifications}
              trackColor={{
                false: theme.border,
                true: isDark ? Colors.dark.primary : Colors.light.primary,
              }}
              thumbColor="#FFFFFF"
            />
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.settingItem,
              {
                backgroundColor: theme.backgroundDefault,
                borderColor: theme.border,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
          >
            <View style={styles.settingContent}>
              <Feather
                name="globe"
                size={20}
                color={theme.text}
                style={styles.settingIcon}
              />
              <ThemedText style={styles.settingLabel}>Language</ThemedText>
            </View>
            <View style={styles.settingRight}>
              <ThemedText style={styles.settingValue}>English</ThemedText>
              <Feather name="chevron-right" size={20} color={theme.textSecondary} />
            </View>
          </Pressable>
        </View>

        <View style={styles.testingSection}>
          <ThemedText style={styles.sectionTitle}>Testing</ThemedText>
          <Pressable
            style={({ pressed }) => [
              styles.crashButton,
              { opacity: pressed ? 0.7 : 1 },
            ]}
            onPress={() => navigation.navigate("Crash")}
          >
            <ThemedText style={styles.crashButtonText}>
              Test App Restart
            </ThemedText>
          </Pressable>
        </View>
      </ScreenScrollView>
      <FloatingHomeButton />
    </>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 80,
  },
  welcomeSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing["2xl"],
  },
  welcomeContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  welcomeAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  welcomeText: {
    gap: Spacing.xs,
  },
  welcomeLabel: {
    fontSize: Typography.small.fontSize,
  },
  welcomeName: {
    fontSize: Typography.h4.fontSize,
    fontWeight: Typography.h4.fontWeight,
  },
  signOutButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  signOutText: {
    fontSize: Typography.small.fontSize,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  avatarSection: {
    marginBottom: Spacing["2xl"],
  },
  avatarGrid: {
    flexDirection: "row",
    justifyContent: "center",
    gap: Spacing.lg,
  },
  avatarOption: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.md,
    overflow: "hidden",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  statsSection: {
    marginBottom: Spacing["2xl"],
  },
  sectionTitle: {
    fontSize: Typography.h4.fontSize,
    fontWeight: Typography.h4.fontWeight,
    marginBottom: Spacing.lg,
  },
  statsGrid: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  statCard: {
    flex: 1,
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    alignItems: "center",
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.xs,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  statValue: {
    fontSize: Typography.h3.fontSize,
    fontWeight: Typography.h3.fontWeight,
    marginBottom: Spacing.xs,
  },
  statLabel: {
    fontSize: Typography.small.fontSize,
    opacity: 0.7,
    textAlign: "center",
  },
  settingsSection: {
    marginBottom: Spacing["2xl"],
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  settingContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  settingIcon: {
    marginRight: Spacing.md,
  },
  settingLabel: {
    fontSize: Typography.body.fontSize,
    fontWeight: "500",
  },
  settingRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  settingValue: {
    fontSize: Typography.body.fontSize,
    opacity: 0.6,
  },
  testingSection: {
    marginBottom: Spacing["2xl"],
  },
  crashButton: {
    backgroundColor: "#FF3B30",
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
  },
  crashButtonText: {
    color: "#FFFFFF",
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
  },
});
