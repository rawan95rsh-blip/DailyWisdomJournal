import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { I18nManager } from "react-native";
import DashboardScreen from "@/screens/DashboardScreen";
import WorshipScreen from "@/screens/WorshipScreen";
import QuranScreen from "@/screens/QuranScreen";
import NutritionScreen from "@/screens/NutritionScreen";
import ProfileScreen from "@/screens/ProfileScreen";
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

export default function MainStackNavigator() {
  const { theme } = useTheme();

  return (
    <Stack.Navigator
      initialRouteName="Dashboard"
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.backgroundRoot,
        },
        headerTitleStyle: {
          fontWeight: "600",
          fontSize: 17,
          color: theme.text,
        },
        headerTintColor: theme.text,
      }}
    >
      <Stack.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          headerTransparent: true,
          headerTitle: "",
        }}
      />
      <Stack.Screen
        name="Worship"
        component={WorshipScreen}
        options={{
          title: "العبادات",
        }}
      />
      <Stack.Screen
        name="Quran"
        component={QuranScreen}
        options={{
          title: "القرآن",
        }}
      />
      <Stack.Screen
        name="Nutrition"
        component={NutritionScreen}
        options={{
          title: "التغذية",
        }}
      />
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: "الملف الشخصي",
        }}
      />
    </Stack.Navigator>
  );
}
