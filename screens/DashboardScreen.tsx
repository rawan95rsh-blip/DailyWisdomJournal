import React from "react";
import { View, StyleSheet, Pressable, ScrollView } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { MainStackParamList } from "@/navigation/MainStackNavigator";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import * as Haptics from "expo-haptics";

type DashboardScreenProps = {
  navigation: NativeStackNavigationProp<MainStackParamList, "Dashboard">;
};

export default function DashboardScreen({ navigation }: DashboardScreenProps) {
  const { theme, isDark } = useTheme();
  const insets = useSafeAreaInsets();

  const headerHeight = 90;

  const menuItems = [
    {
      id: "worship",
      title: "العبادات",
      icon: "star",
      screen: "Worship" as keyof MainStackParamList,
      color: "#2A9D8F",
    },
    {
      id: "quran",
      title: "القرآن",
      icon: "book",
      screen: "Quran" as keyof MainStackParamList,
      color: "#E76F51",
    },
    {
      id: "nutrition",
      title: "التغذية",
      icon: "coffee",
      screen: "Nutrition" as keyof MainStackParamList,
      color: "#F4A261",
    },
    {
      id: "profile",
      title: "الملف الشخصي",
      icon: "user",
      screen: "Profile" as keyof MainStackParamList,
      color: "#264653",
    },
  ];

  const handleNavigate = (screen: keyof MainStackParamList) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.navigate(screen);
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + Spacing.lg,
            backgroundColor: theme.backgroundRoot,
          },
        ]}
      >
        <View style={styles.headerContent}>
          <View>
            <ThemedText style={styles.greeting}>السلام عليكم</ThemedText>
            <ThemedText style={styles.date}>
              الأحد ١٦ جمادى الأولى ١٤٤٧
            </ThemedText>
          </View>
          <Pressable
            style={({ pressed }) => [
              styles.settingsButton,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Feather name="settings" size={24} color={theme.text} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: headerHeight + Spacing.xl,
            paddingBottom: insets.bottom + Spacing["3xl"],
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <ThemedText style={styles.sectionTitle}>الأقسام</ThemedText>

        <View style={styles.menuGrid}>
          {menuItems.map((item) => (
            <Pressable
              key={item.id}
              style={({ pressed }) => [
                styles.menuCard,
                {
                  backgroundColor: theme.backgroundDefault,
                  borderColor: theme.border,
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
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  greeting: {
    fontSize: Typography.h3.fontSize,
    fontWeight: Typography.h3.fontWeight,
    marginBottom: Spacing.xs,
  },
  date: {
    fontSize: Typography.small.fontSize,
    opacity: 0.7,
  },
  settingsButton: {
    padding: Spacing.sm,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.xl,
  },
  sectionTitle: {
    fontSize: Typography.h4.fontSize,
    fontWeight: Typography.h4.fontWeight,
    marginBottom: Spacing.lg,
  },
  menuGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -Spacing.sm,
    marginBottom: Spacing["3xl"],
  },
  menuCard: {
    width: "47%",
    margin: Spacing.sm,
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
