import React from "react";
import { StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import * as Haptics from "expo-haptics";
import { useTheme } from "@/hooks/useTheme";
import { Colors, Spacing, BorderRadius } from "@/constants/theme";
import type { MainStackParamList } from "@/navigation/MainStackNavigator";

type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export function FloatingHomeButton() {
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate("Dashboard");
  };

  return (
    <Pressable
      style={({ pressed }) => [
        styles.floatingButton,
        {
          bottom: insets.bottom + Spacing.xl,
          backgroundColor: isDark ? Colors.dark.primary : Colors.light.primary,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
      onPress={handlePress}
    >
      <Feather name="home" size={24} color="#FFFFFF" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  floatingButton: {
    position: "absolute",
    alignSelf: "center",
    width: 56,
    height: 56,
    minWidth: 56,
    minHeight: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 999,
  },
});
