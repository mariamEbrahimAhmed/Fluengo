import { isClerkAPIResponseError, useSignIn, useSignUp } from '@clerk/expo';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { TextField } from '@/components/text-field';
import { TextLink } from '@/components/text-link';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Wordmark } from '@/components/wordmark';

/** Which Clerk flow the code belongs to: an existing account signs in, a new email signs up. */
type Flow = 'signIn' | 'signUp';

type ErrorKey = 'invalidEmail' | 'wrongCode' | 'generic';

/**
 * Clerk API error codes we show our own message for (`auth.errors.<key>`); any other code shows
 * `generic`. Codes from Clerk's list in `@clerk/shared` (`unstable__errors` in localization.d.ts).
 */
const CLERK_ERRORS: Record<string, ErrorKey> = {
  form_param_format_invalid: 'invalidEmail',
  form_param_nil: 'invalidEmail',
  form_code_incorrect: 'wrongCode',
};

/** Returned when no account has this email: the screen signs up instead. */
const CLERK_EMAIL_NOT_FOUND = 'form_identifier_not_found';

function clerkErrorCode(error: unknown): string | undefined {
  return isClerkAPIResponseError(error) ? error.errors[0]?.code : undefined;
}

function errorKey(error: unknown): ErrorKey {
  const code = clerkErrorCode(error);
  return (code && CLERK_ERRORS[code]) || 'generic';
}

/** One screen for signing in and signing up, with a code sent by email (no passwords). */
export default function SignInScreen() {
  const { signIn, fetchStatus: signInStatus } = useSignIn();
  const { signUp, fetchStatus: signUpStatus } = useSignUp();
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [flow, setFlow] = useState<Flow | null>(null);
  const [error, setError] = useState<ErrorKey | null>(null);
  const loading = signInStatus === 'fetching' || signUpStatus === 'fetching';

  async function sendCode() {
    setError(null);
    const emailAddress = email.trim();
    const { error: signInError } = await signIn.emailCode.sendCode({ emailAddress });
    if (!signInError) return setFlow('signIn');

    // No account with this email yet: sign up instead, with the same code step.
    if (clerkErrorCode(signInError) !== CLERK_EMAIL_NOT_FOUND) {
      return setError(errorKey(signInError));
    }
    const { error: createError } = await signUp.create({ emailAddress });
    if (createError) return setError(errorKey(createError));
    const { error: sendError } = await signUp.verifications.sendEmailCode();
    if (sendError) return setError(errorKey(sendError));
    setFlow('signUp');
  }

  async function verifyCode() {
    setError(null);
    // The (auth) layout redirects to the app once the session is active.
    if (flow === 'signIn') {
      const { error: verifyError } = await signIn.emailCode.verifyCode({ code });
      if (verifyError) return setError(errorKey(verifyError));
      if (signIn.status === 'complete') await signIn.finalize();
    } else {
      const { error: verifyError } = await signUp.verifications.verifyEmailCode({ code });
      if (verifyError) return setError(errorKey(verifyError));
      if (signUp.status === 'complete') await signUp.finalize();
    }
  }

  function changeEmail() {
    signIn.reset();
    signUp.reset();
    setCode('');
    setError(null);
    setFlow(null);
  }

  return (
    <ThemedView className="flex-1">
      <SafeAreaView className="flex-1">
        <KeyboardAvoidingView
          className="flex-1 justify-center gap-6 p-6"
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <Wordmark className="self-center" />
          {flow === null ? (
            <EmailStep
              email={email}
              onChangeEmail={setEmail}
              error={error}
              loading={loading}
              onSubmit={sendCode}
            />
          ) : (
            <CodeStep
              email={email.trim()}
              code={code}
              onChangeCode={setCode}
              error={error}
              loading={loading}
              onSubmit={verifyCode}
              onResend={sendCode}
              onChangeEmail={changeEmail}
            />
          )}
          {/* Clerk's bot check mounts here on web; nothing shows on iOS and Android. */}
          <View nativeID="clerk-captcha" />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ThemedView>
  );
}

function StepHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View className="gap-2">
      <ThemedText type="titleH1">{title}</ThemedText>
      <ThemedText themeColor="textSecondary">{subtitle}</ThemedText>
    </View>
  );
}

type EmailStepProps = {
  email: string;
  onChangeEmail: (email: string) => void;
  error: ErrorKey | null;
  loading: boolean;
  onSubmit: () => void;
};

function EmailStep({ email, onChangeEmail, error, loading, onSubmit }: EmailStepProps) {
  const { t } = useTranslation();

  return (
    <>
      <StepHeading title={t('auth.title')} subtitle={t('auth.subtitle')} />
      <TextField
        label={t('auth.email')}
        placeholder={t('auth.emailPlaceholder')}
        value={email}
        onChangeText={onChangeEmail}
        error={error ? t(`auth.errors.${error}`) : undefined}
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
        textContentType="emailAddress"
        returnKeyType="send"
        onSubmitEditing={onSubmit}
      />
      <Button
        label={t('auth.sendCode')}
        onPress={onSubmit}
        loading={loading}
        disabled={email.trim() === ''}
      />
    </>
  );
}

type CodeStepProps = {
  email: string;
  code: string;
  onChangeCode: (code: string) => void;
  error: ErrorKey | null;
  loading: boolean;
  onSubmit: () => void;
  onResend: () => void;
  onChangeEmail: () => void;
};

function CodeStep({
  email,
  code,
  onChangeCode,
  error,
  loading,
  onSubmit,
  onResend,
  onChangeEmail,
}: CodeStepProps) {
  const { t } = useTranslation();

  return (
    <>
      <StepHeading title={t('auth.codeTitle')} subtitle={t('auth.codeSubtitle', { email })} />
      <TextField
        label={t('auth.code')}
        value={code}
        onChangeText={onChangeCode}
        error={error ? t(`auth.errors.${error}`) : undefined}
        autoComplete="one-time-code"
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        maxLength={6}
        returnKeyType="done"
        onSubmitEditing={onSubmit}
      />
      <Button
        label={t('auth.verify')}
        onPress={onSubmit}
        loading={loading}
        disabled={code.length < 6}
      />
      <View className="flex-row justify-between">
        <TextLink label={t('auth.resend')} onPress={onResend} disabled={loading} />
        <TextLink label={t('auth.changeEmail')} onPress={onChangeEmail} disabled={loading} />
      </View>
    </>
  );
}
