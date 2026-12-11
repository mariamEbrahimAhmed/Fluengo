import { useTranslation } from 'react-i18next';

import { ThemedText, type ThemedTextProps } from '@/components/themed-text';

/** The "fluengo" wordmark: DM Sans Regular text in the `wordmark` style, as in Figma. */
export function Wordmark(props: Omit<ThemedTextProps, 'type' | 'children'>) {
  const { t } = useTranslation();

  return (
    <ThemedText type="wordmark" {...props}>
      {t('common.wordmark')}
    </ThemedText>
  );
}
