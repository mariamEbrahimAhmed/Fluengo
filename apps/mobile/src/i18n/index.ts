import { getLocales } from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import ar from './locales/ar.json';
import de from './locales/de.json';
import en from './locales/en.json';

// English is the source of truth: every other language must have exactly its keys, or tsc fails.
export const resources = {
  en: { translation: en },
  de: { translation: de },
  ar: { translation: ar },
} as const satisfies Record<string, { translation: typeof en }>;

export type Language = keyof typeof resources;

export const defaultLanguage: Language = 'en';

function deviceLanguage(): Language {
  const code = getLocales()[0]?.languageCode;
  return code && code in resources ? (code as Language) : defaultLanguage;
}

i18n.use(initReactI18next).init({
  resources,
  lng: deviceLanguage(),
  fallbackLng: defaultLanguage,
  interpolation: { escapeValue: false }, // React already escapes
});

export default i18n;
