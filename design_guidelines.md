# Design Guidelines: Daily Spiritual & Wellness Tracker

## Architecture Decisions

### Authentication
**No Authentication Required**
- This is a personal, single-user utility app with local data storage
- Include a **Profile/Settings screen** with:
  - User-customizable display name (Arabic support)
  - Avatar selection (3 preset Islamic-themed geometric pattern avatars in calming colors)
  - App preferences: theme (light/dark), notification settings, language (Arabic primary)

### Navigation
**Tab Navigation (5 tabs)**
- 5 distinct feature areas require tab bar navigation
- Tab structure (RTL order):
  1. **Profile** (الملف الشخصي) - User settings and overview
  2. **Nutrition** (التغذية) - Meal tracking
  3. **Home/Dashboard** (الرئيسية) - CENTER TAB - Daily summary with floating add button
  4. **Quran** (القرآن) - Memorization tracking
  5. **Worship** (العبادات) - Islamic practices tracking

**Additional Screens:**
- Exercise tracking accessible from Dashboard
- Reading log accessible from Dashboard
- Statistics/Progress view (modal from Dashboard)

### Screen Specifications

#### 1. Home/Dashboard (الرئيسية)
- **Purpose:** Daily overview of all activities and quick add access
- **Layout:**
  - Transparent header with greeting (e.g., "السلام عليكم، أحمد") and settings icon (right)
  - ScrollView root with top inset: headerHeight + Spacing.xl
  - Bottom inset: tabBarHeight + Spacing.xl
  - Floating Action Button (FAB) for quick add, positioned bottom-right with shadow
- **Components:**
  - Date selector (Hijri + Gregorian)
  - Today's summary cards (5 category cards showing completion status)
  - Streak indicators
  - Quick access to recent activities

#### 2. Worship Tracker (العبادات)
- **Purpose:** Track daily Islamic practices (prayers, dhikr, charity)
- **Layout:**
  - Default navigation header with title "العبادات"
  - Scrollable checklist with top inset: Spacing.xl, bottom: tabBarHeight + Spacing.xl
- **Components:**
  - Prayer times with checkboxes (5 daily prayers)
  - Additional worship items (Quran recitation, dhikr, charity)
  - Simple checkmark interaction with haptic feedback

#### 3. Quran Memorization (القرآن)
- **Purpose:** Track Quran memorization plan and progress
- **Layout:**
  - Default header with progress indicator in title area
  - Scrollable form/list, top inset: Spacing.xl, bottom: tabBarHeight + Spacing.xl
- **Components:**
  - Progress bar (pages/surah memorized)
  - Input form: Surah name, page numbers, revision status
  - Submit button below form
  - History list of memorized sections

#### 4. Nutrition (التغذية)
- **Purpose:** Log daily meals
- **Layout:**
  - Default header with "التغذية" title and add icon (right)
  - List view with meal cards, insets same as other tabs
- **Components:**
  - Meal cards (breakfast, lunch, dinner, snacks) with time stamps
  - Simple text entry for meal description
  - Water intake tracker

#### 5. Profile (الملف الشخصي)
- **Purpose:** User preferences and overall statistics
- **Layout:**
  - Default header with "الملف الشخصي" title
  - ScrollView with top: Spacing.xl, bottom: tabBarHeight + Spacing.xl
- **Components:**
  - Avatar selector (3 geometric Islamic patterns)
  - Display name field
  - Theme toggle (light/dark)
  - Notification preferences
  - Overall statistics summary

#### 6. Exercise Log (Modal)
- **Purpose:** Track workouts
- **Layout:**
  - Modal presentation with custom header (close button left, title center)
  - Scrollable form with top: Spacing.xl, bottom: insets.bottom + Spacing.xl
  - Submit button below form
- **Components:**
  - Exercise type input
  - Duration field
  - Notes field

## Design System

### Color Palette
**Primary:** Teal/Turquoise theme (Islamic architectural inspiration)
- Primary: #2A9D8F (calming teal)
- Primary Dark: #1F7A6F
- Primary Light: #4DB8AA
- Background: #F8F9FA (off-white)
- Surface: #FFFFFF
- Text Primary: #2D3748
- Text Secondary: #718096
- Success: #38A169 (for completed items)
- Border: #E2E8F0

**Dark Mode:**
- Background: #1A202C
- Surface: #2D3748
- Text Primary: #F7FAFC
- Borders adjusted for dark theme

### Typography
- **Primary Font:** System default with Arabic support (SF Arabic on iOS)
- **Headers:** Bold, 24-28pt
- **Body:** Regular, 16pt
- **Caption:** Regular, 14pt
- **RTL Support:** All text must support right-to-left layout

### Visual Design
- **Icons:** Use Feather icons from @expo/vector-icons for navigation and actions
- **Islamic Symbols:** Use simple crescent moon and star for branding (geometric, minimal)
- **Touchable Feedback:** Subtle opacity change (0.7) on press
- **FAB Shadow:** 
  - shadowOffset: {width: 0, height: 2}
  - shadowOpacity: 0.10
  - shadowRadius: 2
- **Cards:** Rounded corners (12px), subtle border, no heavy shadows
- **Spacing:** Consistent 16px base unit (Spacing.xl)

### Assets Required
1. **3 Profile Avatars:** Geometric Islamic patterns (arabesque-inspired) in primary color tones
2. **App Icon:** Simple crescent moon with book motif in primary teal
3. **Empty States:** Minimal illustrations for empty tracking lists (geometric style)

### Interaction Design
- Checkbox animations with haptic feedback on completion
- Smooth transitions between tabs
- Swipe gestures on list items for quick edit/delete
- Pull-to-refresh on Dashboard for daily reset
- Celebration micro-animation when completing all daily worship items

### Accessibility
- High contrast text (WCAG AA minimum)
- Touch targets minimum 44x44pt
- Screen reader support for Arabic
- Clear focus indicators
- Support for dynamic type sizing