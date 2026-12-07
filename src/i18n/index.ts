import { DEFAULT_LOCALE } from './config';
import { frDictionary, type Dictionary } from './fr';
import type { Locale } from '@/types';

/**
 * Retourne le dictionnaire correspondant à la langue demandée.
 * Pour l'instant seul le français est actif ; l'arabe utilisera le même schéma.
 */
export function getDictionary(locale: Locale = DEFAULT_LOCALE): Dictionary {
  switch (locale) {
    case 'fr':
    default:
      return frDictionary;
  }
}

export { DEFAULT_LOCALE, getDirection, SUPPORTED_LOCALES } from './config';
export type { Dictionary } from './fr';
