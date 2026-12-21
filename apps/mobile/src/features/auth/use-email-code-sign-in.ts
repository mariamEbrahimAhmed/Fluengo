import { isClerkAPIResponseError, useSignIn, useSignUp } from '@clerk/expo';
import { useState } from 'react';

/** `email` while the user types their email, `code` once a code has been sent. */
export type SignInStep = 'email' | 'code';

/** Our message for a failed step: shown as `t('auth.errors.<key>')`. */
export type SignInError = 'invalidEmail' | 'wrongCode' | 'generic';

/**
 * Clerk API error codes we show our own message for; any other code shows `generic`.
 * Codes from Clerk's list in `@clerk/shared` (`unstable__errors` in localization.d.ts).
 */
const CLERK_ERRORS: Record<string, SignInError> = {
  form_param_format_invalid: 'invalidEmail',
  form_param_nil: 'invalidEmail',
  form_code_incorrect: 'wrongCode',
};

/** Returned when no account has this email: we sign up instead. */
const CLERK_EMAIL_NOT_FOUND = 'form_identifier_not_found';

function clerkErrorCode(error: unknown): string | undefined {
  return isClerkAPIResponseError(error) ? error.errors[0]?.code : undefined;
}

function errorKey(error: unknown): SignInError {
  const code = clerkErrorCode(error);
  return (code && CLERK_ERRORS[code]) || 'generic';
}

/**
 * Sign in with a 6-digit code sent by email, or sign up when the email is new (no passwords).
 * Once the session is active, the (auth) layout redirects to the app.
 */
export function useEmailCodeSignIn() {
  const { signIn, fetchStatus: signInStatus } = useSignIn();
  const { signUp, fetchStatus: signUpStatus } = useSignUp();
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  // Which Clerk flow the code belongs to; null until a code has been sent.
  const [flow, setFlow] = useState<'signIn' | 'signUp' | null>(null);
  const [error, setError] = useState<SignInError | null>(null);

  const step: SignInStep = flow === null ? 'email' : 'code';
  const loading = signInStatus === 'fetching' || signUpStatus === 'fetching';

  async function sendCode() {
    setError(null);
    const emailAddress = email.trim();
    const { error: signInError } = await signIn.emailCode.sendCode({ emailAddress });
    if (!signInError) return setFlow('signIn');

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

  /** Back to the email step, dropping the attempt in progress. */
  function changeEmail() {
    signIn.reset();
    signUp.reset();
    setCode('');
    setError(null);
    setFlow(null);
  }

  return {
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
  };
}
