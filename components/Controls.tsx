"use client";
import { useId, useLayoutEffect, useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, Link2, Moon, Sun, X } from "lucide-react";
import { copyText, usePortfolio } from "./LanguageProvider";
import { spring } from "./motion";
import { profile } from "@/data/portfolio";

export function Preferences() {
  const { t, lang, setLanguage, toggleTheme, dark } = usePortfolio();
  const id = useId();
  const label = dark ? t.light : t.dark;
  return (
    <>
      <div className="languages" role="group" aria-label={t.language}>
        {(["tr", "en"] as const).map((code) => (
          <button
            key={code}
            lang={code}
            aria-label={code === "tr" ? "TR · Türkçe" : "EN · English"}
            aria-pressed={lang === code}
            onClick={() => setLanguage(code)}
          >
            {lang === code && <motion.span layoutId={id} transition={spring} />}
            <b>{code.toUpperCase()}</b>
          </button>
        ))}
      </div>
      <button
        className="icon theme"
        aria-label={label}
        title={label}
        onClick={toggleTheme}
      >
        <Moon className="moon" />
        <Sun className="sun" />
      </button>
    </>
  );
}

export function Commands({ hint = false }: { hint?: boolean }) {
  const { t, open } = usePortfolio();
  return (
    <button
      className="command"
      aria-label={hint ? undefined : "⌘K " + t.command}
      aria-haspopup="dialog"
      aria-keyshortcuts="Meta+k Control+k"
      onClick={() => open("commands")}
    >
      <kbd>⌘K</kbd>
      {hint && " " + t.command}
    </button>
  );
}

export function CopyButton({ code }: { code?: string }) {
  const { t } = usePortfolio();
  const [state, setState] = useState<"copied" | "failed" | null>(null);
  const timer = useRef<number>(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  async function copy() {
    const success = await copyText(code ?? profile.email);
    setState(success ? "copied" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState(null), 1800);
  }
  return (
    <button
      className={code ? "snippet" : "btn email"}
      onClick={copy}
      aria-label={
        code
          ? code + " " + (state ? t[state] : t.copy)
          : state
            ? t[state]
            : profile.email + " " + t.copyEmail
      }
    >
      {code && <code>{code}</code>}
      <span className="copy-label" aria-live="polite">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={state ?? "idle"}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
          >
            {state === "copied" ? <Check /> : <Copy />}
            {state ? t[state] : !code && profile.email}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}

export function ShareLink({ href }: { href: string }) {
  const { t } = usePortfolio();
  const [result, setResult] = useState<"copied" | "failed" | null>(null);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const label = result ? t[result] : t.copyLink;
  async function copy() {
    const url = new URL(href, location.href);
    const ok = await copyText(url.href);
    setResult(ok ? "copied" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setResult(null), 1800);
  }
  return (
    <button
      className="icon share-link"
      onClick={copy}
      title={label}
      aria-label={label}
    >
      {result === "copied" ? <Check /> : <Link2 />}
      <span role="status" className="share-status">
        {result && label}
      </span>
    </button>
  );
}

// A case opened from the palette should return to the original control.
const returnTargets = new WeakMap<Element, HTMLElement>();

export function Dialog({
  kind,
  label,
  children,
}: {
  kind: "menu" | "palette" | "sheet";
  label: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t, open } = usePortfolio();
  useLayoutEffect(() => {
    const dialog = ref.current!;
    const focused = document.activeElement;
    const parent = focused?.closest("dialog");
    const previous =
      (parent
        ? returnTargets.get(parent)
        : focused instanceof HTMLElement && focused !== document.body
          ? focused
          : null) ?? document.querySelector<HTMLElement>("header .command");
    if (previous) returnTargets.set(dialog, previous);
    dialog.showModal();
    dialog
      .querySelector<HTMLElement>("input, [data-close]")
      ?.focus({ preventScroll: true });
    return () => {
      dialog.close();
      if (
        !document.querySelector("dialog[open]") &&
        previous instanceof HTMLElement &&
        previous.isConnected
      )
        previous.focus({ preventScroll: true });
    };
  }, []);
  return (
    <motion.dialog
      ref={ref}
      aria-label={label}
      className={"overlay backdrop-blur-md " + kind}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      onCancel={(e) => {
        e.preventDefault();
        open(null);
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) open(null);
      }}
    >
      <motion.div
        className="panel"
        initial={kind === "sheet" ? { x: "100%" } : { y: -14 }}
        animate={{ x: 0, y: 0 }}
        exit={kind === "sheet" ? { x: "100%" } : { y: -10 }}
      >
        {children}
        <button
          className="icon close"
          data-close
          aria-label={t.close}
          onClick={() => open(null)}
        >
          <X />
        </button>
      </motion.div>
    </motion.dialog>
  );
}
