import React, { useState } from "react";
import { StyleSheet, Pressable, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { FloatingHomeButton } from "@/components/FloatingHomeButton";
import { useTheme } from "@/hooks/useTheme";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";

interface WorshipItem {
  id: string;
  title: string;
  time?: string;
  completed: boolean;
}

export default function WorshipScreen() {
  const { theme, isDark } = useTheme();

  const [prayers, setPrayers] = useState<WorshipItem[]>([
    { id: "fajr", title: "صلاة الفجر", time: "٥:٣٠", completed: true },
    { id: "dhuhr", title: "صلاة الظهر", time: "١٢:١٥", completed: true },
    { id: "asr", title: "صلاة العصر", time: "٣:٤٥", completed: true },
    { id: "maghrib", title: "صلاة المغرب", time: "٦:٢٠", completed: false },
    { id: "isha", title: "صلاة العشاء", time: "٧:٥٠", completed: false },
  ]);

  const [worship, setWorship] = useState<WorshipItem[]>([
    { id: "quran", title: "قراءة القرآن (١٥ دقيقة)", completed: true },
    { id: "dhikr", title: "أذكار الصباح", completed: true },
    { id: "dhikr-evening", title: "أذكار المساء", completed: false },
    { id: "charity", title: "صدقة اليوم", completed: false },
    { id: "dua", title: "الدعاء والاستغفار", completed: false },
  ]);

  const togglePrayer = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setPrayers((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const toggleWorship = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setWorship((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const completedPrayers = prayers.filter((p) => p.completed).length;
  const completedWorship = worship.filter((w) => w.completed).length;

  return (
    <>
      <ScreenScrollView contentContainerStyle={styles.scrollContent}>
        <View
          style={[
            styles.summaryCard,
            {
              backgroundColor: isDark
                ? Colors.dark.primary + "20"
                : Colors.light.primary + "20",
              borderColor: isDark ? Colors.dark.primary : Colors.light.primary,
            },
          ]}
        >
          <ThemedText style={styles.summaryTitle}>
            إنجاز اليوم
          </ThemedText>
          <ThemedText style={styles.summaryStats}>
            {completedPrayers + completedWorship} من {prayers.length + worship.length}
          </ThemedText>
        </View>

      <ThemedText style={styles.sectionTitle}>الصلوات</ThemedText>

      {prayers.map((prayer) => (
        <Pressable
          key={prayer.id}
          style={({ pressed }) => [
            styles.item,
            {
              backgroundColor: theme.backgroundDefault,
              borderColor: theme.border,
              opacity: pressed ? 0.7 : 1,
            },
          ]}
          onPress={() => togglePrayer(prayer.id)}
        >
          <View
            style={[
              styles.checkbox,
              {
                borderColor: prayer.completed
                  ? isDark
                    ? Colors.dark.success
                    : Colors.light.success
                  : theme.border,
                backgroundColor: prayer.completed
                  ? isDark
                    ? Colors.dark.success
                    : Colors.light.success
                  : "transparent",
              },
            ]}
          >
            {prayer.completed ? (
              <Feather name="check" size={16} color="#FFFFFF" />
            ) : null}
          </View>
          <View style={styles.itemContent}>
            <ThemedText
              style={[
                styles.itemTitle,
                prayer.completed && styles.completedText,
              ]}
            >
              {prayer.title}
            </ThemedText>
            {prayer.time ? (
              <ThemedText style={styles.itemTime}>{prayer.time}</ThemedText>
            ) : null}
          </View>
        </Pressable>
      ))}

      <ThemedText style={[styles.sectionTitle, styles.sectionTitleSpaced]}>
        العبادات الأخرى
      </ThemedText>

      {worship.map((item) => (
        <Pressable
          key={item.id}
          style={({ pressed }) => [
            styles.item,
            {
              backgroundColor: theme.backgroundDefault,
              borderColor: theme.border,
              opacity: pressed ? 0.7 : 1,
            },
          ]}
          onPress={() => toggleWorship(item.id)}
        >
          <View
            style={[
              styles.checkbox,
              {
                borderColor: item.completed
                  ? isDark
                    ? Colors.dark.success
                    : Colors.light.success
                  : theme.border,
                backgroundColor: item.completed
                  ? isDark
                    ? Colors.dark.success
                    : Colors.light.success
                  : "transparent",
              },
            ]}
          >
            {item.completed ? (
              <Feather name="check" size={16} color="#FFFFFF" />
            ) : null}
          </View>
          <View style={styles.itemContent}>
            <ThemedText
              style={[
                styles.itemTitle,
                item.completed && styles.completedText,
              ]}
            >
              {item.title}
            </ThemedText>
          </View>
        </Pressable>
      ))}
      </ScreenScrollView>
      <FloatingHomeButton />
    </>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 80,
  },
  summaryCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    alignItems: "center",
    marginBottom: Spacing["3xl"],
  },
  summaryTitle: {
    fontSize: Typography.body.fontSize,
    opacity: 0.8,
    marginBottom: Spacing.xs,
  },
  summaryStats: {
    fontSize: Typography.h2.fontSize,
    fontWeight: Typography.h2.fontWeight,
  },
  sectionTitle: {
    fontSize: Typography.h4.fontSize,
    fontWeight: Typography.h4.fontWeight,
    marginBottom: Spacing.lg,
  },
  sectionTitleSpaced: {
    marginTop: Spacing["3xl"],
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: BorderRadius.xs,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: Spacing.md,
  },
  itemContent: {
    flex: 1,
  },
  itemTitle: {
    fontSize: Typography.body.fontSize,
    fontWeight: "500",
  },
  completedText: {
    opacity: 0.5,
  },
  itemTime: {
    fontSize: Typography.small.fontSize,
    opacity: 0.6,
    marginTop: Spacing.xs,
  },
});
