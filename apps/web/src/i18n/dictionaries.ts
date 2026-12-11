import { notFound } from 'next/navigation';
import { lang } from 'next/root-params';

import { isLocale, type Locale } from './config';
import type en from './locales/en.json';

type Dictionary = typeof en;

// Every language must have exactly the keys of en.json, or tsc fails.
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import('./locales/en.json').then((m) => m.default),
  de: () => import('./locales/de.json').then((m) => m.default),
  ar: () => import('./locales/ar.json').then((m) => m.default),
};

/** The current request's locale, from the `[lang]` URL segment. */
export async function getLocale(): Promise<Locale> {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  return locale;
}

/** Translations for the current request. Server Components only. */
export async function getDictionary(): Promise<Dictionary> {
  return dictionaries[await getLocale()]();
}
