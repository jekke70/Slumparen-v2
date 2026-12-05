import { Language } from '../types';

/**
 * Appends or updates the ?lang=<currentLanguage> query parameter on outgoing URLs.
 */
export function appendLang(url: string, lang: Language): string {
  try {
    const parsed = new URL(url);
    parsed.searchParams.set('lang', lang);
    return parsed.toString();
  } catch {
    const sep = url.includes('?') ? '&' : '?';
    return `${url}${sep}lang=${lang}`;
  }
}
