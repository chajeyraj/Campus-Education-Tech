import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import 'react-native-reanimated';
import { Provider } from 'react-redux';

import { Colors } from '@/constants/theme';
import { store } from '@/store';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { hydrateAuth } from '@/store/slices/authSlice';
import { hydrateFavourites } from '@/store/slices/favouritesSlice';
import { loadThemePreference } from '@/store/slices/themeSlice';

function RootNavigator() {
  const dispatch = useAppDispatch();
  const { hydrated: authReady } = useAppSelector((state) => state.auth);
  const { hydrated: favReady } = useAppSelector((state) => state.favourites);
  const { ready: themeReady, mode } = useAppSelector((state) => state.theme);

  useEffect(() => {
    dispatch(hydrateAuth());
    dispatch(hydrateFavourites());
    dispatch(loadThemePreference());
  }, [dispatch]);

  const ready = authReady && favReady && themeReady;

  if (!ready) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: mode === 'dark' ? Colors.dark.background : Colors.light.background,
        }}>
        <ActivityIndicator size="large" color={Colors[mode].tint} />
      </View>
    );
  }

  const theme = mode === 'dark' ? DarkTheme : DefaultTheme;

  return (
    <ThemeProvider value={theme}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="details" options={{ title: 'Course Details' }} />
      </Stack>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <RootNavigator />
    </Provider>
  );
}
