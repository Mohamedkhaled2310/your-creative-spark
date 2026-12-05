import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useRouter, useRouterState } from "@tanstack/react-router";
import { translations, type Language, type Theme } from "./translations";
import { langFromPath, localizePath, stripLangPrefix } from "./i18n-path";

interface AppContextType {
  lang: Language;
  dir: "rtl" | "ltr";
  theme: Theme;
  t: typeof translations.en;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  /** Same page in the given language (defaults to the other language) — for the language switch */
  altLangPath: (target?: Language) => string;
  /** Prefix an internal path with the current language: "/services" -> "/en/services" in English */
  lp: (path: string) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LANG_STORAGE_KEY = "devaura_lang";
const THEME_STORAGE_KEY = "devaura_theme";

export function AppProvider({ children }: { children: ReactNode }) {
  // The URL is the single source of truth for language (SSR renders the right one,
  // crawlers can index both, and there is no flash of the wrong language/direction).
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const lang: Language = langFromPath(pathname);
  const [theme, setThemeState] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Read stored theme
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null;
    if (storedTheme && (storedTheme === "dark" || storedTheme === "light")) {
      setThemeState(storedTheme);
    } else if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: light)").matches
    ) {
      setThemeState("light");
    } else {
      setThemeState("dark");
    }

    setMounted(true);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;

    // Apply language and direction
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    if (lang === "ar") {
      root.classList.add("font-arabic");
    } else {
      root.classList.remove("font-arabic");
    }

    if (mounted) {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    }
  }, [lang, mounted]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;

    // Apply theme
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
      root.setAttribute("data-theme", "dark");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
    }

    if (mounted) {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    }
  }, [theme, mounted]);

  const altLangPath = (target?: Language) =>
    localizePath(stripLangPrefix(pathname), target ?? (lang === "ar" ? "en" : "ar"));

  const lp = (path: string) => localizePath(path, lang);

  const setLang = (newLang: Language) => {
    if (newLang === lang) return;
    router.navigate({ to: altLangPath(newLang) as never });
  };

  const toggleLang = () => setLang(lang === "ar" ? "en" : "ar");

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  const toggleTheme = () => {
    setThemeState((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const dir = lang === "ar" ? "rtl" : "ltr";
  const t = translations[lang];

  return (
    <AppContext.Provider
      value={{
        lang,
        dir,
        theme,
        t,
        setLang,
        toggleLang,
        setTheme,
        toggleTheme,
        altLangPath,
        lp,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
