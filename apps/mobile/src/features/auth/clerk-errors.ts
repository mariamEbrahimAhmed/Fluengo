import { isClerkAPIResponseError } from '@clerk/expo';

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
export const CLERK_EMAIL_NOT_FOUND = 'form_identifier_not_found';

export function clerkErrorCode(error: unknown): string | undefined {
  return isClerkAPIResponseError(error) ? error.errors[0]?.code : undefined;
}

export function errorKey(error: unknown): SignInError {
  const code = clerkErrorCode(error);
  return (code && CLERK_ERRORS[code]) || 'generic';
}
