import { useClerk, useUser } from '@clerk/expo';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Wordmark } from '@/components/wordmark';

export default function HomeScreen() {
  const { t } = useTranslation();
  const { user } = useUser();
  const { signOut } = useClerk();

  return (
    <ThemedView className="flex-1">
      <SafeAreaView className="flex-1 items-center justify-center gap-4 p-6">
        <Wordmark />
        <ThemedText themeColor="textSecondary">
          {t('auth.signedInAs', { email: user?.primaryEmailAddress?.emailAddress })}
        </ThemedText>
        <View className="self-stretch">
          <Button label={t('auth.signOut')} variant="secondary" onPress={() => signOut()} />
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}
