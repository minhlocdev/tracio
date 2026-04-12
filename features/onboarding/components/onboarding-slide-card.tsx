import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';

import type { OnboardingSlide } from '@/features/onboarding/constants/onboarding.constant';
import { Colors, Radius, Spacing, Typography } from '@/styles';

type OnboardingSlideCardProps = {
  slide: OnboardingSlide;
  width: number;
};

export const OnboardingSlideCard = ({ slide, width }: OnboardingSlideCardProps) => {
  return (
    <View style={[styles.slideContainer, { width }]}>
      <View style={styles.visualContainer}>
        <View style={styles.iconCircle}>
          <Ionicons name={slide.iconName} size={64} color={Colors.primaryActive} />
        </View>
      </View>

      <View style={styles.contentContainer}>
        <Text style={styles.titleText}>{slide.title}</Text>
        <Text style={styles.descriptionText}>{slide.description}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  slideContainer: {
    paddingHorizontal: Spacing.screenHorizontal,
  },
  visualContainer: {
    marginTop: Spacing.xLarge + Spacing.micro,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.borderStrong,
    backgroundColor: Colors.surfaceBase,
    height: 280,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 150,
    height: 150,
    borderRadius: Radius.pill,
    backgroundColor: Colors.surfaceAccent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentContainer: {
    marginTop: Spacing.major + Spacing.micro,
    alignItems: 'center',
    ...Spacing.rowGap,
    minHeight: 134,
  },
  titleText: {
    ...Typography.display,
    textAlign: 'center',
  },
  descriptionText: {
    ...Typography.bodyL,
    textAlign: 'center',
    paddingHorizontal: Spacing.base,
  },
});
