import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { translations, type Language, type Theme } from "./translations";

interface AppContextType {
  lang: Language;
  dir: "rtl" | "ltr";
  theme: Theme;
  t: typeof translations.en;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LANG_STORAGE_KEY = "devaura_lang";
const THEME_STORAGE_KEY = "devaura_theme";

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("ar");
  const [theme, setThemeState] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Read stored language
    const storedLang = localStorage.getItem(LANG_STORAGE_KEY) as Language | null;
    if (storedLang && (storedLang === "ar" || storedLang === "en")) {
      setLangState(storedLang);
    } else {
      // Default to Arabic or browser language if Arabic
      const browserLang = navigator.language?.toLowerCase() || "";
      if (browserLang.startsWith("en")) {
        setLangState("en");
      } else {
        setLangState("ar");
      }
    }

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

    // Update document title dynamically based on active page
    if (typeof window !== "undefined") {
      const pathname = window.location.pathname;
      const tMeta = translations[lang].meta;
      if (pathname === "/about" || pathname === "/about/") {
        document.title = tMeta.aboutTitle;
      } else if (pathname === "/services" || pathname === "/services/") {
        document.title = tMeta.servicesTitle;
      } else if (pathname === "/contact" || pathname === "/contact/") {
        document.title = tMeta.contactTitle;
      } else {
        document.title = tMeta.homeTitle;
      }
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

  const setLang = (newLang: Language) => {
    setLangState(newLang);
  };

  const toggleLang = () => {
    setLangState((prev) => (prev === "ar" ? "en" : "ar"));
  };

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
