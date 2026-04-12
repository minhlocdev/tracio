import { StyleSheet } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';
import Animated, { interpolate, interpolateColor, useAnimatedStyle } from 'react-native-reanimated';

import { Colors, Radius, Spacing } from '@/styles';

const DOT_SIZE = Spacing.base + Spacing.micro / 2;
const ACTIVE_COLOR = Colors.primaryActive;
const INACTIVE_COLOR = Colors.darkBlueGray;

type PaginationDotProps = {
  index: number;
  progress: SharedValue<number>;
};

export const PaginationDot = ({ index, progress }: PaginationDotProps) => {
  const animatedDotStyle = useAnimatedStyle(() => {
    const distance = Math.min(Math.abs(progress.value - index), 1);

    return {
      transform: [{ scale: interpolate(distance, [0, 1], [1.2, 1]) }],
      backgroundColor: interpolateColor(distance, [0, 1], [ACTIVE_COLOR, INACTIVE_COLOR]),
    };
  }, [index]);

  return <Animated.View style={[styles.dot, animatedDotStyle]} />;
};

const styles = StyleSheet.create({
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: Radius.pill,
    backgroundColor: INACTIVE_COLOR,
  },
});
