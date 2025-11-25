import React, { useState } from "react";
import { View, StyleSheet, Pressable, TextInput } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ScreenKeyboardAwareScrollView } from "@/components/ScreenKeyboardAwareScrollView";
import { useTheme } from "@/hooks/useTheme";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import { FloatingHomeButton } from "@/components/FloatingHomeButton";
import * as Haptics from "expo-haptics";

type BudgetCategory = {
  id: string;
  name: string;
  icon: string;
  budget: number;
  spent: number;
};

export default function BudgetScreen() {
  const { theme, isDark } = useTheme();
  const [categories, setCategories] = useState<BudgetCategory[]>([
    { id: "1", name: "الطعام", icon: "shopping-bag", budget: 1500, spent: 850 },
    { id: "2", name: "المواصلات", icon: "truck", budget: 500, spent: 320 },
    { id: "3", name: "الكتب", icon: "book-open", budget: 300, spent: 150 },
    { id: "4", name: "الصدقات", icon: "heart", budget: 400, spent: 400 },
    { id: "5", name: "متفرقات", icon: "more-horizontal", budget: 600, spent: 280 },
  ]);

  const totalBudget = categories.reduce((sum, c) => sum + c.budget, 0);
  const totalSpent = categories.reduce((sum, c) => sum + c.spent, 0);
  const totalProgress = (totalSpent / totalBudget) * 100;

  return (
    <>
      <ScreenKeyboardAwareScrollView showsVerticalScrollIndicator={false}>
        <ThemedText style={styles.title}>الميزانية الشهرية</ThemedText>
        
        <View style={[styles.summaryCard, { backgroundColor: theme.backgroundSecondary, borderColor: theme.border }]}>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <ThemedText style={[styles.summaryLabel, { color: theme.textSecondary }]}>الميزانية</ThemedText>
              <ThemedText style={styles.summaryValue}>{totalBudget} ر.س</ThemedText>
            </View>
            <View style={styles.summaryItem}>
              <ThemedText style={[styles.summaryLabel, { color: theme.textSecondary }]}>المصروف</ThemedText>
              <ThemedText style={[styles.summaryValue, { color: isDark ? Colors.dark.primary : Colors.light.primaryDark }]}>
                {totalSpent} ر.س
              </ThemedText>
            </View>
            <View style={styles.summaryItem}>
              <ThemedText style={[styles.summaryLabel, { color: theme.textSecondary }]}>المتبقي</ThemedText>
              <ThemedText style={[styles.summaryValue, { color: theme.success }]}>
                {totalBudget - totalSpent} ر.س
              </ThemedText>
            </View>
          </View>
          <View style={[styles.progressContainer, { backgroundColor: theme.backgroundTertiary }]}>
            <View 
              style={[
                styles.progressBar, 
                { 
                  width: `${Math.min(totalProgress, 100)}%`,
                  backgroundColor: totalProgress > 90 
                    ? "#D35555" 
                    : (isDark ? Colors.dark.primary : Colors.light.primaryDark),
                }
              ]} 
            />
          </View>
        </View>

        {categories.map((item) => {
          const progress = (item.spent / item.budget) * 100;
          const isOverBudget = progress > 100;
          return (
            <View
              key={item.id}
              style={[styles.card, { backgroundColor: theme.backgroundSecondary, borderColor: theme.border }]}
            >
              <View style={styles.cardHeader}>
                <View style={[styles.iconContainer, { backgroundColor: theme.backgroundDefault }]}>
                  <Feather 
                    name={item.icon as any} 
                    size={20} 
                    color={isDark ? Colors.dark.primary : Colors.light.primaryDark} 
                  />
                </View>
                <ThemedText style={styles.cardTitle}>{item.name}</ThemedText>
                <ThemedText style={[styles.cardAmount, { color: theme.textSecondary }]}>
                  {item.spent}/{item.budget}
                </ThemedText>
              </View>
              <View style={[styles.progressContainer, { backgroundColor: theme.backgroundTertiary }]}>
                <View 
                  style={[
                    styles.progressBar, 
                    { 
                      width: `${Math.min(progress, 100)}%`,
                      backgroundColor: isOverBudget 
                        ? "#D35555" 
                        : (isDark ? Colors.dark.primary : Colors.light.primaryDark),
                    }
                  ]} 
                />
              </View>
            </View>
          );
        })}
      </ScreenKeyboardAwareScrollView>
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
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.lg,
  },
  summaryItem: {
    alignItems: "center",
  },
  summaryLabel: {
    fontSize: Typography.small.fontSize,
    marginBottom: Spacing.xs,
  },
  summaryValue: {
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
  card: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: Spacing.md,
  },
  cardTitle: {
    flex: 1,
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
  },
  cardAmount: {
    fontSize: Typography.small.fontSize,
  },
});
