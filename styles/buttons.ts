import type { TextStyle, ViewStyle } from 'react-native';

import * as Colors from './colors';
import * as Radius from './radius';
import * as Spacing from './spacing';
import * as Typography from './typography';

const base: ViewStyle = {
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: Radius.md,
  flexDirection: 'row',
  gap: Spacing.base,
};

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

export const icon: ViewStyle = {
  alignItems: 'center',
  justifyContent: 'center',
  width: 44,
  height: 44,
  borderRadius: Radius.pill,
};

export const fab: ViewStyle = {
  alignItems: 'center',
  justifyContent: 'center',
  width: 56,
  height: 56,
  borderRadius: 28,
  backgroundColor: Colors.primary,
};
