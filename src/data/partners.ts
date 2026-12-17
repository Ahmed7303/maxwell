import type { Localized } from "../i18n/config";

export interface Partner {
  /** Company name. Leave empty to show the localized placeholder. */
  name: string;
  country?: Localized;
  /** What the partner does for us, short. */
  role?: Localized;
  /** Logo in /public/partners, e.g. "/partners/acme.svg". */
  logo?: string;
  website?: string;
  group: "manufacturers" | "logistics";
}

/*
 * TODO: replace the placeholders with real partners.
 * Example of a filled entry:
 * {
 *   name: "Example Chemicals Ltd.",
 *   country: { en: "China", ru: "Китай", lv: "Ķīna" },
 *   role: { en: "Lignosulfonate producer", ru: "Производитель лигносульфонатов", lv: "Lignosulfonātu ražotājs" },
 *   logo: "/partners/example.svg",
 *   website: "https://example.com",
 *   group: "manufacturers",
 * },
 */
const placeholder = (group: Partner["group"]): Partner => ({ name: "", group });

export const partners: Partner[] = [
  placeholder("manufacturers"),
  placeholder("manufacturers"),
  placeholder("manufacturers"),
  placeholder("manufacturers"),
  placeholder("logistics"),
  placeholder("logistics"),
];
