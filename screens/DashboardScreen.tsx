import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { MainStackParamList } from "@/navigation/MainStackNavigator";
import { ThemedText } from "@/components/ThemedText";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { useTheme } from "@/hooks/useTheme";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import * as Haptics from "expo-haptics";

type DashboardScreenProps = {
  navigation: NativeStackNavigationProp<MainStackParamList, "Dashboard">;
};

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
        {menuItems.map((item) => (
          <Pressable
            key={item.id}
            style={({ pressed }) => [
              styles.menuCard,
              {
                backgroundColor: theme.backgroundSecondary,
                borderColor: theme.primary,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
            onPress={() => handleNavigate(item.screen)}
          >
            <View
              style={[
                styles.menuIconContainer,
                {
                  backgroundColor: isDark ? Colors.dark.primaryDark : Colors.light.primaryLight,
                },
              ]}
            >
              <Feather 
                name={item.icon as any} 
                size={28} 
                color={isDark ? Colors.dark.primary : Colors.light.primaryDark} 
              />
            </View>
            <ThemedText style={styles.menuTitle}>{item.title}</ThemedText>
          </Pressable>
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
    flexDirection: "column",
    alignItems: "center",
    gap: Spacing.md,
    paddingHorizontal: Spacing.xl,
  },
  menuCard: {
    width: "100%",
    height: 70,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    gap: Spacing.md,
  },
  menuIconContainer: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  menuTitle: {
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
  },
});
