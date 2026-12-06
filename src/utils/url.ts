import { Language } from '../types';

/**
 * Appends or updates the ?lang=<currentLanguage> query parameter on outgoing URLs,
 * guaranteeing that lang is always the final query parameter.
 */
export function appendLang(url: string, lang: Language): string {
  try {
    const parsed = new URL(url);
    parsed.searchParams.delete('lang');
    parsed.searchParams.set('lang', lang);
    return parsed.toString();
  } catch {
    const cleaned = url.replace(/([?&])lang=[^&]*(&?)/i, (_, p1: string, p2: string) =>
      p2 ? p1 : ''
    );
    const sep = cleaned.includes('?') ? '&' : '?';
    return `${cleaned}${sep}lang=${lang}`;
  }
}
