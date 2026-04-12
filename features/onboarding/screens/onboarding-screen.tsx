import { Pressable, StatusBar, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { OnboardingSlideCard } from '@/features/onboarding/components/onboarding-slide-card';
import { PaginationConnector } from '@/features/onboarding/components/pagination-connector';
import { PaginationDot } from '@/features/onboarding/components/pagination-dot';
import { ONBOARDING_SLIDES, type OnboardingSlide } from '@/features/onboarding/constants/onboarding.constant';
import { useOnboardingSwipe } from '@/features/onboarding/hooks/use-onboarding-swipe';
import { useUserSettingsStore } from '@/features/settings/store/use-auth.store';
import { Buttons, Colors, Navigation, Radius, Spacing, Typography } from '@/styles';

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
        renderItem={({ item }) => <OnboardingSlideCard slide={item} width={width} />}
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
