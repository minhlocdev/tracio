import { Redirect, Stack, useSegments } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { ActivityIndicator, View } from 'react-native'

import { useUserSettingsStore } from '@/features/settings/store/useUserSettings.store'

export default function RootLayout() {
  const segments = useSegments()
  const hasSeenOnboarding = useUserSettingsStore((state) => state.hasSeenOnboarding)
  const hasHydrated = useUserSettingsStore((state) => state.hasHydrated)

  if (!hasHydrated) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#031f16',
        }}
      >
        <ActivityIndicator color="#15f393" size="large" />
        <StatusBar style="light" />
      </View>
    )
  }

  const isOnboardingRoute = segments[0] === 'onboarding'

  if (!hasSeenOnboarding && !isOnboardingRoute) {
    return <Redirect href="/onboarding" />
  }

  if (hasSeenOnboarding && isOnboardingRoute) {
    return <Redirect href="/(tabs)" />
  }

  return (
    <>
      <Stack>
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="auto" />
    </>
  )
}
