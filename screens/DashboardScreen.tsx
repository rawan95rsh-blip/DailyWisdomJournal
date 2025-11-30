import React, { useEffect } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { MainStackParamList } from "@/navigation/MainStackNavigator";
import { ThemedText } from "@/components/ThemedText";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { useTheme } from "@/hooks/useTheme";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import * as Haptics from "expo-haptics";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSpring,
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
  theme: any;
  isDark: boolean;
  onPress: () => void;
};

function MenuCard({ item, index, theme, isDark, onPress }: MenuCardProps) {
  const progress = useSharedValue(0);
  const scale = useSharedValue(1);

  useEffect(() => {
    progress.value = withDelay(index * 80, withSpring(1, { damping: 15 }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(progress.value, [0, 1], [0, 1], Extrapolation.CLAMP),
      transform: [
        { translateY: interpolate(progress.value, [0, 1], [30, 0], Extrapolation.CLAMP) },
        { scale: scale.value },
      ],
    };
  });

  const handlePressIn = () => {
    scale.value = withSpring(0.97, { damping: 15 });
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
      <View
        style={[
          styles.menuIconContainer,
          {
            backgroundColor: isDark ? Colors.dark.primary : Colors.light.primaryDark,
          },
        ]}
      >
        <Feather
          name={item.icon as any}
          size={24}
          color="#FFFFFF"
        />
      </View>
      <ThemedText style={styles.menuTitle}>{item.title}</ThemedText>
    </AnimatedPressable>
  );
}

export default function DashboardScreen({ navigation }: DashboardScreenProps) {
  const { theme, isDark } = useTheme();

  const topRow = [
    {
      id: "quran",
      title: "القرآن",
      icon: "book",
      screen: "Quran" as keyof MainStackParamList,
    },
    {
      id: "lessons",
      title: "الدروس",
      icon: "headphones",
      screen: "Lessons" as keyof MainStackParamList,
    },
    {
      id: "reading",
      title: "القراءة",
      icon: "book-open",
      screen: "Reading" as keyof MainStackParamList,
    },
  ];

  const middleRow = [
    {
      id: "exercise",
      title: "التمارين",
      icon: "activity",
      screen: "Exercise" as keyof MainStackParamList,
    },
    {
      id: "nutrition",
      title: "التغذية",
      icon: "coffee",
      screen: "Nutrition" as keyof MainStackParamList,
    },
    {
      id: "budget",
      title: "الميزانية",
      icon: "dollar-sign",
      screen: "Budget" as keyof MainStackParamList,
    },
  ];

  const bottomRow = [
    {
      id: "profile",
      title: "الملف الشخصي",
      icon: "user",
      screen: "Profile" as keyof MainStackParamList,
    },
  ];

  const handleNavigate = (screen: keyof MainStackParamList) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.navigate(screen);
  };

  return (
    <ScreenScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      <View style={styles.menuContainer}>
        <View style={styles.menuRow}>
          {topRow.map((item, index) => (
            <MenuCard
              key={item.id}
              item={item}
              index={index}
              theme={theme}
              isDark={isDark}
              onPress={() => handleNavigate(item.screen)}
            />
          ))}
        </View>
        <View style={styles.menuRow}>
          {middleRow.map((item, index) => (
            <MenuCard
              key={item.id}
              item={item}
              index={index + 3}
              theme={theme}
              isDark={isDark}
              onPress={() => handleNavigate(item.screen)}
            />
          ))}
        </View>
        <View style={styles.menuRow}>
          {bottomRow.map((item, index) => (
            <MenuCard
              key={item.id}
              item={item}
              index={index + 6}
              theme={theme}
              isDark={isDark}
              onPress={() => handleNavigate(item.screen)}
            />
          ))}
        </View>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
  },
  menuContainer: {
    alignItems: "center",
    gap: Spacing["2xl"],
  },
  menuRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: Spacing["3xl"],
  },
  menuItem: {
    alignItems: "center",
    gap: Spacing.sm,
    width: 80,
  },
  menuIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  menuTitle: {
    fontSize: 13,
    fontWeight: "500",
    textAlign: "center",
  },
});
