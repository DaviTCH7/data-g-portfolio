import type { Dictionary, Locale } from '@/lib/types';

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import('@/dictionaries/en').then((m) => m.default),
  ka: () => import('@/dictionaries/ka').then((m) => m.default),
};

export const locales: Locale[] = ['en', 'ka'];
export const defaultLocale: Locale = 'en';

export const getDictionary = async (locale: Locale): Promise<Dictionary> => {
  const loader = dictionaries[locale] ?? dictionaries[defaultLocale];
  return loader();
};

export const isValidLocale = (value: string): value is Locale =>
  locales.includes(value as Locale);
