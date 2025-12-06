import React from "react";
import { View, StyleSheet, Image, Platform, Text } from "react-native";

import { Spacing, Colors } from "@/constants/theme";
import { useTheme } from "@/contexts/ThemeContext";

interface HeaderTitleProps {
  title: string;
}

export function HeaderTitle({ title }: HeaderTitleProps) {
  const { theme } = useTheme();
  
  const webGlowStyle = Platform.OS === 'web' ? {
    textShadow: `0 0 10px ${Colors.light.primaryLight}, 0 0 20px ${Colors.light.primaryLight}, 0 0 30px ${Colors.light.primary}`,
  } : {};

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/icon.png")}
        style={styles.icon}
        resizeMode="contain"
      />
      <Text 
        style={[
          styles.title, 
          { color: theme.text },
          webGlowStyle
        ]}
      >
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  icon: {
    width: 32,
    height: 32,
    marginLeft: Spacing.sm,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    fontStyle: "italic",
    letterSpacing: 3,
    textShadowColor: Colors.light.primaryLight,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
});
