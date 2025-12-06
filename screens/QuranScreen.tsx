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
  withRepeat,
  withSequence,
  withTiming,
  withDelay,
  interpolate,
  interpolateColor,
  Easing,
} from "react-native-reanimated";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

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

type CounterCircleProps = {
  count: number;
  maxCount: number;
  onPress: () => void;
  onLongPress: () => void;
  theme: any;
  isDark: boolean;
};

function CounterCircle({ count, maxCount, onPress, onLongPress, theme, isDark }: CounterCircleProps) {
  const pulseAnim = useSharedValue(1);
  const glowAnim = useSharedValue(0);
  const scaleAnim = useSharedValue(1);
  const rotateAnim = useSharedValue(0);
  const ringRotate = useSharedValue(0);
  const sparkleAnim = useSharedValue(0);

  useEffect(() => {
    glowAnim.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 2000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );

    ringRotate.value = withRepeat(
      withTiming(360, { duration: 20000, easing: Easing.linear }),
      -1,
      false
    );

    pulseAnim.value = withRepeat(
      withSequence(
        withTiming(1.03, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
  }, []);

  const handlePress = () => {
    scaleAnim.value = withSequence(
      withSpring(0.9, { damping: 10, stiffness: 500 }),
      withSpring(1.2, { damping: 8, stiffness: 300 }),
      withSpring(1, { damping: 12 })
    );

    rotateAnim.value = withSequence(
      withSpring(8, { damping: 6 }),
      withSpring(-8, { damping: 6 }),
      withSpring(4, { damping: 8 }),
      withSpring(0, { damping: 10 })
    );

    sparkleAnim.value = 0;
    sparkleAnim.value = withSequence(
      withTiming(1, { duration: 300 }),
      withDelay(200, withTiming(0, { duration: 300 }))
    );

    onPress();
  };

  const progress = count / maxCount;
  const isComplete = count >= maxCount;

  const outerRingStyle = useAnimatedStyle(() => ({
    transform: [
      { rotate: `${ringRotate.value}deg` },
      { scale: pulseAnim.value },
    ],
  }));

  const innerCircleStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scaleAnim.value },
      { rotate: `${rotateAnim.value}deg` },
    ],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: interpolate(glowAnim.value, [0, 1], [0.4, 1]),
    transform: [{ scale: interpolate(glowAnim.value, [0, 1], [1, 1.15]) }],
  }));

  const sparkleStyle = useAnimatedStyle(() => ({
    opacity: sparkleAnim.value,
    transform: [{ scale: interpolate(sparkleAnim.value, [0, 1], [0.5, 1.5]) }],
  }));

  const progressColorStyle = useAnimatedStyle(() => {
    const colorProgress = progress;
    const bgColor = interpolateColor(
      colorProgress,
      [0, 0.5, 1],
      isDark 
        ? ['#3D252B', '#4A2040', '#5D3060'] 
        : ['#F5E6E8', '#F0D0E0', '#E8C0D8']
    );
    return { backgroundColor: bgColor };
  });

  return (
    <Pressable
      style={styles.counterWrapper}
      onPress={handlePress}
      onLongPress={onLongPress}
    >
      <Animated.View style={[styles.counterCard, progressColorStyle]}>
        <View style={styles.counterLeft}>
          <ThemedText style={styles.counterLabel}>Repetition</ThemedText>
          <ThemedText style={[styles.counterHint, { color: theme.textSecondary }]}>
            Tap to count, hold to reset
          </ThemedText>
          {isComplete ? (
            <View style={styles.completeTag}>
              <Feather name="award" size={16} color="#FFD700" />
              <ThemedText style={styles.completeText}>Completed!</ThemedText>
            </View>
          ) : null}
        </View>

        <View style={styles.circleContainer}>
          <Animated.View style={[styles.glowRing, glowStyle]}>
            <View style={[styles.glowInner, { backgroundColor: isDark ? '#E2B3C2' : '#AC5B67' }]} />
          </Animated.View>

          <Animated.View style={[styles.outerRing, outerRingStyle]}>
            <View style={[styles.ringSegment, styles.ringSegment1, { opacity: progress > 0 ? 1 : 0.2 }]} />
            <View style={[styles.ringSegment, styles.ringSegment2, { opacity: progress > 0.25 ? 1 : 0.2 }]} />
            <View style={[styles.ringSegment, styles.ringSegment3, { opacity: progress > 0.5 ? 1 : 0.2 }]} />
            <View style={[styles.ringSegment, styles.ringSegment4, { opacity: progress > 0.75 ? 1 : 0.2 }]} />
          </Animated.View>

          <Animated.View
            style={[
              styles.innerCircle,
              {
                backgroundColor: isDark ? '#2D1A1F' : '#FFF',
                borderColor: isComplete ? '#FFD700' : (isDark ? Colors.dark.primary : Colors.light.primaryDark),
              },
              innerCircleStyle,
            ]}
          >
            <View
              style={[
                styles.fillProgress,
                {
                  height: `${progress * 100}%`,
                  backgroundColor: isComplete 
                    ? 'rgba(255, 215, 0, 0.3)' 
                    : (isDark ? 'rgba(226, 179, 194, 0.3)' : 'rgba(172, 91, 103, 0.2)'),
                },
              ]}
            />
            <ThemedText style={[styles.countText, isComplete && { color: '#FFD700' }]}>
              {count}
            </ThemedText>
            <ThemedText style={[styles.maxText, { color: theme.textSecondary }]}>
              of {maxCount}
            </ThemedText>
          </Animated.View>

          <Animated.View style={[styles.sparkleContainer, sparkleStyle]}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <View
                key={angle}
                style={[
                  styles.sparkle,
                  {
                    transform: [
                      { rotate: `${angle}deg` },
                      { translateY: -55 },
                    ],
                    backgroundColor: isComplete ? '#FFD700' : (isDark ? '#E2B3C2' : '#AC5B67'),
                  },
                ]}
              />
            ))}
          </Animated.View>
        </View>
      </Animated.View>
    </Pressable>
  );
}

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
  isDark,
}: PageGroupProps) {
  const groupPages = pages.filter(p => p.page >= startPage && p.page <= endPage);
  const memorizedInGroup = groupPages.filter(p => p.memorized).length;
  const isGroupComplete = memorizedInGroup === 10;

  return (
    <View style={styles.groupContainer}>
      <Pressable
        style={[
          styles.groupHeader,
          {
            backgroundColor: isGroupComplete
              ? (isDark ? Colors.dark.primaryLight : "#F8EDE8")
              : (isDark ? theme.backgroundSecondary : "#FFFFFF"),
            borderColor: isGroupComplete
              ? (isDark ? Colors.dark.primary : Colors.light.primary)
              : (isDark ? theme.border : "#E8D4CA"),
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
          {isGroupComplete ? (
            <Feather name="check-circle" size={16} color={isDark ? Colors.dark.primary : Colors.light.primaryDark} />
          ) : null}
        </View>
        <View style={[styles.groupBadge, { backgroundColor: isDark ? Colors.dark.primaryDark : "#F8EDE8" }]}>
          <ThemedText style={[styles.groupBadgeText, { color: isDark ? Colors.dark.primary : Colors.light.primary }]}>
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
                    ? (isDark ? Colors.dark.primaryLight : "#F8EDE8")
                    : (isDark ? theme.backgroundSecondary : "#FFFFFF"),
                  borderColor: item.memorized
                    ? (isDark ? Colors.dark.primary : Colors.light.primary)
                    : (isDark ? theme.border : "#E8D4CA"),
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
                <View style={[styles.checkIcon, { backgroundColor: isDark ? Colors.dark.primary : Colors.light.primary }]}>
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

        <CounterCircle
          count={counter}
          maxCount={MAX_COUNT}
          onPress={incrementCounter}
          onLongPress={resetCounter}
          theme={theme}
          isDark={isDark}
        />

        <View style={[styles.summaryCard, { backgroundColor: isDark ? theme.backgroundSecondary : "#FFFFFF", borderColor: isDark ? theme.border : "#E8D4CA" }]}>
          <View style={styles.summaryContent}>
            <View style={styles.summaryTextContainer}>
              <ThemedText style={styles.summaryTitle}>Memorization Progress</ThemedText>
              <ThemedText style={[styles.summarySubtitle, { color: theme.textSecondary }]}>
                {memorizedCount} of {totalPages} pages
              </ThemedText>
            </View>
            <View style={[styles.progressCircle, { borderColor: isDark ? Colors.dark.primary : Colors.light.primary }]}>
              <ThemedText style={[styles.progressPercent, { color: isDark ? Colors.dark.primary : Colors.light.primary }]}>
                {Math.round(progress)}%
              </ThemedText>
            </View>
          </View>
          <View style={[styles.progressContainer, { backgroundColor: isDark ? theme.backgroundTertiary : "#F5E6DE" }]}>
            <View
              style={[
                styles.progressBar,
                {
                  width: `${progress}%`,
                  backgroundColor: isDark ? Colors.dark.primary : Colors.light.primary,
                },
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
  counterWrapper: {
    marginBottom: Spacing.lg,
  },
  counterCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  counterLeft: {
    flex: 1,
  },
  counterLabel: {
    fontSize: Typography.h3.fontSize,
    fontWeight: Typography.h3.fontWeight,
    marginBottom: Spacing.xs,
  },
  counterHint: {
    fontSize: Typography.small.fontSize,
  },
  completeTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    marginTop: Spacing.md,
  },
  completeText: {
    fontSize: Typography.body.fontSize,
    fontWeight: "700",
    color: "#FFD700",
  },
  circleContainer: {
    width: 110,
    height: 110,
    alignItems: "center",
    justifyContent: "center",
  },
  glowRing: {
    position: "absolute",
    width: 110,
    height: 110,
    borderRadius: 55,
    alignItems: "center",
    justifyContent: "center",
  },
  glowInner: {
    width: 100,
    height: 100,
    borderRadius: 50,
    opacity: 0.3,
  },
  outerRing: {
    position: "absolute",
    width: 100,
    height: 100,
    alignItems: "center",
    justifyContent: "center",
  },
  ringSegment: {
    position: "absolute",
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#E2B3C2",
  },
  ringSegment1: {
    top: 0,
    left: "50%",
    marginLeft: -4,
  },
  ringSegment2: {
    right: 0,
    top: "50%",
    marginTop: -4,
  },
  ringSegment3: {
    bottom: 0,
    left: "50%",
    marginLeft: -4,
  },
  ringSegment4: {
    left: 0,
    top: "50%",
    marginTop: -4,
  },
  innerCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 4,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  fillProgress: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  countText: {
    fontSize: 32,
    fontWeight: "800",
  },
  maxText: {
    fontSize: 12,
    marginTop: -2,
  },
  sparkleContainer: {
    position: "absolute",
    width: 110,
    height: 110,
    alignItems: "center",
    justifyContent: "center",
  },
  sparkle: {
    position: "absolute",
    width: 6,
    height: 6,
    borderRadius: 3,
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
