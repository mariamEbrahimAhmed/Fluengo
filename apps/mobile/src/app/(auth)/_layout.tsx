import { useAuth } from '@clerk/expo';
import { Redirect, Stack } from 'expo-router';

/** Sign-in screens: signed-in users go straight to the app. */
export default function AuthLayout() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) return null;
  if (isSignedIn) return <Redirect href="/" />;

  return <Stack screenOptions={{ headerShown: false }} />;
}
