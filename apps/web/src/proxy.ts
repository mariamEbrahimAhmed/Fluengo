import { NextResponse, type NextRequest } from 'next/server';

import { defaultLocale, isLocale, locales, type Locale } from '@/i18n/config';

/** Picks the first supported language from the browser's Accept-Language header. */
function preferredLocale(request: NextRequest): Locale {
  const header = request.headers.get('accept-language') ?? '';
  const ranked = header
    .split(',')
    .map((part) => {
      const [tag, q] = part.trim().split(';q=');
      return { language: tag.split('-')[0].toLowerCase(), quality: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.quality - a.quality);

  return (ranked.find(({ language }) => isLocale(language))?.language as Locale) ?? defaultLocale;
}

/** Redirects paths without a language prefix (`/stories`) to one (`/de/stories`). */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;

  request.nextUrl.pathname = `/${preferredLocale(request)}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next internals and files with an extension (illustrations, favicon, ...).
  matcher: ['/((?!_next|.*\\..*).*)'],
};
