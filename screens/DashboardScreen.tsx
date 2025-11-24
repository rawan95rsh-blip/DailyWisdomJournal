import React, { useState } from "react";
import { View, StyleSheet, Pressable, ScrollView } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Colors, Spacing, BorderRadius, Typography, Shadow } from "@/constants/theme";

export default function DashboardScreen() {
  const { theme, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const [showQuickAdd, setShowQuickAdd] = useState(false);

  const headerHeight = 90;

  const stats = [
    { id: "worship", title: "العبادات", completed: 3, total: 5, icon: "star" },
    { id: "quran", title: "القرآن", completed: 2, total: 3, icon: "book" },
    { id: "nutrition", title: "التغذية", completed: 2, total: 3, icon: "coffee" },
    { id: "exercise", title: "الرياضة", completed: 1, total: 1, icon: "activity" },
    { id: "reading", title: "القراءة", completed: 0, total: 1, icon: "book-open" },
  ];

  const getProgressColor = (completed: number, total: number) => {
    const percentage = (completed / total) * 100;
    if (percentage === 100) return isDark ? Colors.dark.success : Colors.light.success;
    if (percentage >= 50) return isDark ? Colors.dark.primary : Colors.light.primary;
    return isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;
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
            paddingBottom: tabBarHeight + Spacing["5xl"] + Spacing.xl,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <ThemedText style={styles.sectionTitle}>إنجازات اليوم</ThemedText>

        <View style={styles.statsGrid}>
          {stats.map((stat) => (
            <Pressable
              key={stat.id}
              style={({ pressed }) => [
                styles.statCard,
                {
                  backgroundColor: theme.backgroundDefault,
                  borderColor: theme.border,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <View
                style={[
                  styles.iconContainer,
                  {
                    backgroundColor: isDark
                      ? Colors.dark.backgroundSecondary
                      : Colors.light.backgroundSecondary,
                  },
                ]}
              >
                <Feather
                  name={stat.icon as any}
                  size={20}
                  color={getProgressColor(stat.completed, stat.total)}
                />
              </View>
              <ThemedText style={styles.statTitle}>{stat.title}</ThemedText>
              <View style={styles.progressContainer}>
                <View
                  style={[
                    styles.progressBar,
                    { backgroundColor: theme.border },
                  ]}
                >
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${(stat.completed / stat.total) * 100}%`,
                        backgroundColor: getProgressColor(
                          stat.completed,
                          stat.total
                        ),
                      },
                    ]}
                  />
                </View>
                <ThemedText style={styles.statCount}>
                  {stat.completed}/{stat.total}
                </ThemedText>
              </View>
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

      <Pressable
        style={({ pressed }) => [
          styles.fab,
          {
            bottom: tabBarHeight + Spacing.xl,
            right: Spacing.xl,
            backgroundColor: isDark ? Colors.dark.primary : Colors.light.primary,
            opacity: pressed ? 0.8 : 1,
            ...Shadow.fab,
          },
        ]}
        onPress={() => setShowQuickAdd(!showQuickAdd)}
      >
        <Feather name="plus" size={24} color="#FFFFFF" />
      </Pressable>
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
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -Spacing.sm,
    marginBottom: Spacing["3xl"],
  },
  statCard: {
    width: "47%",
    margin: Spacing.sm,
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.xs,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  statTitle: {
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
    marginBottom: Spacing.sm,
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  progressBar: {
    flex: 1,
    height: 6,
    borderRadius: BorderRadius.full,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: BorderRadius.full,
  },
  statCount: {
    fontSize: Typography.small.fontSize,
    opacity: 0.7,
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
  fab: {
    position: "absolute",
    width: 56,
    height: 56,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
  },
});
