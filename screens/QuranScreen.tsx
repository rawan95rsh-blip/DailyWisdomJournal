import React, { useState } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { useTheme } from "@/hooks/useTheme";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import { FloatingHomeButton } from "@/components/FloatingHomeButton";
import * as Haptics from "expo-haptics";

type QuranPage = {
  page: number;
  firstWords: string;
  memorized: boolean;
};

const quranPages: QuranPage[] = [
  { page: 1, firstWords: "بسم الله", memorized: true },
  { page: 2, firstWords: "الذين يؤمنون", memorized: true },
  { page: 3, firstWords: "تلك الرسل", memorized: true },
  { page: 4, firstWords: "يا أيها", memorized: true },
  { page: 5, firstWords: "والمحصنات من", memorized: true },
  { page: 6, firstWords: "يا أهل", memorized: true },
  { page: 7, firstWords: "لتجدن أشد", memorized: false },
  { page: 8, firstWords: "وإذا سمعوا", memorized: false },
  { page: 9, firstWords: "يا أيها", memorized: false },
  { page: 10, firstWords: "واتل عليهم", memorized: false },
  { page: 11, firstWords: "ولو أنهم", memorized: false },
  { page: 12, firstWords: "وكتبنا عليهم", memorized: false },
  { page: 13, firstWords: "أولئك الذين", memorized: false },
  { page: 14, firstWords: "الحمد لله", memorized: false },
  { page: 15, firstWords: "وهو الذي", memorized: false },
  { page: 16, firstWords: "إن الله", memorized: false },
  { page: 17, firstWords: "وما قدروا", memorized: false },
  { page: 18, firstWords: "وهذا كتاب", memorized: false },
  { page: 19, firstWords: "وتمت كلمت", memorized: false },
  { page: 20, firstWords: "قال الملأ", memorized: false },
];

export default function QuranScreen() {
  const { theme, isDark } = useTheme();
  const [pages, setPages] = useState<QuranPage[]>(quranPages);

  const toggleMemorized = (pageNum: number) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setPages(pages.map(p => 
      p.page === pageNum ? { ...p, memorized: !p.memorized } : p
    ));
  };

  const memorizedCount = pages.filter(p => p.memorized).length;
  const progress = (memorizedCount / pages.length) * 100;

  return (
    <>
      <ScreenScrollView showsVerticalScrollIndicator={false}>
        <ThemedText style={styles.title}>حفظ القرآن</ThemedText>
        
        <View style={[styles.summaryCard, { backgroundColor: theme.backgroundSecondary, borderColor: theme.border }]}>
          <View style={styles.summaryContent}>
            <View style={styles.summaryTextContainer}>
              <ThemedText style={styles.summaryTitle}>التقدم في الحفظ</ThemedText>
              <ThemedText style={[styles.summarySubtitle, { color: theme.textSecondary }]}>
                {memorizedCount} من {pages.length} وجه
              </ThemedText>
            </View>
            <View style={[styles.progressCircle, { borderColor: isDark ? Colors.dark.primary : Colors.light.primaryDark }]}>
              <ThemedText style={[styles.progressPercent, { color: isDark ? Colors.dark.primary : Colors.light.primaryDark }]}>
                {Math.round(progress)}%
              </ThemedText>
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
        </View>

        <ThemedText style={[styles.sectionTitle, { color: theme.textSecondary }]}>
          رؤوس الأوجه المحفوظة
        </ThemedText>

        <View style={styles.pagesGrid}>
          {pages.map((item) => (
            <Pressable
              key={item.page}
              style={[
                styles.pageCard,
                {
                  backgroundColor: item.memorized 
                    ? (isDark ? Colors.dark.primaryDark : Colors.light.primaryLight)
                    : theme.backgroundSecondary,
                  borderColor: item.memorized 
                    ? (isDark ? Colors.dark.primary : Colors.light.primaryDark)
                    : theme.border,
                },
              ]}
              onPress={() => toggleMemorized(item.page)}
            >
              <ThemedText style={[styles.pageNumber, { color: theme.textSecondary }]}>
                ص {item.page}
              </ThemedText>
              <ThemedText style={styles.firstWords} numberOfLines={1}>
                {item.firstWords}
              </ThemedText>
              {item.memorized ? (
                <View style={[styles.checkIcon, { backgroundColor: isDark ? Colors.dark.primary : Colors.light.primaryDark }]}>
                  <Feather name="check" size={12} color="#FFFFFF" />
                </View>
              ) : null}
            </Pressable>
          ))}
        </View>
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
  summaryContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  summaryTextContainer: {
    flex: 1,
  },
  summaryTitle: {
    fontSize: Typography.h4.fontSize,
    fontWeight: Typography.h4.fontWeight,
    marginBottom: Spacing.xs,
  },
  summarySubtitle: {
    fontSize: Typography.body.fontSize,
  },
  progressCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  progressPercent: {
    fontSize: Typography.body.fontSize,
    fontWeight: "700",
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
  sectionTitle: {
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
    marginBottom: Spacing.md,
  },
  pagesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: Spacing.sm,
  },
  pageCard: {
    width: "30%",
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    alignItems: "center",
    position: "relative",
  },
  pageNumber: {
    fontSize: Typography.small.fontSize,
    marginBottom: Spacing.xs,
  },
  firstWords: {
    fontSize: Typography.small.fontSize,
    fontWeight: "600",
    textAlign: "center",
  },
  checkIcon: {
    position: "absolute",
    top: -6,
    left: -6,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
});
