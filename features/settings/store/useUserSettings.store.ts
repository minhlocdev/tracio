import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type UserSettingsState = {
  hasSeenOnboarding: boolean;
  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
  setHasSeenOnboarding: (value: boolean) => void;
  completeOnboarding: () => void;
  resetUserSettings: () => void;
};

export const useUserSettingsStore = create<UserSettingsState>()(
  persist(
    (set) => ({
      hasSeenOnboarding: false,
      hasHydrated: false,
      setHasHydrated: (value) => set({ hasHydrated: value }),
      setHasSeenOnboarding: (value) => set({ hasSeenOnboarding: value }),
      completeOnboarding: () => set({ hasSeenOnboarding: true }),
      resetUserSettings: () => set({ hasSeenOnboarding: false }),
    }),
    {
      name: 'tracio-user-settings',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        hasSeenOnboarding: state.hasSeenOnboarding,
      }),
      onRehydrateStorage: () => (state, error) => {
        if (error) {
          console.error('Failed to hydrate user settings store', error);
        }

        state?.setHasHydrated(true);
      },
    },
  ),
);
