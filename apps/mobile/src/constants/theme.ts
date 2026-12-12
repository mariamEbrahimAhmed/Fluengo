/**
 * Fluengo design tokens, from the "Foundations" page of the Fluengo App UI Figma file.
 * DEFINED IN THREE FILES. Any change here must be made in all three, in the same change:
 *   apps/mobile/src/constants/theme.ts, apps/mobile/src/global.css, apps/web/src/app/globals.css
 * See "Design tokens" in the root CLAUDE.md.
 */

import { Platform, type TextStyle } from 'react-native';

export const Colors = {
  light: {
    bgCanvas: '#FFFDFA',
    bgSurface: '#FFFFFF',
    bgSubtle: '#ECE9FE',
    bgTrack: '#E4E0F7',
    border: '#EEE9E2',
    textPrimary: '#26234A',
    textSecondary: '#4A4770',
    textTertiary: '#6B6890',
    textAccent: '#5A4BD1',
    textOnPrimary: '#FFFFFF',
    textDanger: '#C2493F',
    actionPrimary: '#5A4BD1',
    actionInverse: '#000000',
    iconDefault: '#6B6890',
    iconActive: '#5A4BD1',
    iconSystem: '#000000',
  },
  dark: {
    bgCanvas: '#121019',
    bgSurface: '#1D1A2B',
    bgSubtle: '#2A2545',
    bgTrack: '#2A2545',
    border: '#302C45',
    textPrimary: '#F2F0FB',
    textSecondary: '#C9C6E0',
    textTertiary: '#A6A2C4',
    textAccent: '#A497FF',
    textOnPrimary: '#FFFFFF',
    textDanger: '#F07A70',
    actionPrimary: '#6B5CE7',
    actionInverse: '#000000',
    iconDefault: '#A6A2C4',
    iconActive: '#A497FF',
    iconSystem: '#F2F0FB',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

/** Review rating colours: the same in light and dark mode. */
export const RatingColors = {
  again: '#F2837B',
  hard: '#F5B83D',
  good: '#5CC8A8',
  easy: '#B0A5FA',
} as const;

/**
 * DM Sans, one family name per weight (loaded in `src/app/_layout.tsx`).
 * Android ignores `fontWeight` on custom fonts, so pick the weight with the family.
 */
export const Fonts = {
  regular: 'DMSans_400Regular',
  medium: 'DMSans_500Medium',
  semiBold: 'DMSans_600SemiBold',
  bold: 'DMSans_700Bold',
  mono: Platform.select({ ios: 'ui-monospace', web: 'monospace', default: 'monospace' }),
} as const;

/** `lineHeight` and `letterSpacing` are ratios of the font size, as in Figma (1.2 = 120%, -0.01 = -1%). */
const type = (
  fontFamily: string,
  fontSize: number,
  lineHeight: number,
  letterSpacing = 0,
): TextStyle => ({
  fontFamily,
  fontSize,
  lineHeight: Math.round(fontSize * lineHeight),
  letterSpacing: fontSize * letterSpacing,
});

/** Type scale. Sizes are for a 360 pt wide screen. */
export const Typography = {
  wordmark: type(Fonts.regular, 46, 1.1, -0.01),
  reviewWord: type(Fonts.bold, 40, 1.2, -0.01),
  displayLarge: type(Fonts.bold, 36, 1.15, -0.01),
  titleLarge: type(Fonts.bold, 32, 1.15, -0.01),
  titleH2Semibold: type(Fonts.semiBold, 28, 1.2, -0.01),
  titleH1: type(Fonts.bold, 26, 1.2, -0.01),
  readerText: type(Fonts.regular, 25, 1.45, -0.01),
  titleH2: type(Fonts.bold, 20, 1.2),
  titleH3: type(Fonts.semiBold, 16, 1.25),
  bodyLarge: type(Fonts.regular, 16, 1.4),
  statusTime: type(Fonts.semiBold, 15, 1.2),
  bodyMedium: type(Fonts.medium, 15, 1.35),
  bodyDefault: type(Fonts.regular, 14, 1.4),
  bodyStrong: type(Fonts.semiBold, 14, 1.4),
  bodyBold: type(Fonts.bold, 14, 1.35),
  captionDefault: type(Fonts.regular, 12, 1.35),
  captionStrong: type(Fonts.semiBold, 12, 1.35),
  captionBold: type(Fonts.bold, 12, 1.35),
  labelTab: type(Fonts.medium, 11, 1.2),
} as const;

export type TypographyVariant = keyof typeof Typography;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;

/** Spacing scale, keyed by its value in pt (`Spacing[16]`). */
export const Spacing = {
  4: 4,
  8: 8,
  12: 12,
  16: 16,
  20: 20,
  24: 24,
} as const;

export const Shadows = {
  /** y 3 · blur 10 · #26234A at 7% */
  card: { boxShadow: '0px 3px 10px rgba(38, 35, 74, 0.07)' },
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
