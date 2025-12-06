import { Platform } from "react-native";

const darkScarlet = "#4E0714";
const antiqueRuby = "#781727";
const deepPuce = "#AC5B67";
const pinkPearl = "#E2B3C2";
const almond = "#EFD4C4";

export const Colors = {
  light: {
    primary: deepPuce,
    primaryDark: antiqueRuby,
    primaryLight: pinkPearl,
    text: darkScarlet,
    textSecondary: antiqueRuby,
    buttonText: "#FFFFFF",
    tabIconDefault: deepPuce,
    tabIconSelected: antiqueRuby,
    link: antiqueRuby,
    success: "#7A9B7A",
    border: pinkPearl,
    backgroundRoot: almond,
    backgroundDefault: "#FFFFFF",
    backgroundSecondary: pinkPearl,
    backgroundTertiary: "#F5E6DE",
  },
  dark: {
    primary: antiqueRuby,
    primaryDark: darkScarlet,
    primaryLight: pinkPearl,
    text: darkScarlet,
    textSecondary: antiqueRuby,
    buttonText: "#FFFFFF",
    tabIconDefault: deepPuce,
    tabIconSelected: antiqueRuby,
    link: antiqueRuby,
    success: "#7A9B7A",
    border: pinkPearl,
    backgroundRoot: almond,
    backgroundDefault: "#FFFFFF",
    backgroundSecondary: pinkPearl,
    backgroundTertiary: "#F5E6DE",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  inputHeight: 48,
  buttonHeight: 52,
};

export const BorderRadius = {
  xs: 8,
  sm: 12,
  md: 18,
  lg: 24,
  xl: 30,
  "2xl": 40,
  "3xl": 50,
  full: 9999,
};

export const Typography = {
  h1: {
    fontSize: 34,
    fontWeight: "400" as const,
    letterSpacing: 1,
    fontStyle: "italic" as const,
  },
  h2: {
    fontSize: 28,
    fontWeight: "400" as const,
    letterSpacing: 0.5,
    fontStyle: "italic" as const,
  },
  h3: {
    fontSize: 22,
    fontWeight: "500" as const,
    letterSpacing: 0.5,
  },
  h4: {
    fontSize: 18,
    fontWeight: "500" as const,
  },
  body: {
    fontSize: 16,
    fontWeight: "400" as const,
    lineHeight: 26,
  },
  small: {
    fontSize: 14,
    fontWeight: "400" as const,
  },
  link: {
    fontSize: 16,
    fontWeight: "500" as const,
    fontStyle: "italic" as const,
  },
};

export const Shadow = {
  fab: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 4,
  },
  card: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
