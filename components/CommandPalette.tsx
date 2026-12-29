"use client";
import { useEffect, useState, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import {
  Download,
  Search,
  ArrowUpRight,
  ArrowDownRight,
  ArrowUp,
  CornerDownLeft,
  Languages,
  Mail,
  SunMoon,
  Layers,
  FlaskConical,
} from "lucide-react";
import { projects, sections, socialLinks } from "@/data/portfolio";
import { cvFilename, cvLink } from "./portfolioLinks";
import { Dialog } from "./Controls";
import { usePortfolio } from "./LanguageProvider";

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("ı", "i");
}
function SearchPanel() {
  const { open, t, lang, dark, navigate, copyEmail, toggleTheme, setLanguage } =
    usePortfolio();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const items = [
    ...sections.map((id, i) => ({
      label: t.nav[i],
      icon: ArrowDownRight,
      run: () => navigate(id),
    })),
    ...t.tabs.map((name, i) => ({
      label: "Lab / " + name,
      icon: FlaskConical,
      run: () => navigate("lab", i),
    })),
    ...projects.map((p, i) => ({
      label: p.name,
      icon: Layers,
      run: () => open(i),
    })),
    ...socialLinks.map(({ label, url }) => ({
      label,
      icon: ArrowUpRight,
      run: () => {
        window.open(url, "_blank", "noopener,noreferrer");
        open(null);
      },
    })),
    {
      label: t.cv + " · PDF · EN",
      icon: Download,
      run: () => {
        const link = document.createElement("a");
        link.href = cvLink;
        link.download = cvFilename;
        document.body.append(link);
        link.click();
        link.remove();
        open(null);
      },
    },
    { label: t.copyEmail, icon: Mail, run: copyEmail },
    {
      label: dark ? t.light : t.dark,
      icon: SunMoon,
      run: () => {
        toggleTheme();
        open(null);
      },
    },
    {
      label: t.language + " · " + (lang === "tr" ? "EN" : "TR"),
      icon: Languages,
      run: () => {
        setLanguage(lang === "tr" ? "en" : "tr");
        open(null);
      },
    },
    { label: t.top, icon: ArrowUp, run: () => navigate("top") },
  ].filter((item) => normalize(item.label).includes(normalize(query.trim())));
  useEffect(() => {
    list.current?.children[active]?.scrollIntoView({
      block: "nearest",
      behavior: "instant",
    });
  }, [active, query]);
  return (
    <Dialog kind="palette" label={t.command}>
      <label>
        <Search />
        <input
          type="text"
          role="combobox"
          aria-label={t.search}
          placeholder={t.search}
          aria-autocomplete="list"
          aria-expanded="true"
          aria-controls="results"
          aria-activedescendant={items.length ? "choice-" + active : undefined}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (!items.length || e.nativeEvent.isComposing) return;
            if (e.key === "Enter") {
              e.preventDefault();
              items[active].run();
            }
            if (e.key === "ArrowUp" || e.key === "ArrowDown") {
              e.preventDefault();
              setActive(
                (active + (e.key === "ArrowDown" ? 1 : -1) + items.length) %
                  items.length,
              );
            }
          }}
        />
      </label>
      <div id="results" role="listbox" aria-label={t.command} ref={list}>
        {items.map(({ label, icon: Icon, run }, i) => (
          <button
            key={label}
            role="option"
            id={"choice-" + i}
            tabIndex={-1}
            aria-selected={active === i}
            onPointerMove={(e) => {
              if (e.pointerType === "mouse") setActive(i);
            }}
            onMouseDown={(e) => e.preventDefault()}
            onClick={run}
          >
            <Icon />
            {label}
            {active === i && <CornerDownLeft />}
          </button>
        ))}
      </div>
      {!items.length && <p role="status">{t.empty}</p>}
      <div className="hints">
        <kbd>↑ ↓</kbd>
        {t.move}
        <kbd>↵</kbd>
        {t.select}
        <kbd>Esc</kbd>
        {t.close}
      </div>
    </Dialog>
  );
}
export default function CommandPalette() {
  const { overlay, open } = usePortfolio();
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!e.repeat) open(overlay === "commands" ? null : "commands");
      }
    }
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [open, overlay]);
  return (
    <AnimatePresence>
      {overlay === "commands" && <SearchPanel />}
    </AnimatePresence>
  );
}
