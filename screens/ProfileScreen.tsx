import React, { useState } from "react";
import { StyleSheet, View, Pressable, Switch } from "react-native";
import { Feather } from "@expo/vector-icons";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { CommonActions } from "@react-navigation/native";
import * as Haptics from "expo-haptics";
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
} from "react-native-reanimated";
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

const avatarOptions = [
  { icon: "user", bg: "#E2B3C2", color: "#4E0714" },
  { icon: "heart", bg: "#AC5B67", color: "#FFFFFF" },
  { icon: "star", bg: "#FFD700", color: "#4E0714" },
  { icon: "sun", bg: "#EFD4C4", color: "#781727" },
  { icon: "moon", bg: "#4E0714", color: "#E2B3C2" },
  { icon: "feather", bg: "#781727", color: "#FFFFFF" },
];

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type AvatarOptionProps = {
  option: typeof avatarOptions[0];
  index: number;
  isSelected: boolean;
  onSelect: () => void;
  isDark: boolean;
};

function AvatarOption({ option, index, isSelected, onSelect, isDark }: AvatarOptionProps) {
  const scale = useSharedValue(1);

  const handlePress = () => {
    scale.value = withSpring(0.9, { damping: 10 }, () => {
      scale.value = withSpring(1, { damping: 8 });
    });
    onSelect();
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      style={[
        styles.avatarOption,
        {
          backgroundColor: option.bg,
          borderColor: isSelected
            ? (isDark ? Colors.dark.primary : Colors.light.primaryDark)
            : "transparent",
          borderWidth: isSelected ? 3 : 0,
        },
        animatedStyle,
      ]}
      onPress={handlePress}
    >
      <Feather name={option.icon as any} size={28} color={option.color} />
      {isSelected ? (
        <View style={styles.selectedBadge}>
          <Feather name="check" size={12} color="#FFFFFF" />
        </View>
      ) : null}
    </AnimatedPressable>
  );
}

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

  const selectedAvatarOption = avatarOptions[selectedAvatar];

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
            <View style={[styles.welcomeAvatar, { backgroundColor: selectedAvatarOption.bg }]}>
              <Feather name={selectedAvatarOption.icon as any} size={28} color={selectedAvatarOption.color} />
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
            {avatarOptions.map((option, index) => (
              <AvatarOption
                key={index}
                option={option}
                index={index}
                isSelected={selectedAvatar === index}
                onSelect={() => selectAvatar(index)}
                isDark={isDark}
              />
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
    flexWrap: "wrap",
    justifyContent: "center",
    gap: Spacing.md,
  },
  avatarOption: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  selectedBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#4E0714",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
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
