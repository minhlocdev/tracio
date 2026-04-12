# Tracio — React Native Style Architecture Guide

You are restructuring the styling layer of a React Native (Expo) project called **Tracio**, a cycling community app. This guide defines the complete design token system and the folder/file architecture for styles. Follow every rule exactly.

---

## Architecture Principles

Four rules govern how styles are organized in this project:

1. **Styles live at the root.** The `styles/` folder sits directly inside `src/`, never nested inside `utils/` or `common/`. Every component imports from `@/styles` (one short path, always).
2. **Build complex from simple (atomic composition).** Never write raw values like `fontSize: 34` in a component. Instead, spread a token: `...Typography.display`. Compose bigger style objects from smaller ones using the spread operator.
3. **Group by purpose, export from one barrel.** Each concern gets its own file (`colors.ts`, `typography.ts`, `spacing.ts`, etc.). A single `index.ts` re-exports everything. Components always import from `@/styles`, never from individual files.
4. **StyleSheets stay inline with their component.** Each component defines its own `StyleSheet.create({})` at the bottom of the same file. These local sheets reference the global tokens. Never share a StyleSheet between components — share tokens instead.

---

## Folder Structure

```
src/
├── styles/
│   ├── index.ts            ← barrel file, single import point
│   ├── colors.ts           ← all color tokens
│   ├── typography.ts       ← all type presets (spread-ready objects)
│   ├── spacing.ts          ← 8pt grid scale + layout helpers
│   ├── radius.ts           ← border-radius presets
│   ├── shadows.ts          ← elevation / shadow presets
│   ├── buttons.ts          ← atomic button style compositions
│   ├── inputs.ts           ← atomic input field style compositions
│   ├── cards.ts            ← atomic card style compositions
│   ├── badges.ts           ← chip / badge / tag style compositions
│   └── navigation.ts       ← bottom tab bar + top bar style tokens
├── components/
├── screens/
├── navigation/
└── ...
```

---

## Barrel File

```ts
// src/styles/index.ts

import * as Colors from './colors';
import * as Typography from './typography';
import * as Spacing from './spacing';
import * as Radius from './radius';
import * as Shadows from './shadows';
import * as Buttons from './buttons';
import * as Inputs from './inputs';
import * as Cards from './cards';
import * as Badges from './badges';
import * as Navigation from './navigation';

export { Colors, Typography, Spacing, Radius, Shadows, Buttons, Inputs, Cards, Badges, Navigation };
```

Every component in the project imports like this:

```ts
import { Colors, Typography, Spacing } from '@/styles';
```

Never like this:

```ts
// WRONG — do not import from individual files
import { primary } from '../../../styles/colors';
```

---

## Token Definitions

### colors.ts

```ts
// src/styles/colors.ts

// ─── Brand Core ───
export const primary = '#00E676';
export const primaryActive = '#15F393';
export const deepNavy = '#001D3A';

// ─── App Surfaces ───
export const appBackground = '#031F16';
export const surfaceBase = '#093326';
export const surfaceAccent = '#0E4A37';
export const surfaceElevated = '#334E67';
export const darkBlueGray = '#1F3A47';

// ─── Borders ───
export const borderStrong = '#114836';
export const borderSubtle = '#154737';

// ─── Text ───
export const textPrimary = '#F7F9F9';
export const textSecondary = '#9BC6B5';
export const textMuted = '#8DD2B4';
export const textOnPrimary = '#032A1F';

// ─── State ───
export const danger = '#FF4D4D';
export const warning = '#FFD166';
export const info = '#3DB4F2';

// ─── Semantic Aliases ───
export const background = appBackground;
export const card = surfaceBase;
export const cardElevated = surfaceElevated;
export const border = borderSubtle;
export const disabled = darkBlueGray;
export const disabledText = '#5A7A6E';
```

### typography.ts

Font family: load **Inter** via `expo-font` (`Inter_400Regular`, `Inter_600SemiBold`, `Inter_700Bold`, `Inter_800ExtraBold`). All typography tokens are spread-ready style objects.

```ts
// src/styles/typography.ts

import { TextStyle } from 'react-native';
import * as Colors from './colors';

// ─── Base families ───
const regular = 'Inter_400Regular';
const semiBold = 'Inter_600SemiBold';
const bold = 'Inter_700Bold';
const extraBold = 'Inter_800ExtraBold';

// ─── Display ───
export const display: TextStyle = {
  fontFamily: extraBold,
  fontSize: 34,
  lineHeight: 40,
  color: Colors.textPrimary,
};

// ─── Headings ───
export const headingL: TextStyle = {
  fontFamily: bold,
  fontSize: 28,
  lineHeight: 34,
  color: Colors.textPrimary,
};

export const headingM: TextStyle = {
  fontFamily: bold,
  fontSize: 22,
  lineHeight: 28,
  color: Colors.textPrimary,
};

export const headingS: TextStyle = {
  fontFamily: semiBold,
  fontSize: 18,
  lineHeight: 24,
  color: Colors.textPrimary,
};

// ─── Body ───
export const bodyL: TextStyle = {
  fontFamily: regular,
  fontSize: 16,
  lineHeight: 24,
  color: Colors.textSecondary,
};

export const bodyM: TextStyle = {
  fontFamily: regular,
  fontSize: 15,
  lineHeight: 22,
  color: Colors.textSecondary,
};

export const bodyS: TextStyle = {
  fontFamily: regular,
  fontSize: 13,
  lineHeight: 18,
  color: Colors.textSecondary,
};

// ─── Label ───
export const label: TextStyle = {
  fontFamily: semiBold,
  fontSize: 12,
  lineHeight: 16,
  color: Colors.textSecondary,
  textTransform: 'uppercase',
  letterSpacing: 0.8,
};

// ─── Stats & Numbers ───
export const statsLarge: TextStyle = {
  fontFamily: bold,
  fontSize: 40,
  lineHeight: 48,
  color: Colors.textPrimary,
};

export const statsMedium: TextStyle = {
  fontFamily: bold,
  fontSize: 22,
  lineHeight: 28,
  color: Colors.textPrimary,
};

export const statsUnit: TextStyle = {
  fontFamily: semiBold,
  fontSize: 16,
  lineHeight: 22,
  color: Colors.textMuted,
  textTransform: 'uppercase',
};

// ─── Links / Actions ───
export const link: TextStyle = {
  fontFamily: semiBold,
  fontSize: 15,
  lineHeight: 22,
  color: Colors.primary,
};

// ─── Timestamp ───
export const timestamp: TextStyle = {
  fontFamily: regular,
  fontSize: 12,
  lineHeight: 16,
  color: Colors.textMuted,
};
```

### spacing.ts

Based on an 8pt grid. Every spacing value in the app must come from this file.

```ts
// src/styles/spacing.ts

// ─── Scale (8pt grid) ───
export const micro = 4;
export const base = 8;
export const compact = 12;
export const standard = 16;
export const screenHorizontal = 20;
export const section = 24;
export const major = 32;
export const xLarge = 40;
export const xxLarge = 48;

// ─── Layout Helpers (spread-ready) ───
export const screenPadding = {
  paddingHorizontal: screenHorizontal,
};

export const sectionGap = {
  marginBottom: section,
};

export const cardPadding = {
  padding: standard,
};

export const compactCardPadding = {
  paddingHorizontal: standard,
  paddingVertical: compact,
};

export const rowGap = {
  gap: compact,
};

export const listItemPadding = {
  paddingHorizontal: screenHorizontal,
  paddingVertical: compact,
};
```

### radius.ts

```ts
// src/styles/radius.ts

export const sm = 8;
export const md = 12;
export const lg = 14;
export const xl = 20;
export const pill = 999;
```

### shadows.ts

```ts
// src/styles/shadows.ts

import { ViewStyle, Platform } from 'react-native';
import * as Colors from './colors';

export const sm: ViewStyle = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  android: {
    elevation: 2,
  },
}) as ViewStyle;

export const md: ViewStyle = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  android: {
    elevation: 4,
  },
}) as ViewStyle;

export const lg: ViewStyle = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
  },
  android: {
    elevation: 8,
  },
}) as ViewStyle;

// Glow effect for the FAB / Record button
export const primaryGlow: ViewStyle = Platform.select({
  ios: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  android: {
    elevation: 8,
  },
}) as ViewStyle;
```

### buttons.ts

Atomic compositions — never write button styles from scratch in a component.

```ts
// src/styles/buttons.ts

import { ViewStyle, TextStyle } from 'react-native';
import * as Colors from './colors';
import * as Typography from './typography';
import * as Radius from './radius';
import * as Spacing from './spacing';

// ─── Base ───
const base: ViewStyle = {
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: Radius.md,
  flexDirection: 'row',
  gap: Spacing.base,
};

// ─── Primary ───
export const primary: ViewStyle = {
  ...base,
  backgroundColor: Colors.primary,
  paddingHorizontal: Spacing.section,
  paddingVertical: Spacing.compact,
  height: 48,
};

export const primaryText: TextStyle = {
  ...Typography.bodyM,
  fontFamily: 'Inter_600SemiBold',
  color: Colors.textOnPrimary,
};

// ─── Secondary (Outlined) ───
export const secondary: ViewStyle = {
  ...base,
  backgroundColor: 'transparent',
  borderWidth: 1.5,
  borderColor: Colors.primary,
  paddingHorizontal: Spacing.section,
  paddingVertical: Spacing.compact,
  height: 48,
};

export const secondaryText: TextStyle = {
  ...Typography.bodyM,
  fontFamily: 'Inter_600SemiBold',
  color: Colors.primary,
};

// ─── Destructive ───
export const destructive: ViewStyle = {
  ...base,
  backgroundColor: Colors.danger,
  paddingHorizontal: Spacing.section,
  paddingVertical: Spacing.compact,
  height: 48,
};

export const destructiveText: TextStyle = {
  ...Typography.bodyM,
  fontFamily: 'Inter_600SemiBold',
  color: Colors.textPrimary,
};

// ─── Disabled ───
export const disabled: ViewStyle = {
  ...base,
  backgroundColor: Colors.disabled,
  paddingHorizontal: Spacing.section,
  paddingVertical: Spacing.compact,
  height: 48,
  opacity: 0.5,
};

export const disabledText: TextStyle = {
  ...Typography.bodyM,
  fontFamily: 'Inter_600SemiBold',
  color: Colors.disabledText,
};

// ─── Small / Compact ───
export const small: ViewStyle = {
  ...base,
  backgroundColor: Colors.primary,
  paddingHorizontal: Spacing.standard,
  paddingVertical: Spacing.base,
  height: 36,
  borderRadius: Radius.sm,
};

export const smallText: TextStyle = {
  ...Typography.bodyS,
  fontFamily: 'Inter_600SemiBold',
  color: Colors.textOnPrimary,
};

// ─── Pill / Chip ───
export const pill: ViewStyle = {
  ...base,
  backgroundColor: Colors.surfaceAccent,
  paddingHorizontal: Spacing.standard,
  paddingVertical: Spacing.micro,
  borderRadius: Radius.pill,
  height: 32,
};

export const pillText: TextStyle = {
  ...Typography.bodyS,
  color: Colors.textSecondary,
};

export const pillActive: ViewStyle = {
  ...pill,
  backgroundColor: Colors.primary,
};

export const pillActiveText: TextStyle = {
  ...pillText,
  color: Colors.textOnPrimary,
};

// ─── Icon Button ───
export const icon: ViewStyle = {
  alignItems: 'center',
  justifyContent: 'center',
  width: 44,
  height: 44,
  borderRadius: Radius.pill,
};

// ─── FAB (Record Ride center button) ───
export const fab: ViewStyle = {
  alignItems: 'center',
  justifyContent: 'center',
  width: 56,
  height: 56,
  borderRadius: 28,
  backgroundColor: Colors.primary,
};
```

### inputs.ts

```ts
// src/styles/inputs.ts

import { ViewStyle, TextStyle } from 'react-native';
import * as Colors from './colors';
import * as Typography from './typography';
import * as Radius from './radius';
import * as Spacing from './spacing';

// ─── Standard Text Input ───
export const container: ViewStyle = {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: Colors.surfaceBase,
  borderWidth: 1,
  borderColor: Colors.borderSubtle,
  borderRadius: Radius.md,
  paddingHorizontal: Spacing.standard,
  height: 48,
  gap: Spacing.compact,
};

export const containerFocused: ViewStyle = {
  ...container,
  borderColor: Colors.primary,
};

export const containerError: ViewStyle = {
  ...container,
  borderColor: Colors.danger,
};

export const text: TextStyle = {
  ...Typography.bodyM,
  color: Colors.textPrimary,
  flex: 1,
};

export const placeholder: TextStyle = {
  color: Colors.textMuted,
};

export const errorText: TextStyle = {
  ...Typography.bodyS,
  color: Colors.danger,
  marginTop: Spacing.micro,
};

// ─── Search Bar ───
export const searchContainer: ViewStyle = {
  ...container,
  backgroundColor: Colors.surfaceAccent,
  borderWidth: 0,
  borderRadius: Radius.pill,
  height: 44,
};

export const searchText: TextStyle = {
  ...Typography.bodyM,
  color: Colors.textPrimary,
  flex: 1,
};

// ─── Textarea ───
export const textarea: ViewStyle = {
  backgroundColor: Colors.surfaceBase,
  borderWidth: 1,
  borderColor: Colors.borderSubtle,
  borderRadius: Radius.md,
  padding: Spacing.standard,
  minHeight: 120,
};

export const textareaText: TextStyle = {
  ...Typography.bodyM,
  color: Colors.textPrimary,
  textAlignVertical: 'top',
};
```

### cards.ts

```ts
// src/styles/cards.ts

import { ViewStyle } from 'react-native';
import * as Colors from './colors';
import * as Radius from './radius';
import * as Spacing from './spacing';
import * as Shadows from './shadows';

// ─── Base Card ───
export const base: ViewStyle = {
  backgroundColor: Colors.surfaceBase,
  borderRadius: Radius.lg,
  borderWidth: 1,
  borderColor: Colors.borderSubtle,
  ...Spacing.cardPadding,
};

// ─── Elevated Card ───
export const elevated: ViewStyle = {
  ...base,
  backgroundColor: Colors.surfaceElevated,
  ...Shadows.md,
};

// ─── Flat Card (no border, no shadow) ───
export const flat: ViewStyle = {
  backgroundColor: Colors.surfaceBase,
  borderRadius: Radius.lg,
  ...Spacing.cardPadding,
};

// ─── Route Card (in Library / Explore) ───
export const routeCard: ViewStyle = {
  ...base,
  ...Spacing.compactCardPadding,
  gap: Spacing.compact,
};

// ─── Blog Post Card (in Feed) ───
export const blogCard: ViewStyle = {
  ...base,
  padding: 0,
  overflow: 'hidden',
};

export const blogCardBody: ViewStyle = {
  ...Spacing.cardPadding,
  gap: Spacing.base,
};

// ─── Stats Card (Ride Detail) ───
export const statsCard: ViewStyle = {
  ...base,
  backgroundColor: Colors.surfaceAccent,
  flexDirection: 'row',
  flexWrap: 'wrap',
};

// ─── Chat Bubble (Sent) ───
export const chatBubbleSent: ViewStyle = {
  backgroundColor: Colors.primary,
  borderRadius: Radius.lg,
  borderBottomRightRadius: Radius.micro || 4,
  paddingHorizontal: Spacing.standard,
  paddingVertical: Spacing.compact,
  maxWidth: '75%',
  alignSelf: 'flex-end',
};

// ─── Chat Bubble (Received) ───
export const chatBubbleReceived: ViewStyle = {
  backgroundColor: Colors.surfaceAccent,
  borderRadius: Radius.lg,
  borderBottomLeftRadius: Radius.micro || 4,
  paddingHorizontal: Spacing.standard,
  paddingVertical: Spacing.compact,
  maxWidth: '75%',
  alignSelf: 'flex-start',
};
```

### badges.ts

```ts
// src/styles/badges.ts

import { ViewStyle, TextStyle } from 'react-native';
import * as Colors from './colors';
import * as Typography from './typography';
import * as Radius from './radius';
import * as Spacing from './spacing';

// ─── Status Badge (Active, Upcoming, Completed) ───
export const statusBase: ViewStyle = {
  paddingHorizontal: Spacing.compact,
  paddingVertical: Spacing.micro,
  borderRadius: Radius.pill,
  alignSelf: 'flex-start',
};

export const statusText: TextStyle = {
  ...Typography.label,
  fontSize: 11,
};

export const active: ViewStyle = {
  ...statusBase,
  backgroundColor: Colors.primary + '20',
};

export const activeText: TextStyle = {
  ...statusText,
  color: Colors.primary,
};

export const warning: ViewStyle = {
  ...statusBase,
  backgroundColor: Colors.warning + '20',
};

export const warningText: TextStyle = {
  ...statusText,
  color: Colors.warning,
};

export const dangerBadge: ViewStyle = {
  ...statusBase,
  backgroundColor: Colors.danger + '20',
};

export const dangerText: TextStyle = {
  ...statusText,
  color: Colors.danger,
};

// ─── Notification Count Badge ───
export const notificationDot: ViewStyle = {
  backgroundColor: Colors.danger,
  width: 20,
  height: 20,
  borderRadius: 10,
  alignItems: 'center',
  justifyContent: 'center',
  position: 'absolute',
  top: -4,
  right: -4,
};

export const notificationDotText: TextStyle = {
  fontFamily: 'Inter_700Bold',
  fontSize: 11,
  color: Colors.textPrimary,
};

// ─── Privacy Badge ───
export const privacy: ViewStyle = {
  ...statusBase,
  backgroundColor: Colors.surfaceAccent,
};

export const privacyText: TextStyle = {
  ...statusText,
  color: Colors.textMuted,
};

// ─── Achievement Badge ───
export const achievement: ViewStyle = {
  width: 56,
  height: 56,
  borderRadius: 28,
  backgroundColor: Colors.surfaceAccent,
  borderWidth: 2,
  borderColor: Colors.primary,
  alignItems: 'center',
  justifyContent: 'center',
};
```

### navigation.ts

```ts
// src/styles/navigation.ts

import { ViewStyle, TextStyle } from 'react-native';
import * as Colors from './colors';
import * as Typography from './typography';
import * as Shadows from './shadows';
import * as Spacing from './spacing';

// ─── Bottom Tab Bar ───
export const tabBar: ViewStyle = {
  backgroundColor: Colors.surfaceBase,
  borderTopWidth: 1,
  borderTopColor: Colors.borderSubtle,
  height: 84,
  paddingBottom: Spacing.section,
  paddingTop: Spacing.base,
};

export const tabBarLabel: TextStyle = {
  ...Typography.label,
  fontSize: 10,
  textTransform: 'none',
};

export const tabBarActiveColor = Colors.primary;
export const tabBarInactiveColor = Colors.textMuted;

// ─── FAB Specs (center Record button in tab bar) ───
// Dimensions: 56x56, circular
// Color: Electric Green (#00E676)
// Elevation: elevated shadow for visual hierarchy
// Action: triggers "Record Ride" flow
export const fabSize = 56;

// ─── Top Navigation Bar ───
export const topBar: ViewStyle = {
  backgroundColor: Colors.appBackground,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingHorizontal: Spacing.screenHorizontal,
  height: 56,
  borderBottomWidth: 0,
};

export const topBarTitle: TextStyle = {
  ...Typography.headingS,
  color: Colors.textPrimary,
};

// ─── Top Tab Bar (Material Top Tabs) ───
export const topTabBar: ViewStyle = {
  backgroundColor: Colors.appBackground,
  elevation: 0,
  shadowOpacity: 0,
  borderBottomWidth: 1,
  borderBottomColor: Colors.borderSubtle,
};

export const topTabIndicator: ViewStyle = {
  backgroundColor: Colors.primary,
  height: 3,
  borderRadius: 1.5,
};

export const topTabLabel: TextStyle = {
  ...Typography.label,
  textTransform: 'none',
  fontSize: 14,
};
```

---

## How to Use in Components

Every component follows this exact pattern. The global tokens supply values; the local `StyleSheet.create()` assembles them for the specific component.

```tsx
// src/screens/RideDetailScreen.tsx

import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors, Typography, Spacing, Cards, Shadows } from '@/styles';

const RideDetailScreen = () => {
  return (
    <ScrollView style={styles.screen}>
      {/* Map area */}
      <View style={styles.mapContainer}>{/* MapView here */}</View>

      {/* Stats grid */}
      <View style={styles.statsCard}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>24.5</Text>
          <Text style={styles.statLabel}>KM</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>04:22:11</Text>
          <Text style={styles.statLabel}>DURATION</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  mapContainer: {
    height: 280,
    backgroundColor: Colors.surfaceBase,
  },
  statsCard: {
    ...Cards.statsCard,
    marginHorizontal: Spacing.screenHorizontal,
    marginTop: Spacing.standard,
  },
  statItem: {
    width: '50%',
    alignItems: 'center',
    paddingVertical: Spacing.compact,
  },
  statValue: {
    ...Typography.statsLarge,
  },
  statLabel: {
    ...Typography.statsUnit,
  },
});

export default RideDetailScreen;
```

---

## Import Path Setup

Configure `tsconfig.json` so `@/styles` resolves to `src/styles`:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

And in `babel.config.js` with `babel-plugin-module-resolver`:

```js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          alias: {
            '@': './src',
          },
        },
      ],
    ],
  };
};
```

---

## Rules for the AI / Chatbot

When generating or modifying any component in this project, you must follow these rules:

1. **Never use raw color hex values in components.** Always use `Colors.xxx`.
2. **Never use raw font sizes or line heights.** Always spread a `Typography.xxx` preset.
3. **Never use raw numeric spacing.** Always use `Spacing.xxx`.
4. **Never use raw border radius values.** Always use `Radius.xxx`.
5. **Never share a `StyleSheet` across components.** Each component owns its styles.
6. **Always import from `@/styles`.** One import, one path, every time.
7. **Compose complex styles by spreading simpler tokens.** Example: `{ ...Cards.base, ...Shadows.md, marginHorizontal: Spacing.screenHorizontal }`.
8. **Button styles come from `Buttons.xxx`.** Never redefine button padding, radius, or colors inline.
9. **Input styles come from `Inputs.xxx`.** Never redefine input borders, heights, or colors inline.
10. **When adding a new token**, add it to the appropriate file in `src/styles/` and re-export from `index.ts`. Never create a new style file outside this folder.
