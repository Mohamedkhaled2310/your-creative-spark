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

/**
 * Read initial values synchronously from the DOM attributes that were already
 * set by the inline <script> in __root.tsx (runs before React hydration).
 * This guarantees the first React render matches the server HTML and avoids
 * hydration mismatches.
 */
function getInitialLang(): Language {
  if (typeof document === "undefined") return "ar";
  const attr = document.documentElement.getAttribute("lang");
  if (attr === "en" || attr === "ar") return attr;
  return "ar";
}

function getInitialTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  return "dark";
}

export function AppProvider({ children }: { children: ReactNode }) {
  // Initialize directly from the DOM so server HTML == first client render
  const [lang, setLangState] = useState<Language>(getInitialLang);
  const [theme, setThemeState] = useState<Theme>(getInitialTheme);

  // Sync lang → DOM + localStorage after every change
  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {}
  }, [lang]);

  // Sync theme → DOM + localStorage after every change
  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {}
  }, [theme]);

  const setLang = (newLang: Language) => setLangState(newLang);
  const toggleLang = () => setLangState((prev) => (prev === "ar" ? "en" : "ar"));
  const setTheme = (newTheme: Theme) => setThemeState(newTheme);
  const toggleTheme = () => setThemeState((prev) => (prev === "dark" ? "light" : "dark"));

  const dir = lang === "ar" ? "rtl" : "ltr";
  const t = translations[lang];

  return (
    <AppContext.Provider
      value={{ lang, dir, theme, t, setLang, toggleLang, setTheme, toggleTheme }}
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
