import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { TextField } from '@/components/text-field';
import { TextLink } from '@/components/text-link';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Wordmark } from '@/components/wordmark';
import { useEmailCodeSignIn } from '@/features/auth/use-email-code-sign-in';

/** Sign in or sign up: enter an email, then the 6-digit code sent to it. */
export default function SignInScreen() {
  const { t } = useTranslation();
  const {
    step,
    email,
    setEmail,
    code,
    setCode,
    error,
    loading,
    sendCode,
    verifyCode,
    changeEmail,
  } = useEmailCodeSignIn();
  const errorMessage = error ? t(`auth.errors.${error}`) : undefined;

  return (
    <ThemedView className="flex-1">
      <SafeAreaView className="flex-1">
        <KeyboardAvoidingView
          className="flex-1 justify-center gap-6 p-6"
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <Wordmark className="self-center" />

          <View className="gap-2">
            <ThemedText type="titleH1">
              {step === 'email' ? t('auth.title') : t('auth.codeTitle')}
            </ThemedText>
            <ThemedText themeColor="textSecondary">
              {step === 'email'
                ? t('auth.subtitle')
                : t('auth.codeSubtitle', { email: email.trim() })}
            </ThemedText>
          </View>

          {step === 'email' ? (
            <>
              <TextField
                label={t('auth.email')}
                placeholder={t('auth.emailPlaceholder')}
                value={email}
                onChangeText={setEmail}
                error={errorMessage}
                autoCapitalize="none"
                autoComplete="email"
                keyboardType="email-address"
                textContentType="emailAddress"
                returnKeyType="send"
                onSubmitEditing={sendCode}
              />
              <Button
                label={t('auth.sendCode')}
                onPress={sendCode}
                loading={loading}
                disabled={email.trim() === ''}
              />
            </>
          ) : (
            <>
              <TextField
                label={t('auth.code')}
                value={code}
                onChangeText={setCode}
                error={errorMessage}
                autoComplete="one-time-code"
                keyboardType="number-pad"
                textContentType="oneTimeCode"
                maxLength={6}
                returnKeyType="done"
                onSubmitEditing={verifyCode}
              />
              <Button
                label={t('auth.verify')}
                onPress={verifyCode}
                loading={loading}
                disabled={code.length < 6}
              />
              <View className="flex-row justify-between">
                <TextLink label={t('auth.resend')} onPress={sendCode} disabled={loading} />
                <TextLink label={t('auth.changeEmail')} onPress={changeEmail} disabled={loading} />
              </View>
            </>
          )}

          {/* Clerk's bot check mounts here on web; nothing shows on iOS and Android. */}
          <View nativeID="clerk-captcha" />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ThemedView>
  );
}
