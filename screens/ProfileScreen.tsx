import React, { useState } from "react";
import { StyleSheet, View, TextInput, Pressable, Image, Switch } from "react-native";
import { Feather } from "@expo/vector-icons";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import * as Haptics from "expo-haptics";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { FloatingHomeButton } from "@/components/FloatingHomeButton";
import { useTheme } from "@/hooks/useTheme";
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

  const [name, setName] = useState("أحمد");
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

  const stats = [
    { label: "أيام متتالية", value: "12", icon: "zap" },
    { label: "إنجازات الأسبوع", value: "45", icon: "check-circle" },
    { label: "المعدل اليومي", value: "85%", icon: "trending-up" },
  ];

  return (
    <>
      <ScreenScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.avatarSection}>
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

      <View style={styles.nameSection}>
        <ThemedText style={styles.label}>الاسم</ThemedText>
        <TextInput
          style={[
            styles.nameInput,
            {
              backgroundColor: theme.backgroundDefault,
              color: theme.text,
              borderColor: theme.border,
            },
          ]}
          value={name}
          onChangeText={setName}
          placeholder="أدخل اسمك"
          placeholderTextColor={theme.textSecondary}
          textAlign="right"
        />
      </View>

      <View style={styles.statsSection}>
        <ThemedText style={styles.sectionTitle}>الإحصائيات</ThemedText>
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
        <ThemedText style={styles.sectionTitle}>الإعدادات</ThemedText>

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
            <ThemedText style={styles.settingLabel}>الوضع الليلي</ThemedText>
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
            <ThemedText style={styles.settingLabel}>الإشعارات</ThemedText>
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
            <ThemedText style={styles.settingLabel}>اللغة</ThemedText>
          </View>
          <View style={styles.settingRight}>
            <ThemedText style={styles.settingValue}>العربية</ThemedText>
            <Feather name="chevron-left" size={20} color={theme.textSecondary} />
          </View>
        </Pressable>
      </View>

      <View style={styles.testingSection}>
        <ThemedText style={styles.sectionTitle}>الاختبار</ThemedText>
        <Pressable
          style={({ pressed }) => [
            styles.crashButton,
            { opacity: pressed ? 0.7 : 1 },
          ]}
          onPress={() => navigation.navigate("Crash")}
        >
          <ThemedText style={styles.crashButtonText}>
            اختبار إعادة التشغيل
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
  avatarSection: {
    alignItems: "center",
    marginBottom: Spacing["3xl"],
  },
  avatarGrid: {
    flexDirection: "row",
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
  nameSection: {
    marginBottom: Spacing["3xl"],
  },
  label: {
    fontSize: Typography.small.fontSize,
    fontWeight: "600",
    marginBottom: Spacing.sm,
    opacity: 0.8,
  },
  nameInput: {
    height: Spacing.inputHeight,
    borderWidth: 1,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.lg,
    fontSize: Typography.body.fontSize,
  },
  statsSection: {
    marginBottom: Spacing["3xl"],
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
    marginBottom: Spacing["3xl"],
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
    marginLeft: Spacing.md,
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
