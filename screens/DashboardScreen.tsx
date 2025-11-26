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

  const iconColors = [
    { bg: "#E8D5E0", icon: "#8B4B6E" },
    { bg: "#D5E0E8", icon: "#4B6E8B" },
    { bg: "#E0E8D5", icon: "#6E8B4B" },
    { bg: "#E8E0D5", icon: "#8B6E4B" },
    { bg: "#D5E8E0", icon: "#4B8B6E" },
    { bg: "#E0D5E8", icon: "#6E4B8B" },
    { bg: "#E8D5D5", icon: "#8B4B4B" },
  ];

  const colorSet = iconColors[index % iconColors.length];

  return (
    <AnimatedPressable
      style={[styles.menuItem, animatedStyle]}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <View style={styles.iconWrapper}>
        <View
          style={[
            styles.menuIconContainer,
            {
              backgroundColor: isDark ? colorSet.bg + "40" : colorSet.bg,
            },
          ]}
        >
          <View
            style={[
              styles.innerIconCircle,
              {
                backgroundColor: isDark ? colorSet.bg + "60" : colorSet.bg + "80",
              },
            ]}
          >
            <Feather
              name={item.icon as any}
              size={26}
              color={isDark ? Colors.dark.text : colorSet.icon}
            />
          </View>
        </View>
        <View style={[styles.iconGlow, { backgroundColor: colorSet.bg }]} />
      </View>
      <ThemedText style={styles.menuTitle}>{item.title}</ThemedText>
    </AnimatedPressable>
  );
}

export default function DashboardScreen({ navigation }: DashboardScreenProps) {
  const { theme, isDark } = useTheme();

  const menuItems = [
    {
      id: "quran",
      title: "القرآن",
      icon: "book",
      screen: "Quran" as keyof MainStackParamList,
    },
    {
      id: "reading",
      title: "القراءة",
      icon: "book-open",
      screen: "Reading" as keyof MainStackParamList,
    },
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
      id: "lessons",
      title: "الدروس",
      icon: "headphones",
      screen: "Lessons" as keyof MainStackParamList,
    },
    {
      id: "budget",
      title: "الميزانية",
      icon: "dollar-sign",
      screen: "Budget" as keyof MainStackParamList,
    },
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
      <View style={styles.menuGrid}>
        {menuItems.map((item, index) => (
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
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
  },
  menuGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing["2xl"],
    paddingHorizontal: Spacing.lg,
  },
  menuItem: {
    alignItems: "center",
    gap: Spacing.md,
    width: 90,
  },
  iconWrapper: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  menuIconContainer: {
    width: 72,
    height: 72,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  innerIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  iconGlow: {
    position: "absolute",
    width: 60,
    height: 60,
    borderRadius: 30,
    opacity: 0.3,
    top: 10,
    zIndex: 1,
  },
  menuTitle: {
    fontSize: Typography.small.fontSize,
    fontWeight: "600",
    textAlign: "center",
  },
});
