"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { dictionary, type Language } from "@/data/portfolio";

export function useTheme() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const system = matchMedia("(prefers-color-scheme: dark)");
    function followSystem() {
      try {
        if (localStorage.getItem("theme")) return;
      } catch {}
      document.documentElement.classList.toggle("dark", system.matches);
      setDark(system.matches);
    }
    const frame = requestAnimationFrame(() =>
      setDark(document.documentElement.classList.contains("dark")),
    );
    system.addEventListener("change", followSystem);
    return () => {
      cancelAnimationFrame(frame);
      system.removeEventListener("change", followSystem);
    };
  }, []);

  function toggleTheme() {
    const next = document.documentElement.classList.toggle("dark");
    setDark(next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  }

  return { dark, toggleTheme };
}

export function ThemeButton({
  lang,
  dark,
  toggleTheme,
}: ReturnType<typeof useTheme> & { lang: Language }) {
  const label = dark ? dictionary[lang].light : dictionary[lang].dark;
  return (
    <button
      className="icon theme"
      aria-label={label}
      title={label}
      onClick={toggleTheme}
    >
      <Moon className="moon" />
      <Sun className="sun" />
    </button>
  );
}

export function RegionalThemeButton({ lang = "tr" }: { lang?: Language }) {
  const theme = useTheme();
  return <ThemeButton lang={lang} {...theme} />;
}
