/**
 * Dynamic Image Helper for DevAura Tech
 * Selects exact visual assets based on Language (ar | en) and Theme (light | dark).
 * Uses WebP assets located in /photo/.
 */

export type Lang = "ar" | "en";
export type Theme = "light" | "dark";

export const HERO_IMAGES = {
  en: {
    light: "/photo/hero_full_light.webp",
    dark: "/photo/hero_full_dark.webp",
  },
  ar: {
    light: "/photo/hero_full_light.webp",
    dark: "/photo/hero_full_dark.webp",
  },
};

export const ABOUT_IMAGES = {
  en: {
    light: "/photo/about_full_light.webp",
    dark: "/photo/about_full_dark.webp",
  },
  ar: {
    light: "/photo/about_full_light.webp",
    dark: "/photo/about_full_dark.webp",
  },
};

export const SERVICES_IMAGES = {
  en: {
    light: "/photo/services_full_light.webp",
    dark: "/photo/services_full_dark.webp",
  },
  ar: {
    light: "/photo/services_full_light.webp",
    dark: "/photo/services_full_dark.webp",
  },
};

export function getHeroImage(lang: Lang, theme: Theme): string {
  const tKey = theme === "dark" ? "dark" : "light";
  return HERO_IMAGES[lang]?.[tKey] || HERO_IMAGES.ar.dark;
}

export function getAboutImage(lang: Lang, theme: Theme): string {
  const tKey = theme === "dark" ? "dark" : "light";
  return ABOUT_IMAGES[lang]?.[tKey] || ABOUT_IMAGES.ar.dark;
}

export function getServicesImage(lang: Lang, theme: Theme): string {
  const tKey = theme === "dark" ? "dark" : "light";
  return SERVICES_IMAGES[lang]?.[tKey] || SERVICES_IMAGES.en.light;
}
