import React, { useState, useEffect } from "react";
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
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  interpolate,
  Extrapolation,
} from "react-native-reanimated";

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

  const [showAddModal, setShowAddModal] = useState(false);
  const [mealType, setMealType] = useState("");
  const [mealDescription, setMealDescription] = useState("");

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
      <ScreenScrollView contentContainerStyle={styles.container}>
        <ThemedText style={styles.title}>التغذية اليومية</ThemedText>
        <ThemedText style={[styles.subtitle, { color: theme.textSecondary }]}>
          تتبع وجباتك اليومية
        </ThemedText>

        <View style={styles.mealsHeader}>
          <ThemedText style={styles.sectionTitle}>
            الوجبات ({meals.length})
          </ThemedText>
          <Pressable
            style={[
              styles.addButton,
              {
                backgroundColor: isDark
                  ? Colors.dark.primary
                  : Colors.light.primaryDark,
              },
            ]}
            onPress={() => setShowAddModal(true)}
          >
            <Feather name="plus" size={20} color="#FFFFFF" />
          </Pressable>
        </View>

        {meals.map((meal, index) => (
          <MealCard
            key={meal.id}
            meal={meal}
            index={index}
            theme={theme}
            onDelete={() => deleteMeal(meal.id)}
          />
        ))}

        {meals.length === 0 ? (
          <View style={[styles.emptyState, { backgroundColor: theme.backgroundSecondary }]}>
            <Feather name="coffee" size={40} color={theme.textSecondary} />
            <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
              لا توجد وجبات مسجلة
            </ThemedText>
          </View>
        ) : null}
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

type MealCardProps = {
  meal: Meal;
  index: number;
  theme: any;
  onDelete: () => void;
};

function MealCard({ meal, index, theme, onDelete }: MealCardProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(index * 80, withSpring(1, { damping: 15 }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [0, 1], Extrapolation.CLAMP),
    transform: [
      { translateY: interpolate(progress.value, [0, 1], [20, 0], Extrapolation.CLAMP) },
    ],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <View
        style={[
          styles.mealCard,
          {
            backgroundColor: theme.backgroundSecondary,
            borderColor: theme.border,
          },
        ]}
      >
        <View style={styles.mealContent}>
          <View style={styles.mealCardHeader}>
            <ThemedText style={styles.mealType}>{meal.type}</ThemedText>
            <ThemedText style={[styles.mealTime, { color: theme.textSecondary }]}>{meal.time}</ThemedText>
          </View>
          <ThemedText style={[styles.mealDescription, { color: theme.textSecondary }]}>
            {meal.description}
          </ThemedText>
        </View>
        <Pressable
          style={styles.deleteButton}
          onPress={onDelete}
        >
          <Feather name="trash-2" size={18} color={theme.textSecondary} />
        </Pressable>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "flex-start",
    paddingTop: Spacing["4xl"],
    paddingBottom: Spacing.xl,
  },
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
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  mealCard: {
    flexDirection: "row",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  mealContent: {
    flex: 1,
  },
  mealCardHeader: {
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
  },
  mealDescription: {
    fontSize: Typography.small.fontSize,
  },
  deleteButton: {
    padding: Spacing.sm,
    justifyContent: "center",
  },
  emptyState: {
    padding: Spacing["2xl"],
    borderRadius: BorderRadius.md,
    alignItems: "center",
    gap: Spacing.md,
  },
  emptyText: {
    fontSize: Typography.body.fontSize,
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
