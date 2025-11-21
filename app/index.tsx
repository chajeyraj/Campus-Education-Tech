import { Redirect } from 'expo-router';

import { useAppSelector } from '@/store/hooks';

export default function Index() {
  const { isLoggedIn } = useAppSelector((state) => state.auth);
  return <Redirect href={isLoggedIn ? '/(tabs)' : '/(auth)/login'} />;
}
