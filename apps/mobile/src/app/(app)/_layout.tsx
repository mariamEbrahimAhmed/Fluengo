import { useAuth } from '@clerk/expo';
import { Redirect, Stack } from 'expo-router';

/** Everything behind sign-in. Signed-out users are sent to the sign-in screen. */
export default function AppLayout() {
  const { isLoaded, isSignedIn } = useAuth();

  // Wait for Clerk to restore the saved session, or every launch would flash sign-in.
  if (!isLoaded) return null;
  if (!isSignedIn) return <Redirect href="/sign-in" />;

  return <Stack screenOptions={{ headerShown: false }} />;
}
