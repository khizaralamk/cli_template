# Project Architecture & Coding Guidelines

## 📋 Table of Contents
- [Directory Structure](#directory-structure)
- [Separation of Concerns](#separation-of-concerns)
- [Clean Code Principles](#clean-code-principles)
- [Clean Architecture](#clean-architecture)
- [State Management](#state-management)
- [File Naming Conventions](#file-naming-conventions)
- [Import Organization](#import-organization)
- [Component Structure](#component-structure)
- [Styling Guidelines](#styling-guidelines)

---

## 📁 Directory Structure

### Root Source Structure
```
src/
├── assets/              # Images, fonts, and other static files
├── components/          # Reusable UI components
├── constants/           # Global constants organized by screen/feature
│   ├── sizings/        # Global sizing constants (fonts, borders, etc.)
│   ├── styles/         # Global style constants (colors, themes, etc.)
│   └── [screen-name]/  # Screen-specific constants
├── hooks/              # Custom React hooks organized by screen/feature
│   └── [screen-name]/  # Screen-specific hooks
├── navigation/         # Navigation configuration and routes
├── screens/            # Screen components (only UI, no business logic)
│   └── [screen-name]/  # Each screen in its own folder
├── state/              # Global state management
│   ├── zustand/        # Zustand stores (for lightweight global state)
│   └── context/        # React Context providers (for dependency injection)
├── styles/             # Style files organized by screen/feature
│   └── [screen-name]/  # Screen-specific styles
├── types/              # TypeScript type definitions
└── utils/              # Utility functions and helpers
```

### Screen-Level Structure
Each screen should follow this pattern:
```
screens/
└── splash/
    └── SplashScreen.tsx            # Main component (UI only)

hooks/
└── splash/
    └── useSplashNavigation.ts      # Custom hook for business logic

styles/
└── splash/
    └── splash.styles.ts            # StyleSheet definitions

constants/
└── splash/
    └── splash.constants.ts         # Screen-specific constants
```

**Note**: No `index.ts` barrel exports - use direct file imports to keep it simple and clear.

---

## 🎯 Separation of Concerns

### 1. **Components (Presentation Layer)**
- **Purpose**: Render UI only
- **Should NOT contain**:
  - Business logic
  - API calls
  - Complex state management
  - Direct navigation logic
- **Should contain**:
  - JSX/TSX markup
  - Props handling
  - Event handler calls

**Example**:
```typescript
// ✅ GOOD
const SplashScreen = () => {
  useSplashNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.text}>Splash Screen</Text>
      </View>
    </SafeAreaView>
  );
};

// ❌ BAD
const SplashScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
    setTimeout(() => {
      navigation.navigate('Home');
    }, 2000);
  }, []);

  return <View><Text>Splash</Text></View>;
};
```

### 2. **Hooks (Business Logic Layer)**
- **Purpose**: Handle business logic, side effects, and state
- **Should contain**:
  - useEffect for side effects
  - API calls
  - State management
  - Event handlers
  - Data transformations
- **Naming**: Always prefix with `use` (e.g., `useSplashNavigation`)

**Example**:
```typescript
// ✅ GOOD - Separated hook
export const useSplashNavigation = () => {
  const navigation = useNavigation<Navigation>();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('FirstScreenForOnboarding');
    }, SPLASH_DURATION);

    return () => clearTimeout(timer);
  }, [navigation]);
};
```

### 3. **Styles (Presentation Layer)**
- **Purpose**: All visual styling
- **Should use**: Theme constants for colors, sizing, fonts
- **File naming**: `[screen-name].styles.ts`

**Example**:
```typescript
// ✅ GOOD
import { COLORS } from '../../constants/styles/COLORS';
import { SIZINGS } from '../../constants/sizings/SIZINGS';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.colors.white,
  },
  text: {
    fontSize: SIZINGS.fontSizings.large,
    color: COLORS.colors.gray_900,
  },
});
```

### 4. **Constants (Configuration Layer)**
- **Purpose**: Store reusable constant values
- **Types**:
  - Global constants (colors, fonts, sizes)
  - Screen-specific constants (timeouts, text, etc.)
- **File naming**: `[feature-name].constants.ts`

---

## 🧹 Clean Code Principles

### 1. **Single Responsibility Principle (SRP)**
- Each file/function should have ONE reason to change
- Component = UI rendering
- Hook = Business logic
- Styles = Appearance
- Constants = Configuration

### 2. **High Cohesion**
- Related code stays together
- All navigation logic in one hook
- All styles in one file
- All constants for a feature together

### 3. **Low Coupling**
- Components don't know implementation details
- Use dependency injection (hooks)
- Use direct imports for clarity (`from './hooks/splash/useSplashNavigation'`)

### 4. **DRY (Don't Repeat Yourself)**
- Extract repeated logic into hooks
- Use constants instead of magic numbers/strings
- Create reusable components
- Use direct file imports (no barrel exports)

### 5. **Meaningful Names**
- Components: PascalCase (e.g., `SplashScreen`)
- Hooks: camelCase with `use` prefix (e.g., `useSplashNavigation`)
- Constants: UPPER_SNAKE_CASE (e.g., `SPLASH_DURATION`)
- Styles: camelCase (e.g., `container`, `primaryButton`)

---

## 🏛️ Clean Architecture

### Layer Structure
```
┌─────────────────────────────────┐
│   Presentation Layer            │
│   (Components, Styles)          │
├─────────────────────────────────┤
│   Business Logic Layer          │
│   (Hooks, Utils)                │
├─────────────────────────────────┤
│   Data Layer                    │
│   (API, State, Storage)         │
├─────────────────────────────────┤
│   Configuration Layer           │
│   (Constants, Types)            │
└─────────────────────────────────┘
```

### Dependency Rule
- **Inner layers** (Data, Configuration) should NOT depend on outer layers
- **Outer layers** (Presentation, Business Logic) CAN depend on inner layers
- Use barrel exports for clean imports

---

## 🔄 State Management

### State Directory Structure
```
src/state/
├── zustand/           # Zustand stores for lightweight global state
│   ├── useAuthStore.ts
│   ├── useThemeStore.ts
│   └── useUserStore.ts
└── context/           # React Context for dependency injection
    ├── ThemeContext.tsx
    └── AuthContext.tsx
```

### 1. Local State (useState)
**When to use**: Component-specific state that doesn't need to be shared
```typescript
// Use for component-specific state
const [isLoading, setIsLoading] = useState(false);
const [inputValue, setInputValue] = useState('');
```

### 2. Global State - Zustand (Recommended)
**When to use**: Lightweight global state that needs to be accessed across multiple components
**Location**: `src/state/zustand/`

```typescript
// src/state/zustand/useAuthStore.ts
import { create } from 'zustand';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));

// Usage in component
import { useAuthStore } from '../../state/zustand/useAuthStore';

const MyComponent = () => {
  const { user, login, logout } = useAuthStore();
  // ...
};
```

**Use Zustand for**:
- User authentication state
- Theme preferences
- App settings
- Shopping cart
- UI state (modals, sidebars, etc.)

### 3. Context API
**When to use**: Dependency injection, providing services/configs to component tree
**Location**: `src/state/context/`

```typescript
// src/state/context/ThemeContext.tsx
import React, { createContext, useContext, ReactNode } from 'react';

interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  // Theme logic here
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};
```

**Use Context for**:
- Configuration providers
- Dependency injection
- Wrapping third-party providers

### 4. Server State (React Query/SWR)
**When to use**: Data fetched from APIs
```typescript
// Use for server data
// - API responses
// - Cache management
// - Refetching logic
// - Optimistic updates
```

### State Management Decision Tree
```
Is the state local to one component?
├─ YES → useState
└─ NO → Is it server data?
    ├─ YES → React Query/SWR
    └─ NO → Is it global app state?
        ├─ YES → Zustand (src/state/zustand/)
        └─ NO → Is it for dependency injection?
            └─ YES → Context API (src/state/context/)
```

---

## 📝 File Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase.tsx | `SplashScreen.tsx` |
| Hooks | camelCase.ts | `useSplashNavigation.ts` |
| Styles | camelCase.styles.ts | `splash.styles.ts` |
| Constants | camelCase.constants.ts | `splash.constants.ts` |
| Types | PascalCase.types.ts | `Navigation.types.ts` |
| Utils | camelCase.ts | `formatDate.ts` |

---

## 📦 Import Organization

### Order of Imports
```typescript
// 1. React imports
import React, { useEffect, useState } from 'react';

// 2. React Native imports
import { Text, View, StyleSheet } from 'react-native';

// 3. Third-party libraries
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

// 4. Local imports (types, constants, hooks, styles) - ALWAYS use direct file imports
import { Navigation } from '../../types/Type';
import { useSplashNavigation } from '../../hooks/splash/useSplashNavigation';
import { styles } from '../../styles/splash/splash.styles';
```

### Direct Imports (No Barrel Exports)
Always import directly from the file - no `index.ts` barrel exports:
```typescript
// ✅ GOOD - Direct import
import { useSplashNavigation } from '../../hooks/splash/useSplashNavigation';
import { styles } from '../../styles/splash/splash.styles';

// ❌ BAD - Barrel export (creates unnecessary files)
import { useSplashNavigation } from '../../hooks/splash';
import { styles } from '../../styles/splash';
```

---

## 🧩 Component Structure

### Template for Screen Components
```typescript
// 1. Imports (organized as above)
import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useScreenLogic } from '../../hooks/[screen-name]/useScreenLogic';
import { styles } from '../../styles/[screen-name]/[screen-name].styles';

// 2. Component definition
const ScreenName = () => {
  // 3. Hooks
  useScreenLogic();

  // 4. Render
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.text}>Content</Text>
      </View>
    </SafeAreaView>
  );
};

// 5. Export
export default ScreenName;
```

### Template for Custom Hooks
```typescript
// 1. Imports
import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Navigation } from '../../types/Type';
import { CONSTANT_NAME } from '../../constants/[feature]/[feature].constants';

// 2. Hook definition
export const useHookName = () => {
  // 3. Internal hooks and state
  const navigation = useNavigation<Navigation>();

  // 4. Side effects
  useEffect(() => {
    // Logic here

    // Cleanup
    return () => {
      // Cleanup logic
    };
  }, [dependencies]);

  // 5. Return value (if needed)
  return {
    // Exposed values/functions
  };
};
```

---

## 🎨 Styling Guidelines

### 1. **Always Use Theme Constants**
```typescript
// ✅ GOOD
backgroundColor: COLORS.colors.white,
fontSize: SIZINGS.fontSizings.large,

// ❌ BAD
backgroundColor: '#ffffff',
fontSize: 18,
```

### 2. **Flexbox for Layout**
```typescript
// Always use flex for responsive layouts
container: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
}
```

### 3. **Naming Convention**
```typescript
// Use descriptive, hierarchical names
container: {},      // Root container
content: {},        // Content wrapper
header: {},         // Header section
title: {},          // Title text
subtitle: {},       // Subtitle text
button: {},         // Button
buttonText: {},     // Button text
```

### 4. **Group Related Styles**
```typescript
export const styles = StyleSheet.create({
  // Container styles
  container: {},
  content: {},

  // Text styles
  title: {},
  subtitle: {},
  text: {},

  // Button styles
  button: {},
  buttonText: {},
});
```

---

## ✅ Checklist for New Screens

When creating a new screen, follow this checklist:

- [ ] Create screen component in `src/screens/[screen-name]/`
- [ ] Create custom hooks in `src/hooks/[screen-name]/`
- [ ] Create styles in `src/styles/[screen-name]/`
- [ ] Create constants in `src/constants/[screen-name]/` (if needed)
- [ ] Import theme constants in styles
- [ ] Use direct file imports (no barrel exports)
- [ ] Follow import order convention
- [ ] Use meaningful variable/function names
- [ ] Add TypeScript types for props and state
- [ ] Ensure component has single responsibility
- [ ] Add cleanup functions in useEffect where needed

---

## 🚀 Quick Start Template

Use this template when creating a new screen:

```typescript
// src/screens/[screen-name]/[ScreenName].tsx
import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { use[ScreenName]Logic } from '../../hooks/[screen-name]/use[ScreenName]Logic';
import { styles } from '../../styles/[screen-name]/[screen-name].styles';

const ScreenName = () => {
  use[ScreenName]Logic();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.text}>Screen Name</Text>
      </View>
    </SafeAreaView>
  );
};

export default ScreenName;
```

---

## 📚 References

- [React Native Best Practices](https://reactnative.dev/docs/getting-started)
- [Clean Code by Robert C. Martin](https://www.amazon.com/Clean-Code-Handbook-Software-Craftsmanship/dp/0132350882)
- [Clean Architecture by Robert C. Martin](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [React Hooks Documentation](https://react.dev/reference/react)

---

**Last Updated**: 2025-02-07
**Version**: 1.0.0
