/**
 * OMADCoach Design Tokens — Swiss Railway Timetable (`SBB Fahrplan-Taktik`).
 *
 * Dual-polarity system:
 * - Daylight Bahnsteig (Light): Warm schedule stock (#F7F6EC), hairline ink dividers,
 *   committed Midnight Railway header rail (#14191F).
 * - Night Express (Dark): Deep tunnel slate (#080B10), lifted platform card (#161E29),
 *   cell elevation (#222D3D), committed midnight navy rail header (#203048).
 *
 * Semantic signals:
 * - Signal Red (`ember`): strictly rationed for live active clock cuts, active window, active sets.
 * - Track Cobalt (`accent`): focus, primary navigation, workout progression.
 * - Clearance Green (`plan`/`positive`): completed fast, target met, adherence.
 */

import { Platform, StyleSheet, type TextStyle } from 'react-native';
import '@/global.css';

export type ThemePalette = {
  bg: string;
  surface: string;
  surfaceElevated: string;
  well: string;
  line: string;
  lineStrong: string;

  text: string;
  textDim: string;
  textFaint: string;

  accent: string;
  accentDim: string;
  accentWash: string;
  onAccent: string;

  ember: string;
  emberWash: string;
  onEmber: string;

  hydro: string;
  hydroWash: string;
  body: string;
  bodyWash: string;
  plan: string;
  planWash: string;
  gold: string;
  goldWash: string;

  positive: string;
  negative: string;

  heroFill: string;
  onHero: string;
  heroTrack: string;

  railFill: string;
  onRail: string;
  onRailDim: string;
  railTrack: string;
  railLine: string;

  dialTrack: string;
};

export const PhaseColors = {
  sugarDrop: '#E5A024',
  fatBurn: '#D92B1E',
  ketosis: '#1B5E99',
  autophagy: '#0E7490',
  deepFast: '#1F7A4D',
} as const;

const dark: ThemePalette = {
  bg: '#080B10',
  surface: '#161E29',
  surfaceElevated: '#222D3D',
  well: '#1C2533',
  line: 'rgba(244, 243, 238, 0.17)',
  lineStrong: 'rgba(244, 243, 238, 0.30)',

  text: '#F4F3EE',
  textDim: '#B2B8C2',
  textFaint: '#99A3B2',

  accent: '#4D9BE6',
  accentDim: '#3178B8',
  accentWash: 'rgba(77, 155, 230, 0.14)',
  onAccent: '#0B1016',

  ember: '#F04438',
  emberWash: 'rgba(240, 68, 56, 0.15)',
  onEmber: '#FFFFFF',

  hydro: '#38BDF8',
  hydroWash: 'rgba(56, 189, 248, 0.14)',
  body: '#7C96E8',
  bodyWash: 'rgba(124, 150, 232, 0.14)',
  plan: '#36B37E',
  planWash: 'rgba(54, 179, 126, 0.14)',
  gold: '#E5A024',
  goldWash: 'rgba(229, 160, 36, 0.14)',

  positive: '#36B37E',
  negative: '#F04438',

  heroFill: '#161E29',
  onHero: '#F4F3EE',
  heroTrack: 'rgba(244, 243, 238, 0.18)',

  railFill: '#203048',
  onRail: '#F4F3EE',
  onRailDim: '#C9D3DF',
  railTrack: 'rgba(244, 243, 238, 0.20)',
  railLine: 'rgba(196, 218, 248, 0.24)',

  dialTrack: 'rgba(244, 243, 238, 0.14)',
};

const light: ThemePalette = {
  bg: '#F7F6EC',
  surface: '#FFFFFF',
  surfaceElevated: '#ECEAE2',
  well: '#E6E3DA',
  line: 'rgba(20, 25, 31, 0.14)',
  lineStrong: 'rgba(20, 25, 31, 0.28)',

  text: '#141619',
  textDim: '#434850',
  textFaint: '#5E646E',

  accent: '#1B5E99',
  accentDim: '#144875',
  accentWash: 'rgba(27, 94, 153, 0.10)',
  onAccent: '#FFFFFF',

  ember: '#D92B1E',
  emberWash: 'rgba(217, 43, 30, 0.10)',
  onEmber: '#FFFFFF',

  hydro: '#0E7490',
  hydroWash: 'rgba(14, 116, 144, 0.10)',
  body: '#2C4D8C',
  bodyWash: 'rgba(44, 77, 140, 0.10)',
  plan: '#1F7A4D',
  planWash: 'rgba(31, 122, 77, 0.10)',
  gold: '#B4690E',
  goldWash: 'rgba(180, 105, 14, 0.10)',

  positive: '#1F7A4D',
  negative: '#D92B1E',

  heroFill: '#FFFFFF',
  onHero: '#141619',
  heroTrack: 'rgba(20, 25, 31, 0.12)',

  railFill: '#14191F',
  onRail: '#F4F3EE',
  onRailDim: '#DCE0D8',
  railTrack: 'rgba(244, 243, 238, 0.18)',
  railLine: 'rgba(244, 243, 238, 0.16)',

  dialTrack: 'rgba(20, 25, 31, 0.12)',
};

export const Colors = { light, dark };

const DISPLAY_BOLD = Platform.select({
  web: "'Archivo-Bold', -apple-system, BlinkMacSystemFont, sans-serif",
  default: 'Archivo-Bold',
});

const DISPLAY_SEMI = Platform.select({
  web: "'Archivo-SemiBold', -apple-system, BlinkMacSystemFont, sans-serif",
  default: 'Archivo-SemiBold',
});

const UI_BODY = Platform.select({
  web: "'HankenGrotesk-Regular', -apple-system, BlinkMacSystemFont, sans-serif",
  default: 'System',
});

const UI_MEDIUM = Platform.select({
  web: "'HankenGrotesk-Medium', -apple-system, BlinkMacSystemFont, sans-serif",
  default: 'System',
});

const UI_SEMI = Platform.select({
  web: "'HankenGrotesk-SemiBold', -apple-system, BlinkMacSystemFont, sans-serif",
  default: 'System',
});

const CLOCK_MONO = Platform.select({
  web: "'JetBrainsMono-Medium', ui-monospace, SFMono-Regular, monospace",
  default: 'JetBrainsMono-Medium',
});

export const Font = {
  display: DISPLAY_BOLD,
  displaySemi: DISPLAY_SEMI,
  body: UI_BODY,
  bodyMedium: UI_MEDIUM,
  bodySemi: UI_SEMI,
  sans: UI_BODY,
  mono: CLOCK_MONO,
} as const;

export const Type: Record<
  | 'hero'
  | 'display'
  | 'title'
  | 'heading'
  | 'subheading'
  | 'body'
  | 'bodyMedium'
  | 'small'
  | 'eyebrow'
  | 'data'
  | 'clock',
  TextStyle
> = {
  hero: {
    fontFamily: DISPLAY_BOLD,
    fontSize: 40,
    lineHeight: 44,
    letterSpacing: -1.1,
    fontVariant: ['tabular-nums'],
  },
  display: {
    fontFamily: DISPLAY_BOLD,
    fontSize: 28,
    lineHeight: 33,
    letterSpacing: -0.6,
  },
  title: {
    fontFamily: DISPLAY_SEMI,
    fontSize: 22,
    lineHeight: 27,
    letterSpacing: -0.35,
  },
  heading: {
    fontFamily: DISPLAY_SEMI,
    fontSize: 17,
    lineHeight: 22,
    letterSpacing: -0.2,
  },
  subheading: {
    fontFamily: UI_SEMI,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: Platform.OS === 'web' ? undefined : '600',
    letterSpacing: -0.1,
  },
  body: {
    fontFamily: UI_BODY,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '400',
  },
  bodyMedium: {
    fontFamily: UI_MEDIUM,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: Platform.OS === 'web' ? undefined : '500',
  },
  small: {
    fontFamily: UI_BODY,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400',
  },
  eyebrow: {
    fontFamily: UI_SEMI,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: Platform.OS === 'web' ? undefined : '600',
    letterSpacing: 0.2,
  },
  data: {
    fontFamily: UI_SEMI,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: Platform.OS === 'web' ? undefined : '600',
    fontVariant: ['tabular-nums'],
  },
  clock: {
    fontFamily: CLOCK_MONO,
    fontSize: 13,
    lineHeight: 18,
    fontVariant: ['tabular-nums'],
  },
};

export const Space = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  section: 40,
  hero: 48,
} as const;

export const Radius = {
  xs: 2,
  sm: 3,
  md: 4,
  lg: 6,
  xl: 8,
  pill: 999,
  full: 999,
} as const;

/** Architectural 1px hairline separation; no soft drop-shadow fuzz on timetable plates. */
export const Shadow = {
  card: {},
  lifted: Platform.select({
    web: { boxShadow: '0 4px 16px rgba(14, 17, 21, 0.18)' } as any,
    default: {
      shadowColor: '#0E1115',
      shadowOpacity: 0.14,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 4 },
      elevation: 3,
    },
  }),
};

export const Motion = {
  enter: 120,
  fast: 100,
  base: 160,
  stagger: 0,
  press: 100,
  pressScale: 0.98,
} as const;

export const MaxContentWidth = 500;
export const MaxWideWidth = 680;
export const Breakpoint = { wide: 960 } as const;

export const TabBarClearance = 24;

export const Fonts = Platform.select({
  ios: { sans: 'system-ui', serif: 'ui-serif', rounded: 'ui-rounded', mono: 'JetBrainsMono-Medium' },
  default: { sans: 'normal', serif: 'serif', rounded: 'normal', mono: 'JetBrainsMono-Medium' },
  web: {
    sans: "'HankenGrotesk-Regular', -apple-system, BlinkMacSystemFont, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'HankenGrotesk-Regular', -apple-system, BlinkMacSystemFont, sans-serif",
    mono: "'JetBrainsMono-Medium', ui-monospace, SFMono-Regular, monospace",
  },
});

export const Hairline = StyleSheet.hairlineWidth;
