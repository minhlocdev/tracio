import type { TextStyle } from 'react-native';

import * as Colors from './colors';

const regular = 'Inter_400Regular';
const semiBold = 'Inter_600SemiBold';
const bold = 'Inter_700Bold';
const extraBold = 'Inter_800ExtraBold';

export const display: TextStyle = {
  fontFamily: extraBold,
  fontSize: 34,
  lineHeight: 40,
  color: Colors.textPrimary,
};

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

export const label: TextStyle = {
  fontFamily: semiBold,
  fontSize: 12,
  lineHeight: 16,
  color: Colors.textSecondary,
  textTransform: 'uppercase',
  letterSpacing: 0.8,
};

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

export const link: TextStyle = {
  fontFamily: semiBold,
  fontSize: 15,
  lineHeight: 22,
  color: Colors.primary,
};

export const timestamp: TextStyle = {
  fontFamily: regular,
  fontSize: 12,
  lineHeight: 16,
  color: Colors.textMuted,
};
