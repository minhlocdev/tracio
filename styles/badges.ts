import type { TextStyle, ViewStyle } from 'react-native';

import * as Colors from './colors';
import * as Radius from './radius';
import * as Spacing from './spacing';
import * as Typography from './typography';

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
  backgroundColor: `${Colors.primary}20`,
};

export const activeText: TextStyle = {
  ...statusText,
  color: Colors.primary,
};

export const warning: ViewStyle = {
  ...statusBase,
  backgroundColor: `${Colors.warning}20`,
};

export const warningText: TextStyle = {
  ...statusText,
  color: Colors.warning,
};

export const dangerBadge: ViewStyle = {
  ...statusBase,
  backgroundColor: `${Colors.danger}20`,
};

export const dangerText: TextStyle = {
  ...statusText,
  color: Colors.danger,
};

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

export const privacy: ViewStyle = {
  ...statusBase,
  backgroundColor: Colors.surfaceAccent,
};

export const privacyText: TextStyle = {
  ...statusText,
  color: Colors.textMuted,
};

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
