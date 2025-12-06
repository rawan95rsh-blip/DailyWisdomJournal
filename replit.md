# Overview

بركة (Baraka) Tracker is a personal spiritual and wellness tracking application built with React Native and Expo. It's designed as a single-user mobile app for tracking daily Islamic practices, Quran memorization, nutrition, and personal wellness goals. The app features a stack-based navigation system with RTL (right-to-left) layout support for Arabic content, and includes both light and dark theme modes with a beautiful rose and beige color palette.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework:** React Native with Expo SDK 54
- Uses the new architecture enabled (`newArchEnabled: true`)
- React 19.1.0 with experimental React Compiler enabled
- TypeScript for type safety with strict mode enabled

**Navigation Structure:**
- Primary navigation via stack navigator (`@react-navigation/native-stack`)
- 5 main screens: Dashboard (home), Worship, Quran, Nutrition, Profile
- Dashboard features 4 navigation cards with haptic feedback to access main sections
- No bottom tab bar - cleaner, simplified navigation experience
- **No header bars** across all screens (headerShown: false) for minimal, clean UI
- Dashboard starts directly with "الأقسام" section (no greeting or date display)
- FloatingHomeButton component appears on all screens except Dashboard
  - Circular button (56x56) positioned at bottom center
  - Rose pink color (#e495b9) with white home icon
  - Provides quick navigation back to Dashboard from any screen
  - Respects safe area insets for proper placement

**UI Components:**
- Custom themed components (ThemedText, ThemedView) that adapt to light/dark modes
- Reusable screen wrappers (ScreenScrollView, ScreenKeyboardAwareScrollView, ScreenFlatList) that handle safe area insets and keyboard behavior
- Animated components using Reanimated 4.1.1 for smooth interactions (Button, Card with spring animations)
- FloatingHomeButton: Circular floating action button for quick navigation to Dashboard (appears on all screens except Dashboard)
- Platform-specific glass/blur effects (iOS uses BlurView in tab bar, Android uses solid colors)

**Styling System:**
- Centralized theme constants in `constants/theme.ts`
- Dual theme support (light/dark) with comprehensive color palettes
- **Color Palette (November 2024 Update):**
  - Light mode: Rose pink (#e495b9) primary, dark brown (#2C0703) text, beige (#f4eee4) background root, soft pink (#f4dada) secondary backgrounds
  - Dark mode: Rose pink (#e495b9) primary, beige (#f4eee4) text, dark brown (#2C0703) background root
- Consistent spacing scale (xs: 4px through 4xl: 48px)
- Typography system with semantic sizes (h1-h4, body, small, link)
- Border radius presets for UI consistency

**State Management:**
- Local component state using React hooks
- No global state management library (suitable for single-user app)
- Theme context via custom useTheme hook

**Localization:**
- RTL layout enforced via `I18nManager.forceRTL(true)`
- Arabic text throughout the UI

## Platform Support

**Cross-Platform Features:**
- iOS, Android, and Web builds supported
- Platform-specific optimizations:
  - iOS: Blur effects, haptic feedback, glass morphism
  - Android: Edge-to-edge display, solid backgrounds
  - Web: Fallback components for native-only APIs (KeyboardAwareScrollView falls back to ScreenScrollView)

**Haptic Feedback:**
- Uses expo-haptics for tactile feedback on user interactions
- Different impact styles for different actions (light for toggles, success notification for completions)

**App Icon & Branding:**
- Custom-designed app icon featuring crescent moon and lotus petal elements
- Reflects spiritual and peaceful nature of the app
- Color palette: Rose pink (#e495b9), beige (#f4eee4), and dark brown (#2C0703)
- Minimalist geometric design with subtle transparency and depth
- Adaptive icons for Android with matching theme colors
- Consistent branding across app icon, splash screen, and favicon

## Data Storage

**Local Storage Only:**
- No backend or database integration currently implemented
- All data stored in component state (temporary, resets on app restart)
- Architecture allows for future addition of:
  - AsyncStorage for persistent local storage
  - SQLite/Drizzle ORM for structured local database
  - Cloud sync capabilities

## Error Handling

**Error Boundary Implementation:**
- Custom ErrorBoundary class component wrapping entire app
- ErrorFallback component with development mode stack trace display
- Restart capability via expo's reloadAppAsync
- Graceful error recovery mechanism

## Build System

**Development Environment:**
- Configured for Replit deployment with custom dev script
- Metro bundler with custom configuration
- Module resolver for `@/` path alias
- Babel configuration with expo presets and reanimated plugin

**Code Quality:**
- ESLint with expo and prettier configurations
- TypeScript strict mode enabled
- Formatting enforced via Prettier

# External Dependencies

## Core Framework
- **expo**: v54.0.23 - Main framework for React Native development
- **react-native**: v0.81.5 - Core mobile framework
- **react**: v19.1.0 - UI library with experimental compiler

## Navigation
- **@react-navigation/native**: Tab and stack navigation system
- **@react-navigation/bottom-tabs**: Bottom tab bar implementation
- **@react-navigation/native-stack**: Native stack navigator
- **react-native-screens**: Native screen primitives
- **react-native-safe-area-context**: Safe area handling

## UI & Animations
- **react-native-reanimated**: v4.1.1 - High-performance animations
- **react-native-gesture-handler**: Touch gesture system
- **expo-blur**: iOS/Android blur effects
- **expo-haptics**: Tactile feedback
- **expo-symbols**: Icon system for iOS
- **@expo/vector-icons**: Icon library (Feather icons used throughout)

## Platform Features
- **expo-splash-screen**: Custom splash screen configuration
- **expo-status-bar**: Status bar styling
- **expo-system-ui**: System UI customization
- **expo-web-browser**: In-app browser functionality
- **expo-linking**: Deep linking support
- **expo-image**: Optimized image component

## Input Handling
- **react-native-keyboard-controller**: Advanced keyboard management

## Development Tools
- **TypeScript**: Type checking and intellisense
- **ESLint**: Code linting with expo and prettier configs
- **Prettier**: Code formatting
- **babel-plugin-module-resolver**: Path alias resolution

## Authentication System (Local/Temporary)
The app now includes a frontend-only authentication system:
- **LoginScreen**: Email/password login with 3-attempt rate limiting (2 min cooldown)
- **RegisterScreen**: User registration with fullName, email, password
- **TopBar**: Shows logged-in user name with logout button
- **AuthContext**: Manages authentication state across the app

**Security Features (Frontend-Only):**
- Password hashing using SHA256 (expo-crypto)
- Secure credential storage using expo-secure-store (native) / AsyncStorage (web fallback)
- Rate limiting on login attempts
- Default role is "user" (no admin creation from frontend)

**Note:** This is a temporary frontend-only solution. For production:
- Create a separate backend project with proper server-side authentication
- Use JWT tokens issued by the server
- Store user data in a secure database

## No Backend/Database
The application currently has no backend services or database connections. User authentication data is stored locally on the device. Future integration points could include:
- Backend API with proper authentication
- Local database (SQLite with Drizzle ORM)
- Cloud storage/sync services
- Analytics services
- Push notification services