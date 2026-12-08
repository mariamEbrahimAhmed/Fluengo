import 'i18next';

import type en from './locales/en.json';

// Type-checks translation keys: t('common.appName') autocompletes, typos fail tsc.
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: { translation: typeof en };
  }
}
