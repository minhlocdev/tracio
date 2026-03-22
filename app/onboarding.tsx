import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useUserSettingsStore } from '@/features/settings/store/useUserSettings.store';

type OnboardingSlide = {
  title: string;
  description: string;
  iconName: keyof typeof Ionicons.glyphMap;
};

const ONBOARDING_SLIDES: OnboardingSlide[] = [
  {
    title: 'Join the Community',
    description: 'Connect with other riders, share progress, and stay motivated every ride.',
    iconName: 'people-outline',
  },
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
];

const OnboardingScreen = () => {
  const router = useRouter();
  const completeOnboarding = useUserSettingsStore((state) => state.completeOnboarding);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const isLastSlide = activeSlideIndex === ONBOARDING_SLIDES.length - 1;

  const currentSlide = useMemo(() => ONBOARDING_SLIDES[activeSlideIndex], [activeSlideIndex]);

  const finishOnboarding = () => {
    completeOnboarding();
    router.replace('/(tabs)');
  };

  const handleNextPress = () => {
    if (isLastSlide) {
      finishOnboarding();
      return;
    }

    setActiveSlideIndex((previous) => previous + 1);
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

      <View style={styles.visualContainer}>
        <View style={styles.iconCircle}>
          <Ionicons name={currentSlide.iconName} size={64} color='#15f393' />
        </View>
      </View>

      <View style={styles.contentContainer}>
        <Text style={styles.titleText}>{currentSlide.title}</Text>
        <Text style={styles.descriptionText}>{currentSlide.description}</Text>
      </View>

      <View style={styles.paginationContainer}>
        {ONBOARDING_SLIDES.map((_, index) => {
          const isActive = index === activeSlideIndex;

          return <View key={`onboarding-dot-${index}`} style={[styles.paginationDot, isActive && styles.paginationDotActive]} />;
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
    backgroundColor: '#031f16',
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  headerContainer: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandText: {
    color: '#15f393',
    fontSize: 22,
    fontWeight: '800',
  },
  skipText: {
    color: '#8dd2b4',
    fontSize: 15,
    fontWeight: '600',
  },
  visualContainer: {
    marginTop: 44,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#114836',
    backgroundColor: '#093326',
    height: 280,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#0e4a37',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentContainer: {
    marginTop: 36,
    alignItems: 'center',
    gap: 14,
  },
  titleText: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: '800',
    textAlign: 'center',
  },
  descriptionText: {
    color: '#9bc6b5',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  paginationContainer: {
    marginTop: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#1f5645',
  },
  paginationDotActive: {
    width: 24,
    backgroundColor: '#15f393',
  },
  ctaButton: {
    marginTop: 'auto',
    borderRadius: 14,
    backgroundColor: '#15f393',
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaButtonText: {
    color: '#032a1f',
    fontSize: 18,
    fontWeight: '800',
  },
});

export default OnboardingScreen;
