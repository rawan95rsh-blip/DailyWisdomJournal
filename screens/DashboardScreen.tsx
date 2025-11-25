import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { MainStackParamList } from "@/navigation/MainStackNavigator";
import { ThemedText } from "@/components/ThemedText";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { useTheme } from "@/hooks/useTheme";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import * as Haptics from "expo-haptics";

type DashboardScreenProps = {
  navigation: NativeStackNavigationProp<MainStackParamList, "Dashboard">;
};

export default function DashboardScreen({ navigation }: DashboardScreenProps) {
  const { theme, isDark } = useTheme();

  const menuItems = [
    {
      id: "quran",
      title: "القرآن",
      icon: "book",
      screen: "Quran" as keyof MainStackParamList,
    },
    {
      id: "reading",
      title: "القراءة",
      icon: "book-open",
      screen: "Reading" as keyof MainStackParamList,
    },
    {
      id: "exercise",
      title: "التمارين",
      icon: "activity",
      screen: "Exercise" as keyof MainStackParamList,
    },
    {
      id: "nutrition",
      title: "التغذية",
      icon: "coffee",
      screen: "Nutrition" as keyof MainStackParamList,
    },
    {
      id: "lessons",
      title: "الدروس",
      icon: "headphones",
      screen: "Lessons" as keyof MainStackParamList,
    },
    {
      id: "budget",
      title: "الميزانية",
      icon: "dollar-sign",
      screen: "Budget" as keyof MainStackParamList,
    },
  ];

  const handleNavigate = (screen: keyof MainStackParamList) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.navigate(screen);
  };

  return (
    <ScreenScrollView showsVerticalScrollIndicator={false}>
      <ThemedText style={styles.appTitle}>بركة</ThemedText>
      <ThemedText style={[styles.subtitle, { color: theme.textSecondary }]}>
        نظّم يومك بإتقان
      </ThemedText>

      <View style={styles.menuGrid}>
        {menuItems.map((item) => (
          <Pressable
            key={item.id}
            style={({ pressed }) => [
              styles.menuCard,
              {
                backgroundColor: theme.backgroundSecondary,
                borderColor: theme.primary,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
            onPress={() => handleNavigate(item.screen)}
          >
            <View
              style={[
                styles.menuIconContainer,
                {
                  backgroundColor: isDark ? Colors.dark.primaryDark : Colors.light.primaryLight,
                },
              ]}
            >
              <Feather 
                name={item.icon as any} 
                size={28} 
                color={isDark ? Colors.dark.primary : Colors.light.primaryDark} 
              />
            </View>
            <ThemedText style={styles.menuTitle}>{item.title}</ThemedText>
          </Pressable>
        ))}
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.profileButton,
          {
            backgroundColor: isDark ? Colors.dark.primaryDark : Colors.light.primaryDark,
            opacity: pressed ? 0.8 : 1,
          },
        ]}
        onPress={() => handleNavigate("Profile")}
      >
        <Feather name="user" size={20} color="#FFFFFF" />
        <ThemedText style={styles.profileButtonText}>الملف الشخصي</ThemedText>
      </Pressable>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  appTitle: {
    fontSize: 36,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: Typography.body.fontSize,
    textAlign: "center",
    marginBottom: Spacing["3xl"],
  },
  menuGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: Spacing.md,
    marginBottom: Spacing["3xl"],
  },
  menuCard: {
    width: "45%",
    padding: Spacing.xl,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  menuIconContainer: {
    width: 60,
    height: 60,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  menuTitle: {
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
    textAlign: "center",
  },
  profileButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.md,
    gap: Spacing.sm,
  },
  profileButtonText: {
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
