"use client";
import { Menu, ArrowDownRight } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { sections, profile } from "@/data/portfolio";
import { usePortfolio } from "./LanguageProvider";
import { Commands, Preferences, Dialog } from "./Controls";

export default function Header() {
  const { t, overlay, open, navigate } = usePortfolio();
  const [raised, setRaised] = useState(false);
  useEffect(() => {
    const scroll = () => setRaised(scrollY > 24);
    scroll();
    const wide = matchMedia("(min-width: 761px)");
    const dismiss = () => {
      if (wide.matches && overlay === "menu") open(null);
    };
    wide.addEventListener("change", dismiss);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      wide.removeEventListener("change", dismiss);
      window.removeEventListener("scroll", scroll);
    };
  }, [overlay, open]);
  return (
    <>
      <a className="skip" href="#top">
        {t.skip}
      </a>
      <header className={raised ? "raised" : ""}>
        <a href="#top" className="monogram" aria-label={profile.name}>
          <svg viewBox="0 0 42 26" fill="currentColor" aria-hidden="true">
            <path d="M2 2h17v5H2zm0 8.5h14v5H2zM2 19h17v5H2zM21 2h5.4v9L34 2h6.8l-9.3 10.5L41 24h-7l-7.6-9.6V24H21z" />
          </svg>
        </a>
        <nav aria-label={t.menu}>
          {sections.map(
            (id, i) =>
              id !== "stack" && (
                <a href={"#" + id} key={id}>
                  {t.nav[i]}
                </a>
              ),
          )}
        </nav>
        <div className="utilities">
          <Commands />
          <Preferences />
          <button
            className="icon hamburger"
            onClick={() => open("menu")}
            aria-label={t.menu}
            aria-haspopup="dialog"
            aria-expanded={overlay === "menu"}
          >
            <Menu />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {overlay === "menu" && (
          <Dialog kind="menu" label={t.menu}>
            <h3>{t.menu}</h3>
            {sections.map((id, i) => (
              <button key={id} onClick={() => navigate(id)}>
                {t.nav[i]}
                <ArrowDownRight />
              </button>
            ))}
          </Dialog>
        )}
      </AnimatePresence>
    </>
  );
}
