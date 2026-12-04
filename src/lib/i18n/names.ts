import languageNames from "./language-names.json";

const names: Readonly<Record<string, Readonly<Record<string, string>>>> = languageNames;

export const engLocaleNames: Readonly<Record<string, string>> = languageNames.en;

interface LocaleLabel {
  name: string;
  lang: string;
}

const displayNames: Map<string, Intl.DisplayNames> = new Map<string, Intl.DisplayNames>();

export function localeTag(code: string): string {
  return code === "ns" ? "nso" : code;
}

export function localeDisplayLabel(code: string, displayLocale: string): LocaleLabel {
  const key: string = code === "nso" ? "ns" : code;
  const active: string = displayLocale === "nso" ? "ns" : displayLocale;
  const tag: string = localeTag(active);
  const bundled: string | undefined = names[active]?.[key];
  if (bundled) {
    return { name: bundled, lang: tag };
  }

  try {
    if (Intl.DisplayNames.supportedLocalesOf([tag]).length > 0) {
      let formatter: Intl.DisplayNames | undefined = displayNames.get(tag);
      if (formatter === undefined) {
        formatter = new Intl.DisplayNames([tag], { type: "language", fallback: "none" });
        displayNames.set(tag, formatter);
      }
      const name: string | undefined = formatter.of(localeTag(key));
      if (name !== undefined && name.toLowerCase() !== localeTag(key).toLowerCase()) {
        return { name, lang: tag };
      }
    }
  } catch {}

  const native: string | undefined = names[key]?.[key];
  if (native) {
    return { name: native, lang: localeTag(key) };
  }
  return { name: engLocaleNames[key] ?? key, lang: "en" };
}

export function localeDisplayName(code: string, displayLocale: string): string {
  return localeDisplayLabel(code, displayLocale).name;
}
