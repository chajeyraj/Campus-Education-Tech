import Feather from '@expo/vector-icons/Feather';
import { Tabs, Redirect, useRouter } from 'expo-router';
import { useEffect } from 'react';

import { Colors } from '@/constants/theme';
import { useAppSelector } from '@/store/hooks';

export default function TabLayout() {
  const router = useRouter();
  const { isLoggedIn } = useAppSelector((state) => state.auth);
  const { mode } = useAppSelector((state) => state.theme);
  const palette = Colors[mode];

  useEffect(() => {
    if (!isLoggedIn) {
      router.replace('/(auth)/login');
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: palette.tint,
        tabBarInactiveTintColor: palette.tabIconDefault,
        headerShown: false,
        tabBarStyle: { backgroundColor: palette.card, borderTopColor: palette.border },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Feather name="home" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="favourites"
        options={{
          title: 'Favourites',
          tabBarIcon: ({ color }) => <Feather name="bookmark" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <Feather name="user" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}
