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
      id: "worship",
      title: "العبادات",
      icon: "star",
      screen: "Worship" as keyof MainStackParamList,
      color: Colors.light.primary,
    },
    {
      id: "quran",
      title: "القرآن",
      icon: "book",
      screen: "Quran" as keyof MainStackParamList,
      color: Colors.light.primary,
    },
    {
      id: "nutrition",
      title: "التغذية",
      icon: "coffee",
      screen: "Nutrition" as keyof MainStackParamList,
      color: Colors.light.primary,
    },
    {
      id: "profile",
      title: "الملف الشخصي",
      icon: "user",
      screen: "Profile" as keyof MainStackParamList,
      color: Colors.light.primary,
    },
  ];

  const handleNavigate = (screen: keyof MainStackParamList) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.navigate(screen);
  };

  return (
    <ScreenScrollView showsVerticalScrollIndicator={false}>
        <ThemedText style={styles.sectionTitle}>الأقسام</ThemedText>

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
                    backgroundColor: item.color + "20",
                  },
                ]}
              >
                <Feather name={item.icon as any} size={28} color={item.color} />
              </View>
              <ThemedText style={styles.menuTitle}>{item.title}</ThemedText>
            </Pressable>
          ))}
        </View>

        <ThemedText style={styles.sectionTitle}>النشاطات الأخيرة</ThemedText>

        <View
          style={[
            styles.activityCard,
            {
              backgroundColor: theme.backgroundDefault,
              borderColor: theme.border,
            },
          ]}
        >
          <View style={styles.activityRow}>
            <View
              style={[
                styles.activityIcon,
                {
                  backgroundColor: isDark
                    ? Colors.dark.success + "20"
                    : Colors.light.success + "20",
                },
              ]}
            >
              <Feather
                name="check"
                size={16}
                color={isDark ? Colors.dark.success : Colors.light.success}
              />
            </View>
            <View style={styles.activityContent}>
              <ThemedText style={styles.activityTitle}>
                صلاة الفجر
              </ThemedText>
              <ThemedText style={styles.activityTime}>منذ ٣ ساعات</ThemedText>
            </View>
          </View>

          <View style={styles.activityRow}>
            <View
              style={[
                styles.activityIcon,
                {
                  backgroundColor: isDark
                    ? Colors.dark.success + "20"
                    : Colors.light.success + "20",
                },
              ]}
            >
              <Feather
                name="check"
                size={16}
                color={isDark ? Colors.dark.success : Colors.light.success}
              />
            </View>
            <View style={styles.activityContent}>
              <ThemedText style={styles.activityTitle}>
                حفظ صفحة ٢٨٥
              </ThemedText>
              <ThemedText style={styles.activityTime}>منذ ساعتين</ThemedText>
            </View>
          </View>

          <View style={styles.activityRow}>
            <View
              style={[
                styles.activityIcon,
                {
                  backgroundColor: isDark
                    ? Colors.dark.success + "20"
                    : Colors.light.success + "20",
                },
              ]}
            >
              <Feather
                name="check"
                size={16}
                color={isDark ? Colors.dark.success : Colors.light.success}
              />
            </View>
            <View style={styles.activityContent}>
              <ThemedText style={styles.activityTitle}>
                تمرين صباحي
              </ThemedText>
              <ThemedText style={styles.activityTime}>منذ ساعة</ThemedText>
            </View>
          </View>
        </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: Typography.h4.fontSize,
    fontWeight: Typography.h4.fontWeight,
    marginBottom: Spacing.lg,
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
    borderWidth: 1,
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
  activityCard: {
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  activityRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: Spacing.md,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: Typography.body.fontSize,
    fontWeight: "500",
    marginBottom: Spacing.xs,
  },
  activityTime: {
    fontSize: Typography.small.fontSize,
    opacity: 0.6,
  },
});
