import React, { useState } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { useTheme } from "@/hooks/useTheme";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import { FloatingHomeButton } from "@/components/FloatingHomeButton";
import * as Haptics from "expo-haptics";

type LessonItem = {
  id: string;
  title: string;
  teacher: string;
  lessons: number;
  completed: number;
};

export default function LessonsScreen() {
  const { theme, isDark } = useTheme();
  const [courses, setCourses] = useState<LessonItem[]>([
    { id: "1", title: "شرح العقيدة الواسطية", teacher: "الشيخ ابن عثيمين", lessons: 24, completed: 10 },
    { id: "2", title: "شرح الأربعين النووية", teacher: "الشيخ ابن عثيمين", lessons: 42, completed: 28 },
    { id: "3", title: "شرح رياض الصالحين", teacher: "الشيخ ابن عثيمين", lessons: 100, completed: 45 },
    { id: "4", title: "شرح كتاب التوحيد", teacher: "الشيخ صالح الفوزان", lessons: 50, completed: 12 },
  ]);

  const addProgress = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setCourses(courses.map(c => 
      c.id === id ? { ...c, completed: Math.min(c.completed + 1, c.lessons) } : c
    ));
  };

  return (
    <>
      <ScreenScrollView showsVerticalScrollIndicator={false}>
        <ThemedText style={styles.title}>الدروس الشرعية</ThemedText>
        <ThemedText style={[styles.subtitle, { color: theme.textSecondary }]}>
          متابعة الدروس العلمية
        </ThemedText>

        {courses.map((item) => {
          const progress = (item.completed / item.lessons) * 100;
          return (
            <Pressable
              key={item.id}
              style={[styles.card, { backgroundColor: theme.backgroundSecondary, borderColor: theme.border }]}
              onPress={() => addProgress(item.id)}
            >
              <View style={styles.cardHeader}>
                <View style={styles.titleContainer}>
                  <ThemedText style={styles.cardTitle}>{item.title}</ThemedText>
                  <ThemedText style={[styles.teacher, { color: theme.textSecondary }]}>
                    {item.teacher}
                  </ThemedText>
                </View>
                <View style={[styles.badge, { backgroundColor: isDark ? Colors.dark.primary : Colors.light.primaryDark }]}>
                  <ThemedText style={styles.badgeText}>{item.completed}/{item.lessons}</ThemedText>
                </View>
              </View>
              <View style={[styles.progressContainer, { backgroundColor: theme.backgroundTertiary }]}>
                <View 
                  style={[
                    styles.progressBar, 
                    { 
                      width: `${progress}%`,
                      backgroundColor: isDark ? Colors.dark.primary : Colors.light.primaryDark,
                    }
                  ]} 
                />
              </View>
              <ThemedText style={[styles.progressText, { color: theme.textSecondary }]}>
                {Math.round(progress)}% مكتمل
              </ThemedText>
            </Pressable>
          );
        })}
      </ScreenScrollView>
      <FloatingHomeButton />
    </>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: Typography.h2.fontSize,
    fontWeight: Typography.h2.fontWeight,
    marginBottom: Spacing.sm,
    textAlign: "center",
  },
  subtitle: {
    fontSize: Typography.body.fontSize,
    marginBottom: Spacing["2xl"],
    textAlign: "center",
  },
  card: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.md,
  },
  titleContainer: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  cardTitle: {
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
    marginBottom: Spacing.xs,
  },
  teacher: {
    fontSize: Typography.small.fontSize,
  },
  badge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  badgeText: {
    fontSize: Typography.small.fontSize,
    color: "#FFFFFF",
    fontWeight: "600",
  },
  progressContainer: {
    height: 8,
    borderRadius: BorderRadius.full,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    borderRadius: BorderRadius.full,
  },
  progressText: {
    fontSize: Typography.small.fontSize,
    marginTop: Spacing.sm,
    textAlign: "left",
  },
});
