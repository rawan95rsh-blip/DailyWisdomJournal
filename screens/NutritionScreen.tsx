import React, { useState } from "react";
import { StyleSheet, View, Pressable, TextInput, Modal } from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Button } from "@/components/Button";
import { FloatingHomeButton } from "@/components/FloatingHomeButton";
import { useTheme } from "@/hooks/useTheme";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";

interface Meal {
  id: string;
  type: string;
  description: string;
  time: string;
}

export default function NutritionScreen() {
  const { theme, isDark } = useTheme();

  const [meals, setMeals] = useState<Meal[]>([
    { id: "1", type: "الإفطار", description: "شوفان مع الحليب والفواكه", time: "٧:٣٠" },
    { id: "2", type: "الغداء", description: "دجاج مشوي مع الأرز والخضار", time: "١:٠٠" },
  ]);

  const [waterGlasses, setWaterGlasses] = useState(5);
  const [showAddModal, setShowAddModal] = useState(false);
  const [mealType, setMealType] = useState("");
  const [mealDescription, setMealDescription] = useState("");

  const addWater = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setWaterGlasses((prev) => prev + 1);
  };

  const removeWater = () => {
    if (waterGlasses > 0) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setWaterGlasses((prev) => prev - 1);
    }
  };

  const handleAddMeal = () => {
    if (mealType && mealDescription) {
      const now = new Date();
      const time = `${now.getHours()}:${now.getMinutes().toString().padStart(2, "0")}`;
      const newMeal: Meal = {
        id: Date.now().toString(),
        type: mealType,
        description: mealDescription,
        time,
      };
      setMeals([...meals, newMeal]);
      setMealType("");
      setMealDescription("");
      setShowAddModal(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const deleteMeal = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setMeals(meals.filter((meal) => meal.id !== id));
  };

  return (
    <>
      <ScreenScrollView contentContainerStyle={styles.scrollContent}>
        <View
          style={[
            styles.waterCard,
            {
              backgroundColor: isDark
                ? Colors.dark.primary + "20"
                : Colors.light.primary + "20",
              borderColor: isDark ? Colors.dark.primary : Colors.light.primary,
            },
          ]}
        >
          <View style={styles.waterHeader}>
            <Feather
              name="droplet"
              size={24}
              color={isDark ? Colors.dark.primary : Colors.light.primary}
            />
            <ThemedText style={styles.waterTitle}>شرب الماء</ThemedText>
          </View>
          <View style={styles.waterContent}>
            <Pressable
              style={({ pressed }) => [
                styles.waterButton,
                {
                  backgroundColor: theme.backgroundDefault,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
              onPress={removeWater}
            >
              <Feather name="minus" size={20} color={theme.text} />
            </Pressable>
            <View style={styles.waterDisplay}>
              <ThemedText style={styles.waterCount}>
                {waterGlasses}
              </ThemedText>
              <ThemedText style={styles.waterLabel}>أكواب</ThemedText>
            </View>
            <Pressable
              style={({ pressed }) => [
                styles.waterButton,
                {
                  backgroundColor: theme.backgroundDefault,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
              onPress={addWater}
            >
              <Feather name="plus" size={20} color={theme.text} />
            </Pressable>
          </View>
          <ThemedText style={styles.waterGoal}>
            الهدف: ٨ أكواب يومياً
          </ThemedText>
        </View>

        <View style={styles.mealsHeader}>
          <ThemedText style={styles.sectionTitle}>
            الوجبات ({meals.length})
          </ThemedText>
          <Pressable
            style={({ pressed }) => [
              styles.addButton,
              {
                backgroundColor: isDark
                  ? Colors.dark.primary
                  : Colors.light.primary,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
            onPress={() => setShowAddModal(true)}
          >
            <Feather name="plus" size={20} color="#FFFFFF" />
          </Pressable>
        </View>

        {meals.map((meal) => (
          <View
            key={meal.id}
            style={[
              styles.mealCard,
              {
                backgroundColor: theme.backgroundDefault,
                borderColor: theme.border,
              },
            ]}
          >
            <View style={styles.mealContent}>
              <View style={styles.mealHeader}>
                <ThemedText style={styles.mealType}>{meal.type}</ThemedText>
                <ThemedText style={styles.mealTime}>{meal.time}</ThemedText>
              </View>
              <ThemedText style={styles.mealDescription}>
                {meal.description}
              </ThemedText>
            </View>
            <Pressable
              style={({ pressed }) => [
                styles.deleteButton,
                { opacity: pressed ? 0.5 : 1 },
              ]}
              onPress={() => deleteMeal(meal.id)}
            >
              <Feather name="trash-2" size={18} color={theme.textSecondary} />
            </Pressable>
          </View>
        ))}
      </ScreenScrollView>
      
      <FloatingHomeButton />

      <Modal
        visible={showAddModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowAddModal(false)}
      >
        <ThemedView style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContent,
              { backgroundColor: theme.backgroundRoot },
            ]}
          >
            <View style={styles.modalHeader}>
              <ThemedText style={styles.modalTitle}>إضافة وجبة</ThemedText>
              <Pressable onPress={() => setShowAddModal(false)}>
                <Feather name="x" size={24} color={theme.text} />
              </Pressable>
            </View>

            <View style={styles.modalBody}>
              <View style={styles.fieldContainer}>
                <ThemedText style={styles.label}>نوع الوجبة</ThemedText>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.backgroundDefault,
                      color: theme.text,
                      borderColor: theme.border,
                    },
                  ]}
                  value={mealType}
                  onChangeText={setMealType}
                  placeholder="مثال: الإفطار"
                  placeholderTextColor={theme.textSecondary}
                />
              </View>

              <View style={styles.fieldContainer}>
                <ThemedText style={styles.label}>الوصف</ThemedText>
                <TextInput
                  style={[
                    styles.input,
                    styles.textArea,
                    {
                      backgroundColor: theme.backgroundDefault,
                      color: theme.text,
                      borderColor: theme.border,
                    },
                  ]}
                  value={mealDescription}
                  onChangeText={setMealDescription}
                  placeholder="ماذا أكلت؟"
                  placeholderTextColor={theme.textSecondary}
                  multiline
                  numberOfLines={3}
                  textAlignVertical="top"
                />
              </View>

              <Button onPress={handleAddMeal}>إضافة الوجبة</Button>
            </View>
          </View>
        </ThemedView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 80,
  },
  waterCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    marginBottom: Spacing["3xl"],
  },
  waterHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  waterTitle: {
    fontSize: Typography.h4.fontSize,
    fontWeight: Typography.h4.fontWeight,
  },
  waterContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xl,
    marginBottom: Spacing.md,
  },
  waterButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  waterDisplay: {
    alignItems: "center",
  },
  waterCount: {
    fontSize: Typography.h1.fontSize,
    fontWeight: Typography.h1.fontWeight,
  },
  waterLabel: {
    fontSize: Typography.small.fontSize,
    opacity: 0.7,
  },
  waterGoal: {
    fontSize: Typography.small.fontSize,
    textAlign: "center",
    opacity: 0.7,
  },
  mealsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: Typography.h4.fontSize,
    fontWeight: Typography.h4.fontWeight,
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  mealCard: {
    flexDirection: "row",
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  mealContent: {
    flex: 1,
  },
  mealHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  mealType: {
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
  },
  mealTime: {
    fontSize: Typography.small.fontSize,
    opacity: 0.6,
  },
  mealDescription: {
    fontSize: Typography.small.fontSize,
    opacity: 0.8,
  },
  deleteButton: {
    padding: Spacing.sm,
    justifyContent: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    borderTopLeftRadius: BorderRadius.lg,
    borderTopRightRadius: BorderRadius.lg,
    paddingBottom: Spacing["4xl"],
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: Spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0, 0, 0, 0.1)",
  },
  modalTitle: {
    fontSize: Typography.h3.fontSize,
    fontWeight: Typography.h3.fontWeight,
  },
  modalBody: {
    padding: Spacing.xl,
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
  textArea: {
    height: 100,
    paddingTop: Spacing.md,
  },
});
