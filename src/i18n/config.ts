export const languages = ["en", "ru", "lv"] as const;
export type Lang = (typeof languages)[number];
export type Localized<T = string> = Record<Lang, T>;

export const defaultLang: Lang = "en";

export const languageMeta: Record<Lang, { label: string; name: string; flag: string; flagAlt: string; htmlLang: string; ogLocale: string }> = {
  en: { label: "EN", name: "English", flag: "/flags/gb.svg", flagAlt: "United Kingdom flag", htmlLang: "en", ogLocale: "en_GB" },
  ru: { label: "RU", name: "Русский", flag: "/flags/ru.svg", flagAlt: "Флаг России", htmlLang: "ru", ogLocale: "ru_RU" },
  lv: { label: "LV", name: "Latviešu", flag: "/flags/lv.svg", flagAlt: "Latvijas karogs", htmlLang: "lv", ogLocale: "lv_LV" },
};

/** Params for `[...lang]` routes: English lives at the root, other languages under /ru and /lv. */
export const langPaths = () =>
  languages.map((lang) => ({ params: { lang: lang === defaultLang ? undefined : lang }, props: { lang } }));

export const isLang = (value: string | undefined): value is Lang =>
  !!value && (languages as readonly string[]).includes(value);

/** Language of a URL path such as `/ru/contact`. */
export const getLangFromPath = (pathname: string): Lang => {
  const first = pathname.split("/").filter(Boolean)[0];
  return isLang(first) ? first : defaultLang;
};

/** Path without its language prefix: `/ru/contact` → `/contact`. */
export const stripLang = (pathname: string): string => {
  const parts = pathname.split("/").filter(Boolean);
  if (isLang(parts[0])) parts.shift();
  return "/" + parts.join("/");
};

/** Link to `path` (written without language prefix) in the given language. */
export const localizePath = (path: string, lang: Lang): string => {
  const [pathname, rest = ""] = path.split(/(?=[?#])/, 2);
  const clean = stripLang(pathname);
  if (lang === defaultLang) return clean + rest;
  return (clean === "/" ? `/${lang}` : `/${lang}${clean}`) + rest;
};

/** Pick the string for `lang` from a localized value. */
export const tr = <T>(value: Localized<T>, lang: Lang): T => value[lang] ?? value[defaultLang];
