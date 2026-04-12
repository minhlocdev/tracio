import type { TextStyle, ViewStyle } from 'react-native';

import * as Colors from './colors';
import * as Spacing from './spacing';
import * as Typography from './typography';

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

export const fabSize = 56;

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
