export const languages = {
  en: { name: "English", code: "EN", tag: "en", direction: "ltr" },
  ar: { name: "العربية", code: "AR", tag: "ar", direction: "rtl" },
  ku: { name: "کوردی", code: "KU", tag: "ckb", direction: "rtl" },
} as const;

export type Language = keyof typeof languages;

export const languageKeys = Object.keys(languages) as Language[];
export const defaultLanguage: Language = "en";
export const languageCookie = "hotel-language";

export function isLanguage(value: string): value is Language {
  return Object.hasOwn(languages, value);
}

export function localizedPath(language: Language, path: string) {
  return `/${language}${path === "/" ? "" : path}`;
}
