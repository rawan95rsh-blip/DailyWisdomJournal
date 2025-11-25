import React, { useState } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { useTheme } from "@/hooks/useTheme";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import { FloatingHomeButton } from "@/components/FloatingHomeButton";
import * as Haptics from "expo-haptics";

type ExerciseItem = {
  id: string;
  name: string;
  duration: string;
  completed: boolean;
  icon: string;
};

export default function ExerciseScreen() {
  const { theme, isDark } = useTheme();
  const [exercises, setExercises] = useState<ExerciseItem[]>([
    { id: "1", name: "المشي الصباحي", duration: "30 دقيقة", completed: false, icon: "sunrise" },
    { id: "2", name: "تمارين الإطالة", duration: "15 دقيقة", completed: true, icon: "activity" },
    { id: "3", name: "تمارين القوة", duration: "20 دقيقة", completed: false, icon: "zap" },
    { id: "4", name: "المشي المسائي", duration: "20 دقيقة", completed: false, icon: "moon" },
  ]);

  const toggleComplete = (id: string) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setExercises(exercises.map(e => 
      e.id === id ? { ...e, completed: !e.completed } : e
    ));
  };

  const completedCount = exercises.filter(e => e.completed).length;
  const progress = (completedCount / exercises.length) * 100;

  return (
    <>
      <ScreenScrollView showsVerticalScrollIndicator={false}>
        <ThemedText style={styles.title}>التمارين اليومية</ThemedText>
        
        <View style={[styles.summaryCard, { backgroundColor: theme.backgroundSecondary, borderColor: theme.border }]}>
          <ThemedText style={styles.summaryText}>
            {completedCount} من {exercises.length} تمارين مكتملة
          </ThemedText>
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
        </View>

        {exercises.map((item) => (
          <Pressable
            key={item.id}
            style={[
              styles.card, 
              { 
                backgroundColor: item.completed ? theme.backgroundTertiary : theme.backgroundSecondary,
                borderColor: item.completed ? theme.primary : theme.border,
              }
            ]}
            onPress={() => toggleComplete(item.id)}
          >
            <View style={[styles.iconContainer, { backgroundColor: theme.backgroundDefault }]}>
              <Feather 
                name={item.icon as any} 
                size={24} 
                color={isDark ? Colors.dark.primary : Colors.light.primaryDark} 
              />
            </View>
            <View style={styles.cardContent}>
              <ThemedText style={[styles.cardTitle, item.completed && styles.completed]}>
                {item.name}
              </ThemedText>
              <ThemedText style={[styles.cardDuration, { color: theme.textSecondary }]}>
                {item.duration}
              </ThemedText>
            </View>
            <View style={[
              styles.checkbox, 
              { 
                backgroundColor: item.completed ? (isDark ? Colors.dark.primary : Colors.light.primaryDark) : "transparent",
                borderColor: isDark ? Colors.dark.primary : Colors.light.primaryDark,
              }
            ]}>
              {item.completed ? <Feather name="check" size={16} color="#FFFFFF" /> : null}
            </View>
          </Pressable>
        ))}
      </ScreenScrollView>
      <FloatingHomeButton />
    </>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: Typography.h2.fontSize,
    fontWeight: Typography.h2.fontWeight,
    marginBottom: Spacing.xl,
    textAlign: "center",
  },
  summaryCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    marginBottom: Spacing.xl,
  },
  summaryText: {
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
    marginBottom: Spacing.md,
    textAlign: "center",
  },
  progressContainer: {
    height: 10,
    borderRadius: BorderRadius.full,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    borderRadius: BorderRadius.full,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: Spacing.md,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
    marginBottom: Spacing.xs,
  },
  cardDuration: {
    fontSize: Typography.small.fontSize,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: BorderRadius.full,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  completed: {
    textDecorationLine: "line-through",
    opacity: 0.6,
  },
});
