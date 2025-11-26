import React, { useState, useEffect } from "react";
import { View, StyleSheet, Pressable, TextInput, Linking } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { useTheme } from "@/hooks/useTheme";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import { FloatingHomeButton } from "@/components/FloatingHomeButton";
import * as Haptics from "expo-haptics";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  interpolate,
  Extrapolation,
} from "react-native-reanimated";

export default function ReadingScreen() {
  const { theme, isDark } = useTheme();
  const [bookUrl, setBookUrl] = useState("");
  const [savedUrl, setSavedUrl] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const cardProgress = useSharedValue(0);
  const buttonScale = useSharedValue(1);

  useEffect(() => {
    cardProgress.value = withDelay(100, withSpring(1, { damping: 15 }));
  }, []);

  const cardAnimatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(cardProgress.value, [0, 1], [0, 1], Extrapolation.CLAMP),
    transform: [
      { translateY: interpolate(cardProgress.value, [0, 1], [30, 0], Extrapolation.CLAMP) },
    ],
  }));

  const handleOpenLink = async () => {
    const urlToOpen = savedUrl || bookUrl;
    if (!urlToOpen) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    let formattedUrl = urlToOpen;
    if (!urlToOpen.startsWith("http://") && !urlToOpen.startsWith("https://")) {
      formattedUrl = "https://" + urlToOpen;
    }

    try {
      const canOpen = await Linking.canOpenURL(formattedUrl);
      if (canOpen) {
        await Linking.openURL(formattedUrl);
      }
    } catch (error) {
      console.log("Error opening URL:", error);
    }
  };

  const handleSaveUrl = () => {
    if (bookUrl.trim()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setSavedUrl(bookUrl.trim());
      setIsEditing(false);
    }
  };

  const handleEditUrl = () => {
    setBookUrl(savedUrl);
    setIsEditing(true);
  };

  return (
    <>
      <ScreenScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <Animated.View style={[styles.mainCard, cardAnimatedStyle]}>
          <View style={[styles.iconContainer, { backgroundColor: isDark ? Colors.dark.primaryDark : Colors.light.primaryLight }]}>
            <Feather 
              name="book-open" 
              size={48} 
              color={isDark ? Colors.dark.primary : Colors.light.primaryDark} 
            />
          </View>

          <ThemedText style={styles.title}>القراءة اليومية</ThemedText>
          <ThemedText style={[styles.subtitle, { color: theme.textSecondary }]}>
            أضف رابط كتابك للمتابعة
          </ThemedText>

          {savedUrl && !isEditing ? (
            <View style={styles.savedUrlContainer}>
              <View style={[styles.savedUrlBox, { backgroundColor: theme.backgroundSecondary, borderColor: theme.border }]}>
                <Feather name="link" size={18} color={theme.textSecondary} />
                <ThemedText style={[styles.savedUrlText, { color: theme.textSecondary }]} numberOfLines={1}>
                  {savedUrl}
                </ThemedText>
                <Pressable onPress={handleEditUrl} style={styles.editButton}>
                  <Feather name="edit-2" size={16} color={theme.textSecondary} />
                </Pressable>
              </View>

              <Pressable
                style={[styles.openButton, { backgroundColor: isDark ? Colors.dark.primary : Colors.light.primaryDark }]}
                onPress={handleOpenLink}
              >
                <Feather name="external-link" size={20} color="#FFFFFF" />
                <ThemedText style={styles.openButtonText}>فتح الكتاب</ThemedText>
              </Pressable>
            </View>
          ) : (
            <View style={styles.inputContainer}>
              <View style={[styles.inputWrapper, { backgroundColor: theme.backgroundSecondary, borderColor: theme.border }]}>
                <Feather name="link" size={20} color={theme.textSecondary} />
                <TextInput
                  style={[styles.input, { color: theme.text }]}
                  value={bookUrl}
                  onChangeText={setBookUrl}
                  placeholder="الصق رابط الكتاب هنا..."
                  placeholderTextColor={theme.textSecondary}
                  textAlign="right"
                  autoCapitalize="none"
                  autoCorrect={false}
                  keyboardType="url"
                />
              </View>

              <Pressable
                style={[
                  styles.saveButton, 
                  { 
                    backgroundColor: bookUrl.trim() 
                      ? (isDark ? Colors.dark.primary : Colors.light.primaryDark) 
                      : theme.backgroundTertiary 
                  }
                ]}
                onPress={handleSaveUrl}
                disabled={!bookUrl.trim()}
              >
                <Feather name="check" size={20} color={bookUrl.trim() ? "#FFFFFF" : theme.textSecondary} />
                <ThemedText style={[styles.saveButtonText, { color: bookUrl.trim() ? "#FFFFFF" : theme.textSecondary }]}>
                  حفظ الرابط
                </ThemedText>
              </Pressable>
            </View>
          )}

          <View style={[styles.tipBox, { backgroundColor: theme.backgroundTertiary }]}>
            <Feather name="info" size={16} color={theme.textSecondary} />
            <ThemedText style={[styles.tipText, { color: theme.textSecondary }]}>
              يمكنك إضافة رابط من أي موقع للكتب مثل المكتبة الشاملة أو أرشيف
            </ThemedText>
          </View>
        </Animated.View>
      </ScreenScrollView>
      <FloatingHomeButton />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: Spacing.xl,
  },
  mainCard: {
    alignItems: "center",
    paddingHorizontal: Spacing.md,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.xl,
  },
  title: {
    fontSize: Typography.h2.fontSize,
    fontWeight: Typography.h2.fontWeight,
    marginBottom: Spacing.sm,
    textAlign: "center",
  },
  subtitle: {
    fontSize: Typography.body.fontSize,
    marginBottom: Spacing["2xl"],
    textAlign: "center",
  },
  inputContainer: {
    width: "100%",
    gap: Spacing.md,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  input: {
    flex: 1,
    fontSize: Typography.body.fontSize,
    paddingVertical: Spacing.xs,
  },
  saveButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.md,
    gap: Spacing.sm,
  },
  saveButtonText: {
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
  },
  savedUrlContainer: {
    width: "100%",
    gap: Spacing.md,
  },
  savedUrlBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    gap: Spacing.md,
  },
  savedUrlText: {
    flex: 1,
    fontSize: Typography.body.fontSize,
  },
  editButton: {
    padding: Spacing.xs,
  },
  openButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.md,
    gap: Spacing.sm,
  },
  openButtonText: {
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  tipBox: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing["2xl"],
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    gap: Spacing.sm,
  },
  tipText: {
    flex: 1,
    fontSize: Typography.small.fontSize,
    textAlign: "right",
  },
});
