"use client";

import * as React from "react";

import { defaultLocale, type Locale } from "./config";
import type { Dictionary } from "./dictionaries/ru";
import { ru } from "./dictionaries/ru";

type DictionaryContextValue = {
  locale: Locale;
  dictionary: Dictionary;
};

const DictionaryContext = React.createContext<DictionaryContextValue>({
  locale: defaultLocale,
  dictionary: ru,
});

type DictionaryProviderProps = {
  locale: Locale;
  dictionary: Dictionary;
  children: React.ReactNode;
};

export function DictionaryProvider({
  locale,
  dictionary,
  children,
}: DictionaryProviderProps) {
  const value = React.useMemo(() => ({ locale, dictionary }), [locale, dictionary]);
  return (
    <DictionaryContext.Provider value={value}>{children}</DictionaryContext.Provider>
  );
}

export function useDictionary(): Dictionary {
  return React.useContext(DictionaryContext).dictionary;
}

export function useLocale(): Locale {
  return React.useContext(DictionaryContext).locale;
}

export function useI18n(): DictionaryContextValue {
  return React.useContext(DictionaryContext);
}
