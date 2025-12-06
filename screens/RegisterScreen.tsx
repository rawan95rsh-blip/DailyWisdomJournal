import React, { useState } from "react";
import { View, StyleSheet, TextInput, Pressable, ActivityIndicator } from "react-native";
import { Feather } from "@expo/vector-icons";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { MainStackParamList } from "@/navigation/MainStackNavigator";
import { ThemedText } from "@/components/ThemedText";
import { ScreenKeyboardAwareScrollView } from "@/components/ScreenKeyboardAwareScrollView";
import { useTheme } from "@/hooks/useTheme";
import { useAuth } from "@/contexts/AuthContext";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import * as Haptics from "expo-haptics";

type RegisterScreenProps = {
  navigation: NativeStackNavigationProp<MainStackParamList, "Register">;
};

export default function RegisterScreen({ navigation }: RegisterScreenProps) {
  const { theme, isDark } = useTheme();
  const { register } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async () => {
    if (!fullName.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError("يرجى ملء جميع الحقول");
      return;
    }

    if (password !== confirmPassword) {
      setError("كلمتا المرور غير متطابقتين");
      return;
    }

    setIsLoading(true);
    setError("");
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    const result = await register(fullName, email, password);

    setIsLoading(false);

    if (result.success) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      navigation.reset({
        index: 0,
        routes: [{ name: "Dashboard" }],
      });
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setError(result.error || "حدث خطأ");
    }
  };

  const navigateToLogin = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.navigate("Login");
  };

  return (
    <ScreenKeyboardAwareScrollView contentContainerStyle={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={[styles.iconContainer, { backgroundColor: isDark ? "#3D252B" : "#E2B3C2" }]}>
            <Feather name="user-plus" size={40} color={isDark ? "#E2B3C2" : "#4E0714"} />
          </View>
          <ThemedText style={styles.title}>إنشاء حساب</ThemedText>
          <ThemedText style={[styles.subtitle, { color: theme.textSecondary }]}>
            أنشئ حسابك للبدء
          </ThemedText>
        </View>

        {error ? (
          <View style={[styles.errorContainer, { backgroundColor: isDark ? "#5D3038" : "#FFE4E4" }]}>
            <Feather name="alert-circle" size={18} color="#D32F2F" />
            <ThemedText style={styles.errorText}>{error}</ThemedText>
          </View>
        ) : null}

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>الاسم الكامل</ThemedText>
            <View style={[styles.inputContainer, { backgroundColor: isDark ? "#3D252B" : "#FFF", borderColor: theme.border }]}>
              <TextInput
                style={[styles.input, { color: theme.text }]}
                placeholder="أدخل اسمك الكامل"
                placeholderTextColor={theme.textSecondary}
                value={fullName}
                onChangeText={setFullName}
                textAlign="right"
              />
              <Feather name="user" size={20} color={theme.textSecondary} />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>البريد الإلكتروني</ThemedText>
            <View style={[styles.inputContainer, { backgroundColor: isDark ? "#3D252B" : "#FFF", borderColor: theme.border }]}>
              <TextInput
                style={[styles.input, { color: theme.text }]}
                placeholder="example@email.com"
                placeholderTextColor={theme.textSecondary}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                textAlign="right"
              />
              <Feather name="mail" size={20} color={theme.textSecondary} />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>كلمة المرور</ThemedText>
            <View style={[styles.inputContainer, { backgroundColor: isDark ? "#3D252B" : "#FFF", borderColor: theme.border }]}>
              <Pressable onPress={() => setShowPassword(!showPassword)}>
                <Feather name={showPassword ? "eye" : "eye-off"} size={20} color={theme.textSecondary} />
              </Pressable>
              <TextInput
                style={[styles.input, { color: theme.text }]}
                placeholder="6 أحرف على الأقل"
                placeholderTextColor={theme.textSecondary}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                textAlign="right"
              />
              <Feather name="lock" size={20} color={theme.textSecondary} />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>تأكيد كلمة المرور</ThemedText>
            <View style={[styles.inputContainer, { backgroundColor: isDark ? "#3D252B" : "#FFF", borderColor: theme.border }]}>
              <TextInput
                style={[styles.input, { color: theme.text }]}
                placeholder="أعد إدخال كلمة المرور"
                placeholderTextColor={theme.textSecondary}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showPassword}
                textAlign="right"
              />
              <Feather name="lock" size={20} color={theme.textSecondary} />
            </View>
          </View>

          <Pressable
            style={[styles.button, { backgroundColor: "#781727" }]}
            onPress={handleRegister}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <ThemedText style={styles.buttonText}>إنشاء حساب</ThemedText>
            )}
          </Pressable>

          <View style={styles.footer}>
            <Pressable onPress={navigateToLogin}>
              <ThemedText style={[styles.linkText, { color: "#781727" }]}>تسجيل الدخول</ThemedText>
            </Pressable>
            <ThemedText style={{ color: theme.textSecondary }}>لديك حساب بالفعل؟ </ThemedText>
          </View>
        </View>
      </View>
    </ScreenKeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
  },
  content: {
    paddingHorizontal: Spacing["2xl"],
    gap: Spacing.xl,
  },
  header: {
    alignItems: "center",
    gap: Spacing.md,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: Typography.h2.fontSize,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: Typography.body.fontSize,
  },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: Spacing.sm,
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  errorText: {
    color: "#D32F2F",
    fontSize: Typography.small.fontSize,
  },
  form: {
    gap: Spacing.md,
  },
  inputGroup: {
    gap: Spacing.xs,
  },
  label: {
    fontSize: Typography.small.fontSize,
    fontWeight: "500",
    textAlign: "right",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.md,
    height: Spacing.inputHeight,
    gap: Spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: Typography.body.fontSize,
  },
  button: {
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    justifyContent: "center",
    marginTop: Spacing.md,
  },
  buttonText: {
    color: "#FFF",
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: Spacing.sm,
  },
  linkText: {
    fontWeight: "600",
  },
});
