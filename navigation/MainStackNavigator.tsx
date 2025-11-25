import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { I18nManager } from "react-native";
import { useNavigationState } from "@react-navigation/native";
import DashboardScreen from "@/screens/DashboardScreen";
import WorshipScreen from "@/screens/WorshipScreen";
import QuranScreen from "@/screens/QuranScreen";
import NutritionScreen from "@/screens/NutritionScreen";
import ProfileScreen from "@/screens/ProfileScreen";
import { FloatingHomeButton } from "@/components/FloatingHomeButton";
import { useTheme } from "@/hooks/useTheme";

I18nManager.allowRTL(true);
I18nManager.forceRTL(true);

export type MainStackParamList = {
  Dashboard: undefined;
  Worship: undefined;
  Quran: undefined;
  Nutrition: undefined;
  Profile: undefined;
};

const Stack = createNativeStackNavigator<MainStackParamList>();

function NavigatorContent() {
  return (
    <Stack.Navigator
      initialRouteName="Dashboard"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Dashboard"
        component={DashboardScreen}
      />
      <Stack.Screen
        name="Worship"
        component={WorshipScreen}
      />
      <Stack.Screen
        name="Quran"
        component={QuranScreen}
      />
      <Stack.Screen
        name="Nutrition"
        component={NutritionScreen}
      />
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
      />
    </Stack.Navigator>
  );
}

function FloatingHomeButtonWrapper() {
  const currentRouteName = useNavigationState(
    (state) => state?.routes[state.index]?.name
  );
  
  const isDashboard = currentRouteName === "Dashboard";
  
  if (isDashboard) {
    return null;
  }
  
  return <FloatingHomeButton />;
}

export default function MainStackNavigator() {
  return (
    <View style={styles.container}>
      <NavigatorContent />
      <FloatingHomeButtonWrapper />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
