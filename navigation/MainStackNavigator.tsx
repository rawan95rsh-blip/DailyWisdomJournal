import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { I18nManager } from "react-native";
import DashboardScreen from "@/screens/DashboardScreen";
import WorshipScreen from "@/screens/WorshipScreen";
import QuranScreen from "@/screens/QuranScreen";
import ProfileScreen from "@/screens/ProfileScreen";
import ReadingScreen from "@/screens/ReadingScreen";
import ExerciseScreen from "@/screens/ExerciseScreen";
import LoginScreen from "@/screens/LoginScreen";
import RegisterScreen from "@/screens/RegisterScreen";
import { useAuth } from "@/contexts/AuthContext";

I18nManager.allowRTL(true);
I18nManager.forceRTL(true);

export type MainStackParamList = {
  Login: undefined;
  Register: undefined;
  Dashboard: undefined;
  Worship: undefined;
  Quran: undefined;
  Profile: undefined;
  Reading: undefined;
  Exercise: undefined;
};

const Stack = createNativeStackNavigator<MainStackParamList>();

export default function MainStackNavigator() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }

  return (
    <Stack.Navigator
      initialRouteName={isAuthenticated ? "Dashboard" : "Login"}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Login"
        component={LoginScreen}
      />
      <Stack.Screen
        name="Register"
        component={RegisterScreen}
      />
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
        name="Profile"
        component={ProfileScreen}
      />
      <Stack.Screen
        name="Reading"
        component={ReadingScreen}
      />
      <Stack.Screen
        name="Exercise"
        component={ExerciseScreen}
      />
    </Stack.Navigator>
  );
}
