import { useSignIn, useSignUp } from '@clerk/expo';
import { useState } from 'react';

import { CLERK_EMAIL_NOT_FOUND, clerkErrorCode, errorKey, type SignInError } from './clerk-errors';

/** `email` while the user types their email, `code` once a code has been sent. */
export type SignInStep = 'email' | 'code';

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
