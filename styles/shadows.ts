import { Platform, type ViewStyle } from 'react-native';

import * as Colors from './colors';

export const sm: ViewStyle = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  android: {
    elevation: 2,
  },
}) as ViewStyle;

export const md: ViewStyle = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  android: {
    elevation: 4,
  },
}) as ViewStyle;

export const lg: ViewStyle = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
  },
  android: {
    elevation: 8,
  },
}) as ViewStyle;

export const primaryGlow: ViewStyle = Platform.select({
  ios: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  android: {
    elevation: 8,
  },
}) as ViewStyle;
