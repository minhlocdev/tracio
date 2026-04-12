import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StatusBar, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';
import Animated, { interpolate, interpolateColor, useAnimatedStyle } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useOnboardingSwipe } from '@/features/onboarding/hooks/use-onboarding-swipe';
import { useUserSettingsStore } from '@/features/settings/store/use-auth.store';
import { Buttons, Colors, Navigation, Radius, Spacing, Typography } from '@/styles';

type OnboardingSlide = {
  title: string;
  description: string;
  iconName: keyof typeof Ionicons.glyphMap;
};

const ONBOARDING_SLIDES: OnboardingSlide[] = [
  {
    title: 'Track Your Rides',
    description: 'Capture distance, speed, and elevation so each session becomes measurable.',
    iconName: 'bicycle-outline',
  },
  {
    title: 'Discover Routes',
    description: 'Find popular routes from local cyclists and explore your next challenge.',
    iconName: 'map-outline',
  },
  {
    title: 'Join the Community',
    description: 'Connect with other riders, share progress, and stay motivated every ride.',
    iconName: 'people-outline',
  },
  {
    title: 'Share your journey',
    description: 'Write blogs and share your cycling stories. Connect with a community of riders who share your passion.',
    iconName: 'share-social-outline',
  },
];

const DOT_SIZE = Spacing.base + Spacing.micro / 2;
const CONNECTOR_WIDTH = Spacing.section + Spacing.micro;
const ACTIVE_COLOR = Colors.primaryActive;
const INACTIVE_COLOR = Colors.darkBlueGray;

type DotProps = {
  index: number;
  progress: SharedValue<number>;
};

type ConnectorProps = {
  index: number;
  progress: SharedValue<number>;
};

const PaginationDot = ({ index, progress }: DotProps) => {
  const animatedDotStyle = useAnimatedStyle(() => {
    const distance = Math.min(Math.abs(progress.value - index), 1);

    return {
      transform: [{ scale: interpolate(distance, [0, 1], [1.2, 1]) }],
      backgroundColor: interpolateColor(distance, [0, 1], [ACTIVE_COLOR, INACTIVE_COLOR]),
    };
  }, [index]);

  return <Animated.View style={[styles.paginationDot, animatedDotStyle]} />;
};

const PaginationConnector = ({ index, progress }: ConnectorProps) => {
  const animatedFillStyle = useAnimatedStyle(() => {
    const transition = Math.min(Math.max(progress.value - index, 0), 1);

    return {
      width: CONNECTOR_WIDTH * transition,
      backgroundColor: interpolateColor(transition, [0, 1], [INACTIVE_COLOR, ACTIVE_COLOR]),
    };
  }, [index]);

  return (
    <View style={styles.connectorTrack}>
      <Animated.View style={[styles.connectorFill, animatedFillStyle]} />
    </View>
  );
};

const AnimatedFlatList = Animated.FlatList<OnboardingSlide>;

const OnboardingScreen = () => {
  const { width } = useWindowDimensions();
  const completeOnboarding = useUserSettingsStore((state) => state.completeOnboarding);

  const { listRef, activeIndex, progress, onScroll, onMomentumScrollEnd, scrollToIndex } = useOnboardingSwipe<OnboardingSlide>({
    pageWidth: width,
    slideCount: ONBOARDING_SLIDES.length,
  });

  const activeSlideIndex = activeIndex;
  const isLastSlide = activeSlideIndex === ONBOARDING_SLIDES.length - 1;

  const finishOnboarding = () => {
    completeOnboarding();
  };

  const handleNextPress = () => {
    if (isLastSlide) {
      finishOnboarding();
      return;
    }

    scrollToIndex(activeSlideIndex + 1);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle='light-content' />

      <View style={styles.headerContainer}>
        <Text style={styles.brandText}>Tracio</Text>
        <Pressable hitSlop={8} onPress={finishOnboarding}>
          <Text style={styles.skipText}>Skip</Text>
        </Pressable>
      </View>

      <AnimatedFlatList
        ref={listRef}
        data={ONBOARDING_SLIDES}
        keyExtractor={(item) => item.title}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        onMomentumScrollEnd={onMomentumScrollEnd}
        scrollEventThrottle={16}
        renderItem={({ item }) => (
          <View style={[styles.slideContainer, { width }]}>
            <View style={styles.visualContainer}>
              <View style={styles.iconCircle}>
                <Ionicons name={item.iconName} size={64} color={ACTIVE_COLOR} />
              </View>
            </View>

            <View style={styles.contentContainer}>
              <Text style={styles.titleText}>{item.title}</Text>
              <Text style={styles.descriptionText}>{item.description}</Text>
            </View>
          </View>
        )}
      />

      <View style={styles.paginationContainer}>
        {ONBOARDING_SLIDES.map((_, index) => {
          const showConnector = index < ONBOARDING_SLIDES.length - 1;

          return (
            <View key={`onboarding-progress-${index}`} style={styles.paginationItemGroup}>
              <PaginationDot index={index} progress={progress} />
              {showConnector ? <PaginationConnector index={index} progress={progress} /> : null}
            </View>
          );
        })}
      </View>

      <Pressable style={styles.ctaButton} onPress={handleNextPress}>
        <Text style={styles.ctaButtonText}>{isLastSlide ? 'Get Started' : 'Next'}</Text>
      </Pressable>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingBottom: Spacing.section,
  },
  headerContainer: {
    marginTop: Spacing.base,
    ...Spacing.screenPadding,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandText: {
    ...Typography.headingM,
    color: Colors.primaryActive,
  },
  skipText: {
    ...Typography.link,
    color: Colors.textMuted,
  },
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
  paginationContainer: {
    marginTop: Spacing.major,
    marginBottom: Spacing.screenHorizontal,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  paginationItemGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paginationDot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: Radius.pill,
    backgroundColor: INACTIVE_COLOR,
  },
  connectorTrack: {
    width: CONNECTOR_WIDTH,
    height: 4,
    borderRadius: Radius.pill,
    backgroundColor: Colors.borderSubtle,
    marginHorizontal: Spacing.base,
    overflow: 'hidden',
  },
  connectorFill: {
    height: '100%',
    borderRadius: Radius.pill,
  },
  ctaButton: {
    ...Buttons.primary,
    marginHorizontal: Spacing.screenHorizontal,
    marginTop: 'auto',
    backgroundColor: Colors.primaryActive,
    borderRadius: Radius.lg,
    minHeight: Navigation.fabSize,
  },
  ctaButtonText: {
    ...Typography.headingS,
    color: Colors.textOnPrimary,
  },
});

export default OnboardingScreen;
