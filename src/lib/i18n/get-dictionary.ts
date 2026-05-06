import "server-only";

import { defaultLocale, type Locale } from "./config";
import type { Dictionary } from "./dictionaries/ru";
import { ru } from "./dictionaries/ru";
import { en } from "./dictionaries/en";
import { de } from "./dictionaries/de";

const dictionaries: Record<Locale, Dictionary> = { ru, en, de };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}
