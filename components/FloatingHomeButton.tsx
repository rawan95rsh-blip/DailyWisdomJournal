import React from "react";
import { StyleSheet, Pressable, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import * as Haptics from "expo-haptics";
import { useTheme } from "@/hooks/useTheme";
import { Colors, Spacing } from "@/constants/theme";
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

  const buttonColor = isDark ? Colors.dark.primary : Colors.light.primary;
  
  return (
    <View 
      style={styles.overlay}
      pointerEvents="box-none"
    >
      <View
        style={[
          styles.buttonWrapper,
          {
            bottom: insets.bottom + Spacing["3xl"],
          },
        ]}
      >
        <Pressable
          style={({ pressed }) => [
            styles.floatingButton,
            {
              backgroundColor: buttonColor,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
          onPress={handlePress}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          accessibilityRole="button"
          accessibilityLabel="الصفحة الرئيسية"
        >
          <Feather name="home" size={24} color="#FFFFFF" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    pointerEvents: "box-none",
    zIndex: 1000,
  },
  buttonWrapper: {
    position: "absolute",
    alignSelf: "center",
    width: 56,
    height: 56,
  },
  floatingButton: {
    width: "100%",
    height: "100%",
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
  },
});
