import React, { useEffect } from 'react';
import { View, StyleSheet, Platform, Pressable } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { useTheme } from '@/hooks/useTheme';
import { useStreak } from '@/contexts/StreakContext';
import { Colors, Spacing, BorderRadius } from '@/constants/theme';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  withDelay,
  withSpring,
  interpolate,
  Easing,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

interface DayNodeProps {
  index: number;
  completed: boolean;
  isToday: boolean;
  label: string;
}

function DayNode({ index, completed, isToday, label }: DayNodeProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(0);
  const glow = useSharedValue(0);
  const pulse = useSharedValue(1);

  useEffect(() => {
    scale.value = withDelay(
      index * 60,
      withSpring(1, { damping: 12, stiffness: 100 })
    );

    if (completed) {
      glow.value = withDelay(
        index * 60 + 200,
        withTiming(1, { duration: 400 })
      );
    }

    if (isToday) {
      pulse.value = withRepeat(
        withSequence(
          withTiming(1.15, { duration: 800, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: 800, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      );
    }
  }, [completed, isToday]);

  const nodeStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value * pulse.value },
    ],
    opacity: interpolate(scale.value, [0, 1], [0, 1]),
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glow.value * 0.8,
    transform: [{ scale: 1 + glow.value * 0.3 }],
  }));

  const innerGlowStyle = useAnimatedStyle(() => ({
    opacity: glow.value * 0.9,
    transform: [{ scale: 1 + glow.value * 0.15 }],
  }));

  const bgColor = completed 
    ? Colors.light.primaryDark 
    : isToday 
      ? Colors.light.primary 
      : Colors.light.backgroundTertiary;

  const textColor = completed || isToday ? '#FFFFFF' : theme.textSecondary;

  return (
    <View style={styles.dayNodeContainer}>
      <Animated.View style={[styles.dayNodeWrapper, nodeStyle]}>
        {completed ? (
          <>
            <Animated.View 
              style={[
                styles.glowOuter, 
                { backgroundColor: Colors.light.primaryLight },
                glowStyle,
              ]} 
            />
            <Animated.View 
              style={[
                styles.glowInner, 
                { backgroundColor: Colors.light.primary },
                innerGlowStyle,
              ]} 
            />
          </>
        ) : null}
        <View 
          style={[
            styles.dayNode, 
            { backgroundColor: bgColor },
            isToday && !completed && styles.todayBorder,
          ]}
        >
          <ThemedText 
            style={[styles.dayLabel, { color: textColor }]}
          >
            {label}
          </ThemedText>
        </View>
      </Animated.View>
      {index < 6 ? (
        <View style={[
          styles.connector, 
          { backgroundColor: completed ? Colors.light.primary : Colors.light.backgroundTertiary }
        ]} />
      ) : null}
    </View>
  );
}

export function StreakRoad() {
  const { theme, isDark } = useTheme();
  const { streakData, markTodayComplete } = useStreak();
  const roadGlow = useSharedValue(0);
  const headerScale = useSharedValue(0);

  useEffect(() => {
    headerScale.value = withSpring(1, { damping: 12, stiffness: 80 });
    roadGlow.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.5, { duration: 2000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, []);

  const headerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: headerScale.value }],
    opacity: headerScale.value,
  }));

  const roadGlowStyle = useAnimatedStyle(() => ({
    opacity: interpolate(roadGlow.value, [0.5, 1], [0.3, 0.6]),
  }));

  const today = new Date().getDay();

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    markTodayComplete();
  };

  const webGlowStyle = Platform.OS === 'web' ? {
    boxShadow: `0 0 20px ${Colors.light.primaryLight}, 0 0 40px ${Colors.light.primaryLight}`,
  } : {};

  return (
    <Pressable onPress={handlePress}>
      <View style={[
        styles.container, 
        { backgroundColor: isDark ? theme.backgroundSecondary : Colors.light.backgroundSecondary },
        webGlowStyle,
      ]}>
        <Animated.View style={[styles.header, headerStyle]}>
          <View style={styles.headerLeft}>
            <ThemedText style={styles.title}>Daily Hearing Streak</ThemedText>
            <ThemedText style={[styles.subtitle, { color: theme.textSecondary }]}>
              {streakData.currentDayName} - Week {streakData.currentWeekNumber}
            </ThemedText>
          </View>
          <View style={[styles.streakBadge, { backgroundColor: Colors.light.primaryDark }]}>
            <ThemedText style={styles.streakCount}>{streakData.currentStreak}</ThemedText>
            <ThemedText style={styles.streakLabel}>days</ThemedText>
          </View>
        </Animated.View>

        <View style={styles.roadContainer}>
          <Animated.View style={[styles.roadGlow, roadGlowStyle]} />
          <View style={styles.road}>
            {streakData.weekDays.map((day, index) => (
              <DayNode
                key={day.date}
                index={index}
                completed={day.completed}
                isToday={index === today}
                label={DAY_LABELS[index]}
              />
            ))}
          </View>
        </View>

        <ThemedText style={[styles.hint, { color: theme.textSecondary }]}>
          Tap to mark today complete
        </ThemedText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    ...Platform.select({
      ios: {
        shadowColor: Colors.light.primaryLight,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  headerLeft: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: 14,
    fontStyle: 'italic',
  },
  streakBadge: {
    width: 60,
    height: 60,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: Colors.light.primaryDark,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
      },
      android: {
        elevation: 6,
      },
      web: {
        boxShadow: `0 0 15px ${Colors.light.primary}, 0 0 25px ${Colors.light.primaryLight}`,
      },
    }),
  },
  streakCount: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  streakLabel: {
    fontSize: 10,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  roadContainer: {
    position: 'relative',
    marginVertical: Spacing.md,
  },
  roadGlow: {
    position: 'absolute',
    top: -10,
    left: -10,
    right: -10,
    bottom: -10,
    backgroundColor: Colors.light.primaryLight,
    borderRadius: BorderRadius.lg,
    ...Platform.select({
      web: {
        filter: 'blur(15px)',
      },
    }),
  },
  road: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
    zIndex: 1,
  },
  dayNodeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  dayNodeWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 36,
    height: 36,
  },
  glowOuter: {
    position: 'absolute',
    width: 36,
    height: 36,
    borderRadius: BorderRadius.full,
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 12,
      },
      web: {
        boxShadow: `0 0 15px ${Colors.light.primaryLight}`,
      },
    }),
  },
  glowInner: {
    position: 'absolute',
    width: 34,
    height: 34,
    borderRadius: BorderRadius.full,
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.6,
        shadowRadius: 8,
      },
      web: {
        boxShadow: `0 0 8px ${Colors.light.primary}`,
      },
    }),
  },
  dayNode: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  todayBorder: {
    borderWidth: 2,
    borderColor: Colors.light.primary,
  },
  dayLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  connector: {
    flex: 1,
    height: 3,
    marginHorizontal: 2,
    borderRadius: 2,
  },
  hint: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: Spacing.sm,
    fontStyle: 'italic',
  },
});
