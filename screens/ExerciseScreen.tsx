import React, { useState, useEffect } from "react";
import { View, StyleSheet, Pressable, Modal, ScrollView } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { useTheme } from "@/hooks/useTheme";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import { FloatingHomeButton } from "@/components/FloatingHomeButton";
import * as Haptics from "expo-haptics";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  interpolate,
  Extrapolation,
} from "react-native-reanimated";

type ExerciseItem = {
  id: string;
  name: string;
  duration: string;
  completed: boolean;
  icon: string;
};

type ExerciseOption = {
  name: string;
  icon: string;
  duration: string;
  category: string;
};

const exerciseOptions: ExerciseOption[] = [
  { name: "المشي الصباحي", icon: "sunrise", duration: "30 دقيقة", category: "كارديو" },
  { name: "المشي المسائي", icon: "moon", duration: "30 دقيقة", category: "كارديو" },
  { name: "الجري", icon: "wind", duration: "20 دقيقة", category: "كارديو" },
  { name: "ركوب الدراجة", icon: "navigation", duration: "30 دقيقة", category: "كارديو" },
  { name: "السباحة", icon: "droplet", duration: "45 دقيقة", category: "كارديو" },
  { name: "نط الحبل", icon: "repeat", duration: "15 دقيقة", category: "كارديو" },
  { name: "تمارين الإطالة", icon: "activity", duration: "15 دقيقة", category: "مرونة" },
  { name: "اليوغا", icon: "feather", duration: "30 دقيقة", category: "مرونة" },
  { name: "التأمل والتنفس", icon: "heart", duration: "10 دقيقة", category: "مرونة" },
  { name: "تمارين القوة", icon: "zap", duration: "30 دقيقة", category: "قوة" },
  { name: "تمارين البطن", icon: "target", duration: "15 دقيقة", category: "قوة" },
  { name: "تمارين الذراعين", icon: "shield", duration: "20 دقيقة", category: "قوة" },
  { name: "تمارين الأرجل", icon: "trending-up", duration: "25 دقيقة", category: "قوة" },
  { name: "الضغط", icon: "chevrons-down", duration: "10 دقيقة", category: "قوة" },
  { name: "السكوات", icon: "arrow-down", duration: "10 دقيقة", category: "قوة" },
  { name: "البلانك", icon: "minus", duration: "5 دقيقة", category: "قوة" },
  { name: "صعود الدرج", icon: "trending-up", duration: "15 دقيقة", category: "كارديو" },
  { name: "كرة القدم", icon: "circle", duration: "60 دقيقة", category: "رياضة" },
  { name: "كرة السلة", icon: "circle", duration: "45 دقيقة", category: "رياضة" },
  { name: "التنس", icon: "disc", duration: "45 دقيقة", category: "رياضة" },
];

const categories = ["الكل", "كارديو", "قوة", "مرونة", "رياضة"];

export default function ExerciseScreen() {
  const { theme, isDark } = useTheme();
  const [exercises, setExercises] = useState<ExerciseItem[]>([
    { id: "1", name: "المشي الصباحي", duration: "30 دقيقة", completed: false, icon: "sunrise" },
    { id: "2", name: "تمارين الإطالة", duration: "15 دقيقة", completed: true, icon: "activity" },
    { id: "3", name: "تمارين القوة", duration: "20 دقيقة", completed: false, icon: "zap" },
    { id: "4", name: "المشي المسائي", duration: "20 دقيقة", completed: false, icon: "moon" },
  ]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("الكل");

  const titleProgress = useSharedValue(0);

  useEffect(() => {
    titleProgress.value = withSpring(1, { damping: 15 });
  }, []);

  const toggleComplete = (id: string) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setExercises(exercises.map(e => 
      e.id === id ? { ...e, completed: !e.completed } : e
    ));
  };

  const addExercise = (option: ExerciseOption) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const newExercise: ExerciseItem = {
      id: Date.now().toString(),
      name: option.name,
      duration: option.duration,
      completed: false,
      icon: option.icon,
    };
    setExercises([...exercises, newExercise]);
    setModalVisible(false);
  };

  const filteredOptions = selectedCategory === "الكل" 
    ? exerciseOptions 
    : exerciseOptions.filter(o => o.category === selectedCategory);

  const completedCount = exercises.filter(e => e.completed).length;
  const progress = exercises.length > 0 ? (completedCount / exercises.length) * 100 : 0;

  return (
    <>
      <ScreenScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <View style={styles.header}>
          <ThemedText style={styles.title}>التمارين اليومية</ThemedText>
          <Pressable
            style={[styles.addButton, { backgroundColor: isDark ? Colors.dark.primary : Colors.light.primaryDark }]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setModalVisible(true);
            }}
          >
            <Feather name="plus" size={24} color="#FFFFFF" />
          </Pressable>
        </View>
        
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

        {exercises.map((item, index) => (
          <ExerciseCard 
            key={item.id}
            item={item}
            index={index}
            theme={theme}
            isDark={isDark}
            onToggle={() => toggleComplete(item.id)}
          />
        ))}
      </ScreenScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: isDark ? Colors.dark.backgroundSecondary : Colors.light.backgroundSecondary }]}>
            <View style={styles.modalHeader}>
              <ThemedText style={styles.modalTitle}>إضافة تمرين</ThemedText>
              <Pressable onPress={() => setModalVisible(false)} style={styles.closeButton}>
                <Feather name="x" size={24} color={theme.text} />
              </Pressable>
            </View>

            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoriesContainer}
            >
              {categories.map((cat) => (
                <Pressable
                  key={cat}
                  style={[
                    styles.categoryChip,
                    { 
                      backgroundColor: selectedCategory === cat 
                        ? (isDark ? Colors.dark.primary : Colors.light.primaryDark)
                        : theme.backgroundTertiary,
                    }
                  ]}
                  onPress={() => setSelectedCategory(cat)}
                >
                  <ThemedText style={[
                    styles.categoryText,
                    { color: selectedCategory === cat ? "#FFFFFF" : theme.text }
                  ]}>
                    {cat}
                  </ThemedText>
                </Pressable>
              ))}
            </ScrollView>

            <ScrollView 
              style={styles.optionsList}
              showsVerticalScrollIndicator={false}
            >
              {filteredOptions.map((option, index) => (
                <Pressable
                  key={index}
                  style={[styles.optionCard, { backgroundColor: theme.backgroundTertiary, borderColor: theme.border }]}
                  onPress={() => addExercise(option)}
                >
                  <View style={[styles.optionIcon, { backgroundColor: isDark ? Colors.dark.primaryDark : Colors.light.primaryLight }]}>
                    <Feather name={option.icon as any} size={22} color={isDark ? Colors.dark.primary : Colors.light.primaryDark} />
                  </View>
                  <View style={styles.optionInfo}>
                    <ThemedText style={styles.optionName}>{option.name}</ThemedText>
                    <ThemedText style={[styles.optionDuration, { color: theme.textSecondary }]}>
                      {option.duration}
                    </ThemedText>
                  </View>
                  <View style={[styles.categoryBadge, { backgroundColor: theme.backgroundSecondary }]}>
                    <ThemedText style={[styles.categoryBadgeText, { color: theme.textSecondary }]}>
                      {option.category}
                    </ThemedText>
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      <FloatingHomeButton />
    </>
  );
}

type ExerciseCardProps = {
  item: ExerciseItem;
  index: number;
  theme: any;
  isDark: boolean;
  onToggle: () => void;
};

function ExerciseCard({ item, index, theme, isDark, onToggle }: ExerciseCardProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(index * 80, withSpring(1, { damping: 15 }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [0, 1], Extrapolation.CLAMP),
    transform: [
      { translateX: interpolate(progress.value, [0, 1], [-30, 0], Extrapolation.CLAMP) },
    ],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        style={[
          styles.card, 
          { 
            backgroundColor: item.completed ? theme.backgroundTertiary : theme.backgroundSecondary,
            borderColor: item.completed ? theme.primary : theme.border,
          }
        ]}
        onPress={onToggle}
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
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: Spacing.xl,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.xl,
    gap: Spacing.md,
  },
  title: {
    fontSize: Typography.h2.fontSize,
    fontWeight: Typography.h2.fontWeight,
    textAlign: "center",
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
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
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    borderTopLeftRadius: BorderRadius.lg,
    borderTopRightRadius: BorderRadius.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing["3xl"],
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  modalTitle: {
    fontSize: Typography.h3.fontSize,
    fontWeight: Typography.h3.fontWeight,
  },
  closeButton: {
    padding: Spacing.xs,
  },
  categoriesContainer: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  categoryChip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    marginLeft: Spacing.sm,
  },
  categoryText: {
    fontSize: Typography.small.fontSize,
    fontWeight: "600",
  },
  optionsList: {
    paddingHorizontal: Spacing.xl,
  },
  optionCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    marginBottom: Spacing.sm,
  },
  optionIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: Spacing.md,
  },
  optionInfo: {
    flex: 1,
  },
  optionName: {
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
    marginBottom: 2,
  },
  optionDuration: {
    fontSize: Typography.small.fontSize,
  },
  categoryBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  categoryBadgeText: {
    fontSize: 11,
  },
});
