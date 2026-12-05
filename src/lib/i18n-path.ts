// Language lives in the URL so each language has its own indexable address:
//   Arabic (default): /, /services, /portfolio ...
//   English:          /en, /en/services, /en/portfolio ...
import type { Language } from "./translations";

export const EN_PREFIX = "/en";

export function langFromPath(pathname: string): Language {
  return pathname === EN_PREFIX || pathname.startsWith(`${EN_PREFIX}/`) ? "en" : "ar";
}

/** "/en/services" -> "/services", "/en" -> "/" */
export function stripLangPrefix(pathname: string): string {
  if (langFromPath(pathname) !== "en") return pathname || "/";
  const rest = pathname.slice(EN_PREFIX.length);
  return rest === "" ? "/" : rest;
}

/** "/services" + "en" -> "/en/services", "/" + "en" -> "/en" */
export function localizePath(path: string, lang: Language): string {
  const base = stripLangPrefix(path);
  if (lang === "ar") return base;
  return base === "/" ? EN_PREFIX : `${EN_PREFIX}${base}`;
}
