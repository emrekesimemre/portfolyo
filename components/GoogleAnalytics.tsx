"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { measurement, privacyLinks, profile, services, type Language } from "@/data/portfolio";
import { cvLink } from "./portfolioLinks";

const id = "G-VRLKBKJ7YM";
const key = "analytics-choice";
type Choice = "yes" | "no" | "ask";
const disabled = `ga-disable-${id}`;
type Browser = Window & { dataLayer?: unknown[]; [disabled]?: boolean };

function start() {
  const browser = window as Browser;
  browser[disabled] = false;
  const queue = browser.dataLayer ??= [];
  function tag(...args: unknown[]) {
    // The Google tag consumes Arguments objects.
    // eslint-disable-next-line prefer-rest-params
    if (args.length) queue.push(arguments);
  }
  if (!document.getElementById(id)) {
    tag("consent", "default", {
      analytics_storage: "granted", ad_storage: "denied",
      ad_user_data: "denied", ad_personalization: "denied",
    });
    tag("js", new Date());
    tag("config", id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: "none",
      page_location: location.origin + location.pathname,
    });
    const script = document.createElement("script");
    script.id = id;
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.append(script);
  }
  function click(event: MouseEvent) {
    const link = event.target instanceof Element ? event.target.closest("a") : null;
    if (!link || browser[disabled]) return;
    let name;
    if (link.href === services.whatsappUrl) name = "whatsapp_click";
    else if (link.protocol === "mailto:") name = "email_click";
    else if (link.href === location.origin + cvLink) name = "cv_download";
    if (name) tag("event", name, { send_to: id, page_location: location.origin + location.pathname });
  }
  document.addEventListener("click", click, true);
  return () => document.removeEventListener("click", click, true);
}

function stop() {
  (window as Browser)[disabled] = true;
  for (const name of ["_ga", "_ga_" + id.slice(2)]) {
    document.cookie = name + "=; Max-Age=0; Path=/";
  }
  location.reload();
}

export default function GoogleAnalytics() {
  const [choice, setChoice] = useState<Choice>();
  const [editing, setEditing] = useState(false);
  const [lang, setLang] = useState<Language>("tr");

  const path = usePathname();
  useEffect(() => {
    function languageChanged() {
      const language = document.querySelector("main[lang]")?.getAttribute("lang") || document.documentElement.lang;
      setLang(language === "en" ? "en" : "tr");
    }
    const observer = new MutationObserver(languageChanged);
    observer.observe(document.documentElement, { attributeFilter: ["lang"] });
    languageChanged();
    return () => observer.disconnect();
  }, [path]);

  useEffect(() => {
    if (location.origin !== profile.url) return;
    function sync() {
      let value;
      try { value = localStorage.getItem(key); } catch {}
      setChoice(value === "yes" || value === "no" ? value : "ask");
    }
    function onStorage(event: StorageEvent) {
      if (event.key !== key && event.key !== null) return;
      if (event.newValue !== "yes" && document.getElementById(id)) stop();
      else sync();
    }
    sync();
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    if (choice === "yes") return start();
  }, [choice]);

  function choose(next: "yes" | "no") {
    try { localStorage.setItem(key, next); } catch {}
    setEditing(false);
    setChoice(next);
    if (choice === "yes" && next === "no") stop();
  }

  if (!choice) return null;
  if (choice !== "ask" && !editing) return (
    <button lang={lang} className="mx-auto block p-5 text-sm underline" onClick={() => setEditing(true)}>
      {measurement.settings[lang]}
    </button>
  );
  return (
    <aside lang={lang} aria-label={measurement.settings[lang]} className="frame fixed bottom-4 left-1/2 z-50 max-h-[60dvh] w-[92%] max-w-xl -translate-x-1/2 overflow-auto p-5 text-sm">
      <p>{measurement.message[lang]}{" "}
        <a className="underline" href={privacyLinks[lang].href}>{privacyLinks[lang].label}</a>
      </p>
      <div className="mt-3 flex gap-3">
        <button className="btn frame" onClick={() => choose("no")}>{measurement.reject[lang]}</button>
        <button className="btn frame" onClick={() => choose("yes")}>{measurement.accept[lang]}</button>
      </div>
    </aside>
  );
}
