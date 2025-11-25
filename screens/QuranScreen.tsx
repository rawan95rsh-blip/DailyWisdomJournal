import React, { useState } from "react";
import { StyleSheet, View, TextInput, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { ScreenKeyboardAwareScrollView } from "@/components/ScreenKeyboardAwareScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { FloatingHomeButton } from "@/components/FloatingHomeButton";
import { useTheme } from "@/hooks/useTheme";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";

interface MemorizedSection {
  id: string;
  surah: string;
  pages: string;
  date: string;
  revision: number;
}

export default function QuranScreen() {
  const { theme, isDark } = useTheme();

  const [memorized, setMemorized] = useState<MemorizedSection[]>([
    { id: "1", surah: "سورة البقرة", pages: "٢٨٠-٢٨٥", date: "٢٣ نوفمبر", revision: 2 },
    { id: "2", surah: "سورة البقرة", pages: "٢٧٥-٢٧٩", date: "٢٠ نوفمبر", revision: 3 },
    { id: "3", surah: "سورة البقرة", pages: "٢٧٠-٢٧٤", date: "١٧ نوفمبر", revision: 4 },
  ]);

  const [surah, setSurah] = useState("");
  const [pages, setPages] = useState("");

  const totalPages = 604;
  const memorizedPages = 15;
  const progress = (memorizedPages / totalPages) * 100;

  const handleAdd = () => {
    if (surah && pages) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      const newSection: MemorizedSection = {
        id: Date.now().toString(),
        surah,
        pages,
        date: "اليوم",
        revision: 0,
      };
      setMemorized([newSection, ...memorized]);
      setSurah("");
      setPages("");
    }
  };

  const deleteSection = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setMemorized(memorized.filter((item) => item.id !== id));
  };

  return (
    <>
      <ScreenKeyboardAwareScrollView contentContainerStyle={styles.scrollContent}>
        <View
          style={[
            styles.progressCard,
            {
              backgroundColor: isDark
                ? Colors.dark.primary + "20"
                : Colors.light.primary + "20",
              borderColor: isDark ? Colors.dark.primary : Colors.light.primary,
            },
          ]}
        >
        <View style={styles.progressHeader}>
          <ThemedText style={styles.progressTitle}>التقدم الكلي</ThemedText>
          <ThemedText style={styles.progressPercentage}>
            {progress.toFixed(1)}%
          </ThemedText>
        </View>
        <View
          style={[
            styles.progressBarContainer,
            { backgroundColor: theme.border },
          ]}
        >
          <View
            style={[
              styles.progressBarFill,
              {
                width: `${progress}%`,
                backgroundColor: isDark
                  ? Colors.dark.primary
                  : Colors.light.primary,
              },
            ]}
          />
        </View>
        <ThemedText style={styles.progressStats}>
          {memorizedPages} من {totalPages} صفحة
        </ThemedText>
      </View>

      <ThemedText style={styles.sectionTitle}>إضافة حفظ جديد</ThemedText>

      <View style={styles.form}>
        <View style={styles.fieldContainer}>
          <ThemedText style={styles.label}>اسم السورة</ThemedText>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme.backgroundDefault,
                color: theme.text,
                borderColor: theme.border,
              },
            ]}
            value={surah}
            onChangeText={setSurah}
            placeholder="مثال: سورة البقرة"
            placeholderTextColor={theme.textSecondary}
          />
        </View>

        <View style={styles.fieldContainer}>
          <ThemedText style={styles.label}>الصفحات</ThemedText>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme.backgroundDefault,
                color: theme.text,
                borderColor: theme.border,
              },
            ]}
            value={pages}
            onChangeText={setPages}
            placeholder="مثال: ٢٨٥-٢٩٠"
            placeholderTextColor={theme.textSecondary}
          />
        </View>

        <Button onPress={handleAdd}>إضافة</Button>
      </View>

      <ThemedText style={[styles.sectionTitle, styles.sectionTitleSpaced]}>
        المحفوظات ({memorized.length})
      </ThemedText>

      {memorized.map((item) => (
        <View
          key={item.id}
          style={[
            styles.memorizedItem,
            {
              backgroundColor: theme.backgroundDefault,
              borderColor: theme.border,
            },
          ]}
        >
          <View style={styles.memorizedContent}>
            <ThemedText style={styles.memorizedSurah}>
              {item.surah}
            </ThemedText>
            <ThemedText style={styles.memorizedPages}>
              صفحات: {item.pages}
            </ThemedText>
            <View style={styles.memorizedMeta}>
              <ThemedText style={styles.memorizedDate}>{item.date}</ThemedText>
              <View style={styles.revisionBadge}>
                <Feather
                  name="rotate-cw"
                  size={12}
                  color={theme.textSecondary}
                />
                <ThemedText style={styles.revisionText}>
                  {item.revision} مراجعة
                </ThemedText>
              </View>
            </View>
          </View>
          <Pressable
            style={({ pressed }) => [
              styles.deleteButton,
              { opacity: pressed ? 0.5 : 1 },
            ]}
            onPress={() => deleteSection(item.id)}
          >
            <Feather name="trash-2" size={18} color={theme.textSecondary} />
          </Pressable>
        </View>
      ))}
      </ScreenKeyboardAwareScrollView>
      <FloatingHomeButton />
    </>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 80,
  },
  progressCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    marginBottom: Spacing["3xl"],
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  progressTitle: {
    fontSize: Typography.h4.fontSize,
    fontWeight: Typography.h4.fontWeight,
  },
  progressPercentage: {
    fontSize: Typography.h3.fontSize,
    fontWeight: Typography.h3.fontWeight,
  },
  progressBarContainer: {
    height: 10,
    borderRadius: BorderRadius.full,
    overflow: "hidden",
    marginBottom: Spacing.md,
  },
  progressBarFill: {
    height: "100%",
    borderRadius: BorderRadius.full,
  },
  progressStats: {
    fontSize: Typography.small.fontSize,
    opacity: 0.7,
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: Typography.h4.fontSize,
    fontWeight: Typography.h4.fontWeight,
    marginBottom: Spacing.lg,
  },
  sectionTitleSpaced: {
    marginTop: Spacing["3xl"],
  },
  form: {
    marginBottom: Spacing["3xl"],
  },
  fieldContainer: {
    marginBottom: Spacing.lg,
  },
  label: {
    fontSize: Typography.small.fontSize,
    fontWeight: "600",
    marginBottom: Spacing.sm,
    opacity: 0.8,
  },
  input: {
    height: Spacing.inputHeight,
    borderWidth: 1,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.lg,
    fontSize: Typography.body.fontSize,
    textAlign: "right",
  },
  memorizedItem: {
    flexDirection: "row",
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  memorizedContent: {
    flex: 1,
  },
  memorizedSurah: {
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
    marginBottom: Spacing.xs,
  },
  memorizedPages: {
    fontSize: Typography.small.fontSize,
    opacity: 0.7,
    marginBottom: Spacing.sm,
  },
  memorizedMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  memorizedDate: {
    fontSize: Typography.small.fontSize,
    opacity: 0.6,
  },
  revisionBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  revisionText: {
    fontSize: Typography.small.fontSize,
    opacity: 0.6,
  },
  deleteButton: {
    padding: Spacing.sm,
    justifyContent: "center",
  },
});
