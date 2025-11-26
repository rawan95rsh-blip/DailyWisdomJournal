import React, { useState, useEffect } from "react";
import { View, StyleSheet, Pressable, TextInput, Modal, Linking } from "react-native";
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

type Sheikh = {
  id: string;
  name: string;
  url: string;
};

const initialSheikhs: Sheikh[] = [
  { id: "1", name: "الشيخ ابن عثيمين", url: "https://binothaimeen.net" },
  { id: "2", name: "الشيخ صالح الفوزان", url: "https://alfawzan.af.org.sa" },
  { id: "3", name: "الشيخ ابن باز", url: "https://binbaz.org.sa" },
];

type SheikhCardProps = {
  sheikh: Sheikh;
  index: number;
  theme: any;
  isDark: boolean;
  onPress: () => void;
  onEdit: () => void;
};

function SheikhCard({ sheikh, index, theme, isDark, onPress, onEdit }: SheikhCardProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(index * 100, withSpring(1, { damping: 15 }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [0, 1], Extrapolation.CLAMP),
    transform: [
      { translateY: interpolate(progress.value, [0, 1], [20, 0], Extrapolation.CLAMP) },
    ],
  }));

  return (
    <Animated.View style={[styles.sheikhCard, { backgroundColor: theme.backgroundSecondary, borderColor: theme.border }, animatedStyle]}>
      <View style={styles.sheikhHeader}>
        <View style={[styles.sheikhIcon, { backgroundColor: isDark ? Colors.dark.primaryDark : Colors.light.primaryLight }]}>
          <Feather name="user" size={24} color={isDark ? Colors.dark.primary : Colors.light.primaryDark} />
        </View>
        <View style={styles.sheikhInfo}>
          <ThemedText style={styles.sheikhName}>{sheikh.name}</ThemedText>
          <ThemedText style={[styles.sheikhUrl, { color: theme.textSecondary }]} numberOfLines={1}>
            {sheikh.url}
          </ThemedText>
        </View>
        <Pressable onPress={onEdit} style={styles.editBtn}>
          <Feather name="edit-2" size={16} color={theme.textSecondary} />
        </Pressable>
      </View>

      <Pressable
        style={[styles.openButton, { backgroundColor: isDark ? Colors.dark.primary : Colors.light.primaryDark }]}
        onPress={onPress}
      >
        <Feather name="external-link" size={18} color="#FFFFFF" />
        <ThemedText style={styles.openButtonText}>فتح دروس الشيخ</ThemedText>
      </Pressable>
    </Animated.View>
  );
}

export default function LessonsScreen() {
  const { theme, isDark } = useTheme();
  const [sheikhs, setSheikhs] = useState<Sheikh[]>(initialSheikhs);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingSheikh, setEditingSheikh] = useState<Sheikh | null>(null);
  const [newName, setNewName] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [isAddMode, setIsAddMode] = useState(false);

  const handleOpenLink = async (url: string) => {
    if (!url) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    let formattedUrl = url;
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      formattedUrl = "https://" + url;
    }

    try {
      await Linking.openURL(formattedUrl);
    } catch (error) {
      console.log("Error opening URL:", error);
    }
  };

  const handleEdit = (sheikh: Sheikh) => {
    setEditingSheikh(sheikh);
    setNewName(sheikh.name);
    setNewUrl(sheikh.url);
    setIsAddMode(false);
    setModalVisible(true);
  };

  const handleAdd = () => {
    setEditingSheikh(null);
    setNewName("");
    setNewUrl("");
    setIsAddMode(true);
    setModalVisible(true);
  };

  const handleSave = () => {
    if (!newName.trim() || !newUrl.trim()) return;
    
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    if (isAddMode) {
      const newSheikh: Sheikh = {
        id: Date.now().toString(),
        name: newName.trim(),
        url: newUrl.trim(),
      };
      setSheikhs([...sheikhs, newSheikh]);
    } else if (editingSheikh) {
      setSheikhs(sheikhs.map(s => 
        s.id === editingSheikh.id ? { ...s, name: newName.trim(), url: newUrl.trim() } : s
      ));
    }

    setModalVisible(false);
    setNewName("");
    setNewUrl("");
  };

  return (
    <>
      <ScreenScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <ThemedText style={styles.title}>الدروس الشرعية</ThemedText>
        <ThemedText style={[styles.subtitle, { color: theme.textSecondary }]}>
          اختر الشيخ للوصول لدروسه
        </ThemedText>

        <View style={styles.sheikhsList}>
          {sheikhs.map((sheikh, index) => (
            <SheikhCard
              key={sheikh.id}
              sheikh={sheikh}
              index={index}
              theme={theme}
              isDark={isDark}
              onPress={() => handleOpenLink(sheikh.url)}
              onEdit={() => handleEdit(sheikh)}
            />
          ))}
        </View>

        <Pressable
          style={[styles.addSheikhButton, { borderColor: isDark ? Colors.dark.primary : Colors.light.primaryDark }]}
          onPress={handleAdd}
        >
          <Feather name="plus" size={20} color={isDark ? Colors.dark.primary : Colors.light.primaryDark} />
          <ThemedText style={[styles.addSheikhText, { color: isDark ? Colors.dark.primary : Colors.light.primaryDark }]}>
            إضافة شيخ جديد
          </ThemedText>
        </Pressable>
      </ScreenScrollView>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: isDark ? Colors.dark.backgroundSecondary : Colors.light.backgroundSecondary }]}>
            <ThemedText style={styles.modalTitle}>
              {isAddMode ? "إضافة شيخ جديد" : "تعديل بيانات الشيخ"}
            </ThemedText>

            <View style={styles.inputContainer}>
              <ThemedText style={[styles.inputLabel, { color: theme.textSecondary }]}>
                اسم الشيخ
              </ThemedText>
              <TextInput
                style={[styles.input, { backgroundColor: theme.backgroundTertiary, color: theme.text, borderColor: theme.border }]}
                value={newName}
                onChangeText={setNewName}
                placeholder="مثال: الشيخ ابن عثيمين"
                placeholderTextColor={theme.textSecondary}
                textAlign="right"
              />
            </View>

            <View style={styles.inputContainer}>
              <ThemedText style={[styles.inputLabel, { color: theme.textSecondary }]}>
                رابط الدروس
              </ThemedText>
              <TextInput
                style={[styles.input, { backgroundColor: theme.backgroundTertiary, color: theme.text, borderColor: theme.border }]}
                value={newUrl}
                onChangeText={setNewUrl}
                placeholder="مثال: binothaimeen.net"
                placeholderTextColor={theme.textSecondary}
                textAlign="right"
                autoCapitalize="none"
                keyboardType="url"
              />
            </View>

            <View style={styles.modalButtons}>
              <Pressable
                style={[styles.modalButton, styles.cancelButton, { borderColor: theme.border }]}
                onPress={() => setModalVisible(false)}
              >
                <ThemedText>إلغاء</ThemedText>
              </Pressable>
              <Pressable
                style={[styles.modalButton, styles.confirmButton, { backgroundColor: isDark ? Colors.dark.primary : Colors.light.primaryDark }]}
                onPress={handleSave}
              >
                <ThemedText style={{ color: "#FFFFFF" }}>حفظ</ThemedText>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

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
  sheikhsList: {
    gap: Spacing.md,
  },
  sheikhCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
  },
  sheikhHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.lg,
    gap: Spacing.md,
  },
  sheikhIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
  },
  sheikhInfo: {
    flex: 1,
  },
  sheikhName: {
    fontSize: Typography.body.fontSize,
    fontWeight: "700",
    marginBottom: Spacing.xs,
  },
  sheikhUrl: {
    fontSize: Typography.small.fontSize,
  },
  editBtn: {
    padding: Spacing.sm,
  },
  openButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
    gap: Spacing.sm,
  },
  openButtonText: {
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  addSheikhButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderStyle: "dashed",
    marginTop: Spacing.xl,
    gap: Spacing.sm,
  },
  addSheikhText: {
    fontSize: Typography.body.fontSize,
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.xl,
  },
  modalContent: {
    width: "100%",
    borderRadius: BorderRadius.md,
    padding: Spacing.xl,
  },
  modalTitle: {
    fontSize: Typography.h3.fontSize,
    fontWeight: Typography.h3.fontWeight,
    textAlign: "center",
    marginBottom: Spacing.xl,
  },
  inputContainer: {
    marginBottom: Spacing.lg,
  },
  inputLabel: {
    fontSize: Typography.small.fontSize,
    marginBottom: Spacing.xs,
  },
  input: {
    borderWidth: 1,
    borderRadius: BorderRadius.sm,
    padding: Spacing.md,
    fontSize: Typography.body.fontSize,
  },
  modalButtons: {
    flexDirection: "row",
    gap: Spacing.md,
    marginTop: Spacing.md,
  },
  modalButton: {
    flex: 1,
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
  },
  cancelButton: {
    borderWidth: 1,
  },
  confirmButton: {},
});
