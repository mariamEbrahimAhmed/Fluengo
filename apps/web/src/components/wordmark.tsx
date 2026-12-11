import type { HTMLAttributes } from 'react';

import { getDictionary } from '@/i18n/dictionaries';

/** The "fluengo" wordmark: DM Sans Regular text in the `wordmark` style, as in Figma. */
export async function Wordmark({ className = '', ...rest }: HTMLAttributes<HTMLSpanElement>) {
  const dict = await getDictionary();

  return (
    <span className={`text-wordmark text-primary ${className}`} {...rest}>
      {dict.common.wordmark}
    </span>
  );
}
