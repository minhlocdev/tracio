import type { TextStyle, ViewStyle } from 'react-native';

import * as Colors from './colors';
import * as Radius from './radius';
import * as Spacing from './spacing';
import * as Typography from './typography';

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
