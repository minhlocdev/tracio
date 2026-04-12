import { StyleSheet, View } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';
import Animated, { interpolateColor, useAnimatedStyle } from 'react-native-reanimated';

import { Colors, Radius, Spacing } from '@/styles';

const CONNECTOR_WIDTH = Spacing.section + Spacing.micro;
const ACTIVE_COLOR = Colors.primaryActive;
const INACTIVE_COLOR = Colors.darkBlueGray;

type PaginationConnectorProps = {
  index: number;
  progress: SharedValue<number>;
};

export const PaginationConnector = ({ index, progress }: PaginationConnectorProps) => {
  const animatedFillStyle = useAnimatedStyle(() => {
    const transition = Math.min(Math.max(progress.value - index, 0), 1);

    return {
      width: CONNECTOR_WIDTH * transition,
      backgroundColor: interpolateColor(transition, [0, 1], [INACTIVE_COLOR, ACTIVE_COLOR]),
    };
  }, [index]);

  return (
    <View style={styles.track}>
      <Animated.View style={[styles.fill, animatedFillStyle]} />
    </View>
  );
};

const styles = StyleSheet.create({
  track: {
    width: CONNECTOR_WIDTH,
    height: 4,
    borderRadius: Radius.pill,
    backgroundColor: Colors.borderSubtle,
    marginHorizontal: Spacing.base,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: Radius.pill,
  },
});
