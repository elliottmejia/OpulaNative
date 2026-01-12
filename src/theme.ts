import { StyleSheet } from 'react-native';

// Color utility functions

export const colors = {
  // Brand colors
  opulaGold: '#B8860B',
  opulaBlue: '#0B2545',
  opulaBg: '#F8F8F8',
  opulaCard: '#15345b',
  
  // Dark theme colors
  opulaDark900: '#050A14',
  opulaDark800: '#000b1c',
  opulaDark700: '#0D1625',
  opulaDark600: '#181f2d',
  opulaDark500: '#172237',
  
  // General colors
  white: '#FFFFFF',
  black: '#000000',
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray300: '#D1D5DB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray600: '#4B5563',
  gray700: '#374151',
  gray800: '#1F2937',
  gray900: '#111827',
  
  // Status colors
  red600: '#DC2626',
  green600: '#16A34A',
};

export type ThemeType = 'light' | 'dark' | 'blue';

export interface Theme {
  name: ThemeType;
  colors: {
    background: string;
    backgroundSecondary: string;
    card: string;
    text: string;
    textSecondary: string;
    textMuted: string;
    border: string;
    primary: string;
    accent: string;
    headerBg: string;
    navBg: string;
  };
}

export const themes: Record<ThemeType, Theme> = {
  light: {
    name: 'light',
    colors: {
      background: colors.opulaBg,
      backgroundSecondary: colors.white,
      card: colors.white,
      text: colors.opulaBlue,
      textSecondary: colors.gray700,
      textMuted: colors.gray500,
      border: colors.gray200,
      primary: colors.opulaBlue,
      accent: colors.opulaGold,
      headerBg: colors.white,
      navBg: colors.white,
    },
  },
  dark: {
    name: 'dark',
    colors: {
      background: colors.opulaDark800,
      backgroundSecondary: colors.opulaDark900,
      card: colors.opulaDark600,
      text: colors.gray100,
      textSecondary: colors.gray300,
      textMuted: colors.gray400,
      border: colors.opulaDark500,
      primary: colors.opulaGold,
      accent: colors.opulaGold,
      headerBg: colors.opulaDark900,
      navBg: colors.opulaDark900,
    },
  },
  blue: {
    name: 'blue',
    colors: {
      background: colors.opulaBlue,
      backgroundSecondary: colors.opulaBlue,
      card: colors.opulaCard,
      text: colors.white,
      textSecondary: colors.gray200,
      textMuted: colors.gray300,
      border: 'rgba(255, 255, 255, 0.1)',
      primary: colors.opulaGold,
      accent: colors.opulaGold,
      headerBg: colors.opulaBlue,
      navBg: colors.opulaBlue,
    },
  },
};

export const typography = {
  fontFamily: {
    sans: undefined, // Use system font
    serif: 'Tinos_400Regular',
    serifItalic: 'Tinos_400Regular_Italic',
    serifBold: 'Tinos_700Bold',
  },
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
    '6xl': 60,
    '7xl': 72,
    '8xl': 96,
  },
  fontWeight: {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
    widest: 2,
  },
};

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
};

export const borderRadius = {
  none: 0,
  sm: 4,
  base: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
  full: 9999,
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const createThemedStyles = (theme: Theme) => StyleSheet.create({
  // Container styles
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  screenContainer: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  
  // Card styles
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: borderRadius.lg,
    ...shadows.md,
  },
  
  // Text styles
  heading: {
    fontSize: typography.fontSize.xl,
    color: theme.colors.text,
    fontFamily: typography.fontFamily.serifBold,
  },
  subheading: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: theme.colors.text,
  },
  body: {
    fontSize: typography.fontSize.base,
    color: theme.colors.text,
  },
  bodySecondary: {
    fontSize: typography.fontSize.base,
    color: theme.colors.textSecondary,
  },
  caption: {
    fontSize: typography.fontSize.sm,
    color: theme.colors.textMuted,
  },
  
  // Button styles
  buttonPrimary: {
    backgroundColor: theme.colors.accent,
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[6],
    borderRadius: borderRadius.lg,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  buttonSecondary: {
    backgroundColor: theme.colors.primary,
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[6],
    borderRadius: borderRadius.lg,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  buttonText: {
    color: colors.white,
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
  },
  
  // Header styles
  header: {
    backgroundColor: theme.colors.headerBg,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
  },
  
  // Navigation styles
  bottomNav: {
    backgroundColor: theme.colors.navBg,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    flexDirection: 'row' as const,
    justifyContent: 'space-around' as const,
    alignItems: 'center' as const,
    paddingVertical: spacing[2],
    paddingBottom: spacing[6],
  },
});
