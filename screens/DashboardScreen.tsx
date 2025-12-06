import React, { useEffect } from "react";
import { View, StyleSheet, Pressable, Platform } from "react-native";
import { Feather } from "@expo/vector-icons";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { MainStackParamList } from "@/navigation/MainStackNavigator";
import { ThemedView } from "@/components/ThemedView";
import { ThemedText } from "@/components/ThemedText";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { useTheme } from "@/hooks/useTheme";
import { useAuth } from "@/contexts/AuthContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import * as Haptics from "expo-haptics";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withSpring,
  withRepeat,
  withTiming,
  withSequence,
  interpolate,
  Extrapolation,
  Easing,
} from "react-native-reanimated";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type DashboardScreenProps = {
  navigation: NativeStackNavigationProp<MainStackParamList, "Dashboard">;
};

const menuItems = [
  { id: "quran", title: "Quran", icon: "book", color: "#FFFFFF", bgColor: "#4E0714" },
  { id: "lessons", title: "Lessons", icon: "headphones", color: "#4E0714", bgColor: "#E2B3C2" },
  { id: "reading", title: "Reading", icon: "bookmark", color: "#FFFFFF", bgColor: "#781727" },
  { id: "exercise", title: "Exercise", icon: "heart", color: "#781727", bgColor: "#EFD4C4" },
  { id: "nutrition", title: "Nutrition", icon: "sun", color: "#FFFFFF", bgColor: "#AC5B67" },
  { id: "budget", title: "Budget", icon: "credit-card", color: "#4E0714", bgColor: "#E2B3C2" },
  { id: "profile", title: "Profile", icon: "smile", color: "#FFFFFF", bgColor: "#781727" },
];

type MenuIconProps = {
  item: typeof menuItems[0];
  index: number;
  isDark: boolean;
  onPress: () => void;
};

function MenuIcon({ item, index, isDark, onPress }: MenuIconProps) {
  const progress = useSharedValue(0);
  const scale = useSharedValue(1);
  const rotate = useSharedValue(0);
  const glowPulse = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(
      index * 80,
      withSpring(1, { damping: 12, stiffness: 80 })
    );
  }, []);

  const handlePressIn = () => {
    scale.value = withSpring(0.85, { damping: 12, stiffness: 400 });
    rotate.value = withSpring(-5, { damping: 10 });
    glowPulse.value = withSpring(1, { damping: 10 });
  };

  const handlePressOut = () => {
    scale.value = withSequence(
      withSpring(1.15, { damping: 8, stiffness: 300 }),
      withSpring(1, { damping: 10 })
    );
    rotate.value = withSequence(
      withSpring(5, { damping: 8 }),
      withSpring(0, { damping: 10 })
    );
    glowPulse.value = withTiming(0, { duration: 300 });
  };

  const containerStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [0, 1], Extrapolation.CLAMP),
    transform: [
      { translateY: interpolate(progress.value, [0, 1], [60, 0], Extrapolation.CLAMP) },
      { scale: scale.value * interpolate(progress.value, [0, 1], [0.5, 1], Extrapolation.CLAMP) },
      { rotate: `${rotate.value}deg` },
    ],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: interpolate(glowPulse.value, [0, 1], [0, 0.7]),
    transform: [{ scale: interpolate(glowPulse.value, [0, 1], [1, 1.3]) }],
  }));

  const innerGlowStyle = useAnimatedStyle(() => ({
    opacity: interpolate(glowPulse.value, [0, 1], [0, 0.9]),
    transform: [{ scale: interpolate(glowPulse.value, [0, 1], [1, 1.15]) }],
  }));

  return (
    <View style={styles.iconContainer}>
      <AnimatedPressable
        style={[styles.menuItem, containerStyle]}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        <Animated.View style={[styles.glowOuter, { backgroundColor: item.bgColor }, glowStyle]} />
        <Animated.View style={[styles.glowInner, { backgroundColor: item.bgColor }, innerGlowStyle]} />
        <View style={[styles.iconCircle, { backgroundColor: item.bgColor }]}>
          <Feather name={item.icon as any} size={28} color={item.color} />
        </View>
      </AnimatedPressable>
      <ThemedText style={styles.iconLabel}>{item.title}</ThemedText>
    </View>
  );
}

export default function DashboardScreen({ navigation }: DashboardScreenProps) {
  const { isDark } = useTheme();
  const { user } = useAuth();

  const handleNavigate = (screen: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.navigate(screen as keyof MainStackParamList);
  };

  return (
    <ThemedView style={styles.rootContainer}>
      <ScreenScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <View style={styles.headerContainer}>
          <ThemedText style={styles.appTitle}>{user?.fullName || "Welcome"}</ThemedText>
          <ThemedText style={[styles.appSubtitle, { opacity: 0.6 }]}>Daily Organizer</ThemedText>
        </View>

        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <MenuIcon
              key={item.id}
              item={item}
              index={index}
              isDark={isDark}
              onPress={() => handleNavigate(item.id.charAt(0).toUpperCase() + item.id.slice(1))}
            />
          ))}
        </View>
      </ScreenScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: Spacing["2xl"],
    paddingHorizontal: Spacing.lg,
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: Spacing["3xl"],
    marginTop: Spacing.xl,
  },
  appTitle: {
    fontSize: 38,
    fontWeight: "400",
    letterSpacing: 2,
    fontStyle: "italic",
  },
  appSubtitle: {
    fontSize: 14,
    marginTop: Spacing.sm,
    letterSpacing: 1,
    fontStyle: "italic",
    fontWeight: "400",
  },
  menuContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: Spacing.lg,
    paddingHorizontal: Spacing.md,
  },
  iconContainer: {
    alignItems: "center",
    width: 90,
  },
  menuItem: {
    width: 78,
    height: 78,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.xs,
  },
  glowOuter: {
    position: "absolute",
    width: 76,
    height: 76,
    borderRadius: 22,
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 20,
      },
      android: {
        elevation: 10,
      },
      web: {
        boxShadow: "0 0 30px currentColor",
      },
    }),
  },
  glowInner: {
    position: "absolute",
    width: 72,
    height: 72,
    borderRadius: 21,
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.6,
        shadowRadius: 12,
      },
      android: {
        elevation: 6,
      },
      web: {
        boxShadow: "0 0 15px currentColor",
      },
    }),
  },
  iconCircle: {
    width: 70,
    height: 70,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.2)",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
      },
      android: {
        elevation: 8,
      },
      web: {
        boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
      },
    }),
  },
  iconLabel: {
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
    opacity: 0.8,
  },
});
