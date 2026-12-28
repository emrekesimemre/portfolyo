"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { dictionary, profile, type Language } from "@/data/portfolio";
import { demoLink, projectLink, readSelection } from "./portfolioLinks";
import { ease } from "./motion";

type Overlay = "menu" | "commands" | number | null;
type Settings = {
  lang: Language;
  t: (typeof dictionary)[Language];
  dark: boolean;
  setLanguage: (value: Language) => void;
  toggleTheme: () => void;
  overlay: Overlay;
  open: (value: Overlay) => void;
  tab: number;
  setTab: (value: number) => void;
  navigate: (id: string, demo?: number) => void;
  copyEmail: () => void;
};

const Portfolio = createContext<Settings | null>(null);
export function usePortfolio() {
  const state = useContext(Portfolio);
  if (!state) throw new Error("Missing LanguageProvider");
  return state;
}

export async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const input = document.createElement("textarea");
    input.value = value;
    input.style.cssText = "position:fixed;top:0;opacity:0";
    const previous = document.activeElement;
    (document.querySelector("dialog[open]") ?? document.body).append(input);
    input.select();
    try {
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      input.remove();
      if (previous instanceof HTMLElement)
        previous.focus({ preventScroll: true });
    }
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>("tr");
  const [dark, setDark] = useState(false);
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [tab, selectTab] = useState(0);
  const [notice, setNotice] = useState("");
  const timer = useRef<number>(0);
  const t = dictionary[lang];

  function setLanguage(value: Language) {
    document.documentElement.lang = value;
    setLang(value);
    try {
      localStorage.setItem("lang", value);
    } catch {}
  }
  function toggleTheme() {
    const next = document.documentElement.classList.toggle("dark");
    setDark(next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  }
  function open(value: Overlay) {
    const inProject = typeof overlay === "number";
    if (typeof value === "number") {
      // Switching projects replaces the sheet entry so Back returns to the page.
      if (inProject)
        history.replaceState(
          { fromPortfolio: history.state?.fromPortfolio },
          "",
          projectLink(value),
        );
      else history.pushState({ fromPortfolio: true }, "", projectLink(value));
    } else if (inProject) {
      if (value === null && history.state?.fromPortfolio) {
        history.back();
        return;
      }
      history.replaceState(null, "", location.pathname + "#work");
    }
    setOverlay(value);
  }

  function setTab(index: number) {
    selectTab(index);
    if (location.search + location.hash !== demoLink(index))
      history.pushState(null, "", demoLink(index));
  }

  function navigate(id: string, demo?: number) {
    if (demo !== undefined) selectTab(demo);
    setOverlay(null);
    const focus = () => {
      const section = document.getElementById(id);
      section?.focus({ preventScroll: true });
      section?.scrollIntoView({ block: "start" });
      history.pushState(
        null,
        "",
        id === "lab" ? demoLink(demo ?? tab) : location.pathname + "#" + id,
      );
    };
    const dialog = document.querySelector("dialog[open]");
    if (dialog) dialog.addEventListener("close", focus, { once: true });
    else focus();
  }
  async function copyEmail() {
    const success = await copyText(profile.email);
    open(null);
    setNotice(success ? t.copied : t.failed);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setNotice(""), 2000);
  }
  useEffect(() => {
    const system = matchMedia("(prefers-color-scheme: dark)");
    function followSystem() {
      try {
        if (localStorage.getItem("theme")) return;
      } catch {}
      document.documentElement.classList.toggle("dark", system.matches);
      setDark(system.matches);
    }
    function restore() {
      const { project, demo } = readSelection();
      setOverlay(project >= 0 ? project : null);
      if (project < 0) selectTab(Math.max(0, demo));
    }
    window.addEventListener("popstate", restore);
    let alignFrame: number;
    const frame = requestAnimationFrame(() => {
      setDark(document.documentElement.classList.contains("dark"));
      try {
        if (localStorage.getItem("lang") === "en") setLanguage("en");
      } catch {}
      restore();
      const { project, demo } = readSelection();
      if (
        project >= 0 ||
        (demo >= 0 && (!location.hash || location.hash === "#lab"))
      ) {
        // The stored language may change section heights after hydration.
        alignFrame = requestAnimationFrame(() => {
          document
            .getElementById(project >= 0 ? "work" : "lab")
            ?.scrollIntoView({ behavior: "instant" });
        });
      }
    });
    system.addEventListener("change", followSystem);
    return () => {
      window.removeEventListener("popstate", restore);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(alignFrame);
      system.removeEventListener("change", followSystem);
      window.clearTimeout(timer.current);
    };
  }, []);
  return (
    <Portfolio.Provider
      value={{
        lang,
        t,
        dark,
        setLanguage,
        toggleTheme,
        overlay,
        open,
        tab,
        setTab,
        navigate,
        copyEmail,
      }}
    >
      <MotionConfig reducedMotion="user" transition={{ ease, duration: 0.25 }}>
        {children}
        <div role="status" className="toast">
          {notice}
        </div>
      </MotionConfig>
    </Portfolio.Provider>
  );
}
