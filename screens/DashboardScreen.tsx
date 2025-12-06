import React, { useEffect } from "react";
import { View, StyleSheet, Pressable, Platform } from "react-native";
import { Feather } from "@expo/vector-icons";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { MainStackParamList } from "@/navigation/MainStackNavigator";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { TopBar } from "@/components/TopBar";
import { useTheme } from "@/hooks/useTheme";
import { useAuth } from "@/contexts/AuthContext";
import { Spacing } from "@/constants/theme";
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
} from "react-native-reanimated";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type DashboardScreenProps = {
  navigation: NativeStackNavigationProp<MainStackParamList, "Dashboard">;
};

type MenuCardProps = {
  item: {
    id: string;
    title: string;
    icon: string;
    screen: keyof MainStackParamList;
  };
  index: number;
  isDark: boolean;
  onPress: () => void;
};

function MenuCard({ item, index, isDark, onPress }: MenuCardProps) {
  const progress = useSharedValue(0);
  const scale = useSharedValue(1);
  const glowOpacity = useSharedValue(0.4);

  useEffect(() => {
    progress.value = withDelay(index * 100, withSpring(1, { damping: 12, stiffness: 100 }));
    glowOpacity.value = withDelay(
      index * 100 + 300,
      withRepeat(
        withSequence(
          withTiming(0.7, { duration: 1500 }),
          withTiming(0.4, { duration: 1500 })
        ),
        -1,
        true
      )
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(progress.value, [0, 1], [0, 1], Extrapolation.CLAMP),
      transform: [
        { translateX: interpolate(progress.value, [0, 1], [50, 0], Extrapolation.CLAMP) },
        { scale: scale.value },
      ],
    };
  });

  const glowStyle = useAnimatedStyle(() => {
    return {
      opacity: glowOpacity.value,
    };
  });

  const handlePressIn = () => {
    scale.value = withSpring(0.95, { damping: 15 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15 });
  };

  return (
    <AnimatedPressable
      style={[styles.menuItem, animatedStyle]}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <View style={styles.cardContent}>
        <View style={styles.iconWrapper}>
          <Animated.View
            style={[
              styles.glowOuter,
              glowStyle,
              { backgroundColor: isDark ? "#E2B3C2" : "#E2B3C2" },
            ]}
          />
          <Animated.View
            style={[
              styles.glowMiddle,
              glowStyle,
              { backgroundColor: isDark ? "#E2B3C2" : "#E2B3C2" },
            ]}
          />
          <View
            style={[
              styles.menuIconContainer,
              {
                backgroundColor: isDark ? "#E2B3C2" : "#E2B3C2",
                borderColor: isDark ? "#781727" : "#AC5B67",
              },
            ]}
          >
            <Feather name={item.icon as any} size={28} color="#4E0714" />
          </View>
        </View>
        <ThemedText style={styles.menuTitle}>{item.title}</ThemedText>
        <View style={styles.arrowContainer}>
          <Feather name="chevron-left" size={20} color={isDark ? "#E2B3C2" : "#781727"} />
        </View>
      </View>
    </AnimatedPressable>
  );
}

export default function DashboardScreen({ navigation }: DashboardScreenProps) {
  const { isDark } = useTheme();
  const { isAuthenticated } = useAuth();

  const handleLogout = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: "Login" }],
    });
  };

  const menuItems = [
    { id: "quran", title: "القرآن", icon: "book", screen: "Quran" as keyof MainStackParamList },
    { id: "lessons", title: "الدروس", icon: "headphones", screen: "Lessons" as keyof MainStackParamList },
    { id: "reading", title: "القراءة", icon: "book-open", screen: "Reading" as keyof MainStackParamList },
    { id: "exercise", title: "التمارين", icon: "activity", screen: "Exercise" as keyof MainStackParamList },
    { id: "nutrition", title: "التغذية", icon: "coffee", screen: "Nutrition" as keyof MainStackParamList },
    { id: "budget", title: "الميزانية", icon: "dollar-sign", screen: "Budget" as keyof MainStackParamList },
    { id: "profile", title: "الملف الشخصي", icon: "user", screen: "Profile" as keyof MainStackParamList },
  ];

  const handleNavigate = (screen: keyof MainStackParamList) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.navigate(screen);
  };

  return (
    <ThemedView style={styles.rootContainer}>
      {isAuthenticated ? <TopBar onLogout={handleLogout} /> : null}
      <ScreenScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <MenuCard
              key={item.id}
              item={item}
              index={index}
              isDark={isDark}
              onPress={() => handleNavigate(item.screen)}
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
    paddingVertical: Spacing.xl,
  },
  menuContainer: {
    alignItems: "center",
    gap: Spacing.lg,
  },
  menuItem: {
    width: "88%",
    borderRadius: 24,
    overflow: "visible",
  },
  cardContent: {
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: 24,
    backgroundColor: "rgba(226, 179, 194, 0.15)",
    borderWidth: 1,
    borderColor: "rgba(226, 179, 194, 0.3)",
  },
  iconWrapper: {
    width: 64,
    height: 64,
    alignItems: "center",
    justifyContent: "center",
  },
  glowOuter: {
    position: "absolute",
    width: 80,
    height: 80,
    borderRadius: 40,
    ...Platform.select({
      ios: {
        shadowColor: "#E2B3C2",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 20,
      },
      android: {
        elevation: 8,
      },
      web: {
        boxShadow: "0 0 30px rgba(226, 179, 194, 0.6)",
      },
    }),
  },
  glowMiddle: {
    position: "absolute",
    width: 70,
    height: 70,
    borderRadius: 35,
    ...Platform.select({
      ios: {
        shadowColor: "#E2B3C2",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.6,
        shadowRadius: 12,
      },
      android: {
        elevation: 6,
      },
      web: {
        boxShadow: "0 0 20px rgba(226, 179, 194, 0.5)",
      },
    }),
  },
  menuIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    ...Platform.select({
      ios: {
        shadowColor: "#4E0714",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
      web: {
        boxShadow: "0 4px 12px rgba(78, 7, 20, 0.2)",
      },
    }),
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: "600",
    flex: 1,
    textAlign: "right",
    marginRight: Spacing.md,
  },
  arrowContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(226, 179, 194, 0.2)",
  },
});
