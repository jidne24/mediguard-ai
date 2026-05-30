import {
  SplineSans_400Regular,
  SplineSans_500Medium,
  SplineSans_600SemiBold,
  SplineSans_700Bold, useFonts
} from '@expo-google-fonts/spline-sans';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SplashScreen, Stack } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { PaperProvider } from 'react-native-paper';

import { useAppStore } from '@/stores/useAppStore';
import { useProfilesStore } from '@/stores/useProfilesStore';
import { appTheme } from '@/theme/theme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [isHydrated, setIsHydrated] = useState(false);
  const loadAppState = useAppStore((state) => state.loadAppState);
  const loadProfiles = useProfilesStore((state) => state.loadProfiles);

  const [fontsLoaded] = useFonts({
    SplineSans_400Regular,
    SplineSans_500Medium,
    SplineSans_600SemiBold,
    SplineSans_700Bold,
  });

  useEffect(() => {
    let isMounted = true;
    Promise.all([loadAppState(), loadProfiles()]).finally(() => {
      if (isMounted) {
        setIsHydrated(true);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [loadAppState, loadProfiles]);

  useEffect(() => {
    if (fontsLoaded && isHydrated) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, isHydrated]);

  const paperSettings = useMemo(
    () => ({
      icon: (props: any) => (
        <MaterialCommunityIcons {...props} />
      ),
    }),
    [],
  );

  if (!fontsLoaded || !isHydrated) {
    return null;
  }

  return (
    <PaperProvider theme={appTheme} settings={paperSettings}>
      <Stack screenOptions={{ headerShown: false }} />
    </PaperProvider>
  );
}
