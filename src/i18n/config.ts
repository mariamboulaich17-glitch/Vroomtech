import type { Locale, TextDirection } from '@/types';

/**
 * Configuration de l'internationalisation (i18n).
 * Le site est actuellement en français uniquement, avec une architecture prête
 * pour l'ajout de la langue arabe (ar) et de la direction RTL.
 */
export const DEFAULT_LOCALE: Locale = 'fr';

export const SUPPORTED_LOCALES: Record<
  Locale,
  {
    code: Locale;
    label: string;
    dir: TextDirection;
    enabled: boolean;
  }
> = {
  fr: {
    code: 'fr',
    label: 'Français',
    dir: 'ltr',
    enabled: true,
  },
  ar: {
    code: 'ar',
    label: 'العربية',
    dir: 'rtl',
    // À activer lorsque les traductions arabes seront ajoutées dans src/i18n/ar.ts
    enabled: false,
  },
};

export function getDirection(locale: Locale = DEFAULT_LOCALE): TextDirection {
  return SUPPORTED_LOCALES[locale]?.dir ?? 'ltr';
}
