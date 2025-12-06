import React from "react";
import { View, StyleSheet, Image, Platform } from "react-native";

import { ThemedText } from "@/components/ThemedText";
import { Spacing, Colors } from "@/constants/theme";

interface HeaderTitleProps {
  title: string;
}

export function HeaderTitle({ title }: HeaderTitleProps) {
  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/icon.png")}
        style={styles.icon}
        resizeMode="contain"
      />
      <ThemedText style={styles.title}>{title}</ThemedText>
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
    fontWeight: "600",
    fontStyle: "italic",
    letterSpacing: 2,
    textShadowColor: Colors.light.primaryLight,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
    ...Platform.select({
      web: {
        textShadow: `0 0 8px ${Colors.light.primaryLight}, 0 0 16px ${Colors.light.primaryLight}, 0 0 24px ${Colors.light.primary}`,
      },
    }),
  },
});
