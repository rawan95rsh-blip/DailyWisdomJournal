import React, { useState } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { useTheme } from "@/hooks/useTheme";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import { FloatingHomeButton } from "@/components/FloatingHomeButton";
import * as Haptics from "expo-haptics";

type ReadingItem = {
  id: string;
  title: string;
  pages: number;
  completed: number;
};

export default function ReadingScreen() {
  const { theme, isDark } = useTheme();
  const [readings, setReadings] = useState<ReadingItem[]>([
    { id: "1", title: "رياض الصالحين", pages: 30, completed: 12 },
    { id: "2", title: "زاد المعاد", pages: 50, completed: 25 },
    { id: "3", title: "فقه السنة", pages: 40, completed: 8 },
  ]);

  const toggleComplete = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setReadings(readings.map(r => 
      r.id === id ? { ...r, completed: Math.min(r.completed + 1, r.pages) } : r
    ));
  };

  return (
    <>
      <ScreenScrollView showsVerticalScrollIndicator={false}>
        <ThemedText style={styles.title}>القراءة اليومية</ThemedText>
        <ThemedText style={[styles.subtitle, { color: theme.textSecondary }]}>
          تابع تقدمك في القراءة
        </ThemedText>

        {readings.map((item) => {
          const progress = (item.completed / item.pages) * 100;
          return (
            <Pressable
              key={item.id}
              style={[styles.card, { backgroundColor: theme.backgroundSecondary, borderColor: theme.border }]}
              onPress={() => toggleComplete(item.id)}
            >
              <View style={styles.cardHeader}>
                <ThemedText style={styles.cardTitle}>{item.title}</ThemedText>
                <ThemedText style={[styles.cardProgress, { color: theme.textSecondary }]}>
                  {item.completed}/{item.pages} صفحة
                </ThemedText>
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
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  cardTitle: {
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
  },
  cardProgress: {
    fontSize: Typography.small.fontSize,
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
});
