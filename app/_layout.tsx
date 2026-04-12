import { Inter_400Regular, Inter_600SemiBold, Inter_700Bold, Inter_800ExtraBold, useFonts } from '@expo-google-fonts/inter';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View } from 'react-native';

import { useUserSettingsStore } from '@/features/settings/store/use-auth.store';
import { Colors } from '@/styles';

export default function RootLayout() {
  const isLogin = false;
  const hasSeenOnboarding = useUserSettingsStore((state) => state.hasSeenOnboarding);
  const hasHydrated = useUserSettingsStore((state) => state.hasHydrated);
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
  });
  if (!hasHydrated || !fontsLoaded) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: Colors.background,
        }}
      >
        <ActivityIndicator color={Colors.primaryActive} size='large' />
        <StatusBar style='light' />
      </View>
    );
  }

  return (
    <>
      <Stack initialRouteName={hasSeenOnboarding ? (isLogin ? '(tabs)' : '(auth)') : 'onboarding'}>
        <Stack.Screen name='onboarding' options={{ headerShown: false }} />
        <Stack.Screen name='(auth)' options={{ headerShown: false }} />
        <Stack.Protected guard={isLogin}>
          <Stack.Screen name='(tabs)' options={{ headerShown: false }} />
        </Stack.Protected>
      </Stack>
      <StatusBar style='auto' />
    </>
  );
}
