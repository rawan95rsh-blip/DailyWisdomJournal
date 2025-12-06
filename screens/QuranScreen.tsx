import React, { useState, useEffect } from "react";
import { View, StyleSheet, Pressable, TextInput, Modal } from "react-native";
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
  withDelay,
  withSpring,
  interpolate,
  Extrapolation,
} from "react-native-reanimated";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type QuranPage = {
  page: number;
  firstWords: string;
  memorized: boolean;
};

const quranPagesData: QuranPage[] = [
  { page: 1, firstWords: "بِسْمِ اللَّهِ", memorized: true },
  { page: 2, firstWords: "الَّذِينَ", memorized: true },
  { page: 3, firstWords: "تِلْكَ الرُّسُلُ", memorized: true },
  { page: 4, firstWords: "يَا أَيُّهَا", memorized: true },
  { page: 5, firstWords: "وَالْمُحْصَنَاتُ", memorized: true },
  { page: 6, firstWords: "يَا أَهْلَ", memorized: false },
  { page: 7, firstWords: "لَتَجِدَنَّ", memorized: false },
  { page: 8, firstWords: "وَإِذَا سَمِعُوا", memorized: false },
  { page: 9, firstWords: "يَا أَيُّهَا", memorized: false },
  { page: 10, firstWords: "وَاتْلُ عَلَيْهِمْ", memorized: false },
  { page: 11, firstWords: "وَلَوْ أَنَّهُمْ", memorized: false },
  { page: 12, firstWords: "وَكَتَبْنَا", memorized: false },
  { page: 13, firstWords: "أُولَٰئِكَ الَّذِينَ", memorized: false },
  { page: 14, firstWords: "الْحَمْدُ لِلَّهِ", memorized: false },
  { page: 15, firstWords: "وَهُوَ الَّذِي", memorized: false },
  { page: 16, firstWords: "إِنَّ اللَّهَ", memorized: false },
  { page: 17, firstWords: "وَمَا قَدَرُوا", memorized: false },
  { page: 18, firstWords: "وَهَٰذَا كِتَابٌ", memorized: false },
  { page: 19, firstWords: "وَتَمَّتْ كَلِمَتُ", memorized: false },
  { page: 20, firstWords: "قَالَ الْمَلَأُ", memorized: false },
];

type PageCardProps = {
  item: QuranPage;
  index: number;
  theme: any;
  isDark: boolean;
  onPress: () => void;
  onEdit: () => void;
};

function PageCard({ item, index, theme, isDark, onPress, onEdit }: PageCardProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(index * 40, withSpring(1, { damping: 15 }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(progress.value, [0, 1], [0, 1], Extrapolation.CLAMP),
      transform: [
        { scale: interpolate(progress.value, [0, 1], [0.8, 1], Extrapolation.CLAMP) },
      ],
    };
  });

  return (
    <AnimatedPressable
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
        animatedStyle,
      ]}
      onPress={onPress}
    >
      <ThemedText style={[styles.pageNumber, { color: theme.textSecondary }]}>
        {item.page}
      </ThemedText>
      <ThemedText style={styles.firstWords} numberOfLines={1}>
        {item.firstWords}
      </ThemedText>
      <Pressable onPress={onEdit} style={styles.editButton}>
        <Feather name="edit-2" size={14} color={theme.textSecondary} />
      </Pressable>
      {item.memorized ? (
        <View style={[styles.checkIcon, { backgroundColor: isDark ? Colors.dark.primary : Colors.light.primaryDark }]}>
          <Feather name="check" size={10} color="#FFFFFF" />
        </View>
      ) : null}
    </AnimatedPressable>
  );
}

export default function QuranScreen() {
  const { theme, isDark } = useTheme();
  const [pages, setPages] = useState<QuranPage[]>(quranPagesData);
  const [modalVisible, setModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [newPageNumber, setNewPageNumber] = useState("");
  const [newFirstWords, setNewFirstWords] = useState("");
  const [editingPage, setEditingPage] = useState<QuranPage | null>(null);
  const [editText, setEditText] = useState("");

  const toggleMemorized = (pageNum: number) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setPages(pages.map(p =>
      p.page === pageNum ? { ...p, memorized: !p.memorized } : p
    ));
  };

  const openEditModal = (page: QuranPage) => {
    setEditingPage(page);
    setEditText(page.firstWords);
    setEditModalVisible(true);
  };

  const saveEdit = () => {
    if (!editingPage || !editText.trim()) return;
    
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setPages(pages.map(p =>
      p.page === editingPage.page ? { ...p, firstWords: editText.trim() } : p
    ));
    setEditModalVisible(false);
    setEditingPage(null);
    setEditText("");
  };

  const addNewPage = () => {
    if (!newPageNumber || !newFirstWords) return;
    
    const pageNum = parseInt(newPageNumber);
    if (isNaN(pageNum) || pageNum < 1 || pageNum > 604) return;
    if (pages.some(p => p.page === pageNum)) return;

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const newPage: QuranPage = {
      page: pageNum,
      firstWords: newFirstWords,
      memorized: false,
    };
    
    const updatedPages = [...pages, newPage].sort((a, b) => a.page - b.page);
    setPages(updatedPages);
    setNewPageNumber("");
    setNewFirstWords("");
    setModalVisible(false);
  };

  const memorizedCount = pages.filter(p => p.memorized).length;
  const progress = (memorizedCount / pages.length) * 100;

  return (
    <>
      <ScreenScrollView showsVerticalScrollIndicator={false}>
        <ThemedText style={styles.title}>Quran Memorization</ThemedText>

        <View style={[styles.summaryCard, { backgroundColor: theme.backgroundSecondary, borderColor: theme.border }]}>
          <View style={styles.summaryContent}>
            <View style={styles.summaryTextContainer}>
              <ThemedText style={styles.summaryTitle}>Memorization Progress</ThemedText>
              <ThemedText style={[styles.summarySubtitle, { color: theme.textSecondary }]}>
                {memorizedCount} of {pages.length} pages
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

        <View style={styles.sectionHeader}>
          <ThemedText style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            Memorized Pages
          </ThemedText>
          <Pressable
            style={[styles.addButton, { backgroundColor: isDark ? Colors.dark.primary : Colors.light.primaryDark }]}
            onPress={() => setModalVisible(true)}
          >
            <Feather name="plus" size={18} color="#FFFFFF" />
          </Pressable>
        </View>

        <View style={styles.pagesGrid}>
          {pages.map((item, index) => (
            <PageCard
              key={item.page}
              item={item}
              index={index}
              theme={theme}
              isDark={isDark}
              onPress={() => toggleMemorized(item.page)}
              onEdit={() => openEditModal(item)}
            />
          ))}
        </View>

        <ThemedText style={[styles.sourceText, { color: theme.textSecondary }]}>
          Source: Madina Mushaf - King Saud University
        </ThemedText>
      </ScreenScrollView>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: isDark ? Colors.dark.backgroundSecondary : Colors.light.backgroundSecondary }]}>
            <ThemedText style={styles.modalTitle}>Add New Page</ThemedText>
            
            <View style={styles.inputContainer}>
              <ThemedText style={[styles.inputLabel, { color: theme.textSecondary }]}>
                Page Number (1-604)
              </ThemedText>
              <TextInput
                style={[styles.input, { backgroundColor: theme.backgroundSecondary, color: theme.text, borderColor: theme.border }]}
                value={newPageNumber}
                onChangeText={setNewPageNumber}
                keyboardType="number-pad"
                placeholder="e.g. 25"
                placeholderTextColor={theme.textSecondary}
              />
            </View>

            <View style={styles.inputContainer}>
              <ThemedText style={[styles.inputLabel, { color: theme.textSecondary }]}>
                First Words of Page (Arabic)
              </ThemedText>
              <TextInput
                style={[styles.input, styles.arabicInput, { backgroundColor: theme.backgroundSecondary, color: theme.text, borderColor: theme.border }]}
                value={newFirstWords}
                onChangeText={setNewFirstWords}
                placeholder="مثال: بِسْمِ اللَّهِ"
                placeholderTextColor={theme.textSecondary}
                textAlign="right"
              />
            </View>

            <View style={styles.modalButtons}>
              <Pressable
                style={[styles.modalButton, styles.cancelButton, { borderColor: theme.border }]}
                onPress={() => setModalVisible(false)}
              >
                <ThemedText>Cancel</ThemedText>
              </Pressable>
              <Pressable
                style={[styles.modalButton, styles.confirmButton, { backgroundColor: isDark ? Colors.dark.primary : Colors.light.primaryDark }]}
                onPress={addNewPage}
              >
                <ThemedText style={{ color: "#FFFFFF" }}>Add</ThemedText>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="fade"
        transparent={true}
        visible={editModalVisible}
        onRequestClose={() => setEditModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: isDark ? Colors.dark.backgroundSecondary : Colors.light.backgroundSecondary }]}>
            <ThemedText style={styles.modalTitle}>Edit Page {editingPage?.page}</ThemedText>
            
            <View style={styles.inputContainer}>
              <ThemedText style={[styles.inputLabel, { color: theme.textSecondary }]}>
                First Words (Arabic)
              </ThemedText>
              <TextInput
                style={[styles.input, styles.arabicInput, { backgroundColor: theme.backgroundSecondary, color: theme.text, borderColor: theme.border }]}
                value={editText}
                onChangeText={setEditText}
                placeholder="اكتب الآية هنا"
                placeholderTextColor={theme.textSecondary}
                textAlign="right"
              />
            </View>

            <View style={styles.modalButtons}>
              <Pressable
                style={[styles.modalButton, styles.cancelButton, { borderColor: theme.border }]}
                onPress={() => setEditModalVisible(false)}
              >
                <ThemedText>Cancel</ThemedText>
              </Pressable>
              <Pressable
                style={[styles.modalButton, styles.confirmButton, { backgroundColor: isDark ? Colors.dark.primary : Colors.light.primaryDark }]}
                onPress={saveEdit}
              >
                <ThemedText style={{ color: "#FFFFFF" }}>Save</ThemedText>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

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
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  pagesGrid: {
    flexDirection: "column",
    alignItems: "center",
    gap: Spacing.sm,
  },
  pageCard: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 1.5,
    position: "relative",
  },
  pageNumber: {
    fontSize: 12,
    minWidth: 30,
  },
  firstWords: {
    fontSize: 18,
    fontWeight: "600",
    flex: 1,
    textAlign: "center",
  },
  editButton: {
    padding: Spacing.xs,
  },
  checkIcon: {
    position: "absolute",
    top: -5,
    right: -5,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  sourceText: {
    fontSize: 11,
    textAlign: "center",
    marginTop: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.xl,
  },
  modalContent: {
    width: "100%",
    borderRadius: BorderRadius.md,
    padding: Spacing.xl,
  },
  modalTitle: {
    fontSize: Typography.h3.fontSize,
    fontWeight: Typography.h3.fontWeight,
    textAlign: "center",
    marginBottom: Spacing.xl,
  },
  inputContainer: {
    marginBottom: Spacing.lg,
  },
  inputLabel: {
    fontSize: Typography.small.fontSize,
    marginBottom: Spacing.xs,
  },
  input: {
    borderWidth: 1,
    borderRadius: BorderRadius.sm,
    padding: Spacing.md,
    fontSize: Typography.body.fontSize,
  },
  arabicInput: {
    fontSize: 18,
    textAlign: "right",
  },
  modalButtons: {
    flexDirection: "row",
    gap: Spacing.md,
    marginTop: Spacing.md,
  },
  modalButton: {
    flex: 1,
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
  },
  cancelButton: {
    borderWidth: 1,
  },
  confirmButton: {},
});
