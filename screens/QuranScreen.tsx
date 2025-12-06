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
  withSpring,
  interpolate,
  Extrapolation,
} from "react-native-reanimated";

type QuranPage = {
  page: number;
  firstWords: string;
  memorized: boolean;
};

const generateInitialPages = (): QuranPage[] => {
  const defaultWords: { [key: number]: string } = {
    1: "بِسْمِ اللَّهِ",
    2: "الَّذِينَ",
    3: "تِلْكَ الرُّسُلُ",
    4: "يَا أَيُّهَا",
    5: "وَالْمُحْصَنَاتُ",
    6: "يَا أَهْلَ",
    7: "لَتَجِدَنَّ",
    8: "وَإِذَا سَمِعُوا",
    9: "يَا أَيُّهَا",
    10: "وَاتْلُ عَلَيْهِمْ",
  };

  const pages: QuranPage[] = [];
  for (let i = 1; i <= 600; i++) {
    pages.push({
      page: i,
      firstWords: defaultWords[i] || `صفحة ${i}`,
      memorized: i <= 5,
    });
  }
  return pages;
};

type PageGroupProps = {
  groupIndex: number;
  startPage: number;
  endPage: number;
  pages: QuranPage[];
  isExpanded: boolean;
  onToggle: () => void;
  onPagePress: (page: number) => void;
  onPageEdit: (page: QuranPage) => void;
  theme: any;
  isDark: boolean;
};

function PageGroup({ 
  groupIndex, 
  startPage, 
  endPage, 
  pages, 
  isExpanded, 
  onToggle, 
  onPagePress, 
  onPageEdit,
  theme, 
  isDark 
}: PageGroupProps) {
  const groupPages = pages.filter(p => p.page >= startPage && p.page <= endPage);
  const memorizedInGroup = groupPages.filter(p => p.memorized).length;

  return (
    <View style={styles.groupContainer}>
      <Pressable
        style={[
          styles.groupHeader,
          {
            backgroundColor: theme.backgroundSecondary,
            borderColor: theme.border,
          },
        ]}
        onPress={onToggle}
      >
        <View style={styles.groupHeaderLeft}>
          <Feather
            name={isExpanded ? "chevron-down" : "chevron-right"}
            size={20}
            color={theme.text}
          />
          <ThemedText style={styles.groupTitle}>
            Pages {startPage} - {endPage}
          </ThemedText>
        </View>
        <View style={[styles.groupBadge, { backgroundColor: isDark ? Colors.dark.primaryDark : Colors.light.primaryLight }]}>
          <ThemedText style={[styles.groupBadgeText, { color: isDark ? Colors.dark.primary : Colors.light.primaryDark }]}>
            {memorizedInGroup}/10
          </ThemedText>
        </View>
      </Pressable>

      {isExpanded ? (
        <View style={styles.groupContent}>
          {groupPages.map((item) => (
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
              onPress={() => onPagePress(item.page)}
            >
              <ThemedText style={[styles.pageNumber, { color: theme.textSecondary }]}>
                {item.page}
              </ThemedText>
              <ThemedText style={styles.firstWords} numberOfLines={1}>
                {item.firstWords}
              </ThemedText>
              <Pressable onPress={() => onPageEdit(item)} style={styles.editButton}>
                <Feather name="edit-2" size={14} color={theme.textSecondary} />
              </Pressable>
              {item.memorized ? (
                <View style={[styles.checkIcon, { backgroundColor: isDark ? Colors.dark.primary : Colors.light.primaryDark }]}>
                  <Feather name="check" size={10} color="#FFFFFF" />
                </View>
              ) : null}
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  );
}

export default function QuranScreen() {
  const { theme, isDark } = useTheme();
  const [pages, setPages] = useState<QuranPage[]>(generateInitialPages);
  const [expandedGroups, setExpandedGroups] = useState<Set<number>>(new Set([0]));
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingPage, setEditingPage] = useState<QuranPage | null>(null);
  const [editText, setEditText] = useState("");
  const [counter, setCounter] = useState(0);
  const MAX_COUNT = 40;

  const counterProgress = useSharedValue(0);

  useEffect(() => {
    counterProgress.value = withSpring(counter / MAX_COUNT, { damping: 15 });
  }, [counter]);

  const incrementCounter = () => {
    if (counter < MAX_COUNT) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setCounter(counter + 1);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const resetCounter = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setCounter(0);
  };

  const toggleGroup = (groupIndex: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const newExpanded = new Set(expandedGroups);
    if (newExpanded.has(groupIndex)) {
      newExpanded.delete(groupIndex);
    } else {
      newExpanded.add(groupIndex);
    }
    setExpandedGroups(newExpanded);
  };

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

  const memorizedCount = pages.filter(p => p.memorized).length;
  const totalPages = pages.length;
  const progress = (memorizedCount / totalPages) * 100;

  const groups = Array.from({ length: 60 }, (_, i) => ({
    index: i,
    startPage: i * 10 + 1,
    endPage: Math.min((i + 1) * 10, 600),
  }));

  return (
    <>
      <ScreenScrollView showsVerticalScrollIndicator={false}>
        <ThemedText style={styles.title}>Quran Memorization</ThemedText>

        <Pressable
          style={[styles.counterContainer, { backgroundColor: theme.backgroundSecondary, borderColor: theme.border }]}
          onPress={incrementCounter}
          onLongPress={resetCounter}
        >
          <View style={styles.counterContent}>
            <ThemedText style={styles.counterLabel}>Daily Count</ThemedText>
            <ThemedText style={[styles.counterHint, { color: theme.textSecondary }]}>
              Tap to count, hold to reset
            </ThemedText>
          </View>
          <View style={[styles.counterCircle, { borderColor: isDark ? Colors.dark.primary : Colors.light.primaryDark }]}>
            <View 
              style={[
                styles.counterFill, 
                { 
                  backgroundColor: isDark ? Colors.dark.primary : Colors.light.primaryDark,
                  height: `${(counter / MAX_COUNT) * 100}%`,
                }
              ]} 
            />
            <ThemedText style={styles.counterText}>{counter}</ThemedText>
            <ThemedText style={[styles.counterMax, { color: theme.textSecondary }]}>/{MAX_COUNT}</ThemedText>
          </View>
        </Pressable>

        <View style={[styles.summaryCard, { backgroundColor: theme.backgroundSecondary, borderColor: theme.border }]}>
          <View style={styles.summaryContent}>
            <View style={styles.summaryTextContainer}>
              <ThemedText style={styles.summaryTitle}>Memorization Progress</ThemedText>
              <ThemedText style={[styles.summarySubtitle, { color: theme.textSecondary }]}>
                {memorizedCount} of {totalPages} pages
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
          Memorized Pages
        </ThemedText>

        {groups.map((group) => (
          <PageGroup
            key={group.index}
            groupIndex={group.index}
            startPage={group.startPage}
            endPage={group.endPage}
            pages={pages}
            isExpanded={expandedGroups.has(group.index)}
            onToggle={() => toggleGroup(group.index)}
            onPagePress={toggleMemorized}
            onPageEdit={openEditModal}
            theme={theme}
            isDark={isDark}
          />
        ))}

        <ThemedText style={[styles.sourceText, { color: theme.textSecondary }]}>
          Source: Madina Mushaf - King Saud University
        </ThemedText>
      </ScreenScrollView>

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
  counterContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    marginBottom: Spacing.lg,
  },
  counterContent: {
    flex: 1,
  },
  counterLabel: {
    fontSize: Typography.h4.fontSize,
    fontWeight: Typography.h4.fontWeight,
    marginBottom: Spacing.xs,
  },
  counterHint: {
    fontSize: Typography.small.fontSize,
  },
  counterCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    position: "relative",
  },
  counterFill: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    opacity: 0.3,
  },
  counterText: {
    fontSize: 24,
    fontWeight: "700",
  },
  counterMax: {
    fontSize: 12,
    marginTop: -4,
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
  groupContainer: {
    marginBottom: Spacing.sm,
  },
  groupHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
  },
  groupHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  groupTitle: {
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
  },
  groupBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  groupBadgeText: {
    fontSize: Typography.small.fontSize,
    fontWeight: "600",
  },
  groupContent: {
    paddingTop: Spacing.sm,
    gap: Spacing.xs,
  },
  pageCard: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    position: "relative",
  },
  pageNumber: {
    fontSize: 12,
    minWidth: 30,
  },
  firstWords: {
    fontSize: 16,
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
    width: 16,
    height: 16,
    borderRadius: 8,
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
