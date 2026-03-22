import type { ViewStyle } from 'react-native';

import * as Colors from './colors';
import * as Radius from './radius';
import * as Shadows from './shadows';
import * as Spacing from './spacing';

export const base: ViewStyle = {
  backgroundColor: Colors.surfaceBase,
  borderRadius: Radius.lg,
  borderWidth: 1,
  borderColor: Colors.borderSubtle,
  ...Spacing.cardPadding,
};

export const elevated: ViewStyle = {
  ...base,
  backgroundColor: Colors.surfaceElevated,
  ...Shadows.md,
};

export const flat: ViewStyle = {
  backgroundColor: Colors.surfaceBase,
  borderRadius: Radius.lg,
  ...Spacing.cardPadding,
};

export const routeCard: ViewStyle = {
  ...base,
  ...Spacing.compactCardPadding,
  gap: Spacing.compact,
};

export const blogCard: ViewStyle = {
  ...base,
  padding: 0,
  overflow: 'hidden',
};

export const blogCardBody: ViewStyle = {
  ...Spacing.cardPadding,
  gap: Spacing.base,
};

export const statsCard: ViewStyle = {
  ...base,
  backgroundColor: Colors.surfaceAccent,
  flexDirection: 'row',
  flexWrap: 'wrap',
};

export const chatBubbleSent: ViewStyle = {
  backgroundColor: Colors.primary,
  borderRadius: Radius.lg,
  borderBottomRightRadius: Radius.micro,
  paddingHorizontal: Spacing.standard,
  paddingVertical: Spacing.compact,
  maxWidth: '75%',
  alignSelf: 'flex-end',
};

export const chatBubbleReceived: ViewStyle = {
  backgroundColor: Colors.surfaceAccent,
  borderRadius: Radius.lg,
  borderBottomLeftRadius: Radius.micro,
  paddingHorizontal: Spacing.standard,
  paddingVertical: Spacing.compact,
  maxWidth: '75%',
  alignSelf: 'flex-start',
};
