"use client";
import { useState, useEffect } from "react";
import {
  ArrowDown,
  BriefcaseBusiness,
  Languages,
  MapPin,
  Layers,
  Clock3,
} from "lucide-react";
import { profile } from "@/data/portfolio";
import { Commands, CopyButton } from "./Controls";
import { usePortfolio } from "./LanguageProvider";

function IstanbulClock() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: profile.timezone,
      timeStyle: "medium",
      hourCycle: "h23",
    });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <time title={profile.timezone}>
      <Clock3 />
      {time}
    </time>
  );
}
export default function Hero() {
  const { t } = usePortfolio();
  return (
    <>
      <section className="hero" aria-labelledby="name">
        <div className="intro">
          <div className="status">
            <i />
            {t.status}
            <IstanbulClock />
          </div>
          <h1 id="name">
            {profile.name}
            <span aria-hidden="true">.</span>
          </h1>
          <p>{t.intro}</p>
          <div className="actions">
            <a href="#work" className="btn primary">
              {t.view}
              <ArrowDown />
            </a>
            <CopyButton />
            <Commands hint />
          </div>
        </div>
        <div className="art" aria-hidden="true" />
      </section>
      <ul className="summary">
        <li>
          <BriefcaseBusiness />
          {t.years}
        </li>
        <li>
          <Languages />
          {t.interfaces}
        </li>
        <li>
          <MapPin />
          {profile.city} · {profile.remote}
        </li>
        <li lang="en">
          <Layers />
          {profile.focus}
        </li>
      </ul>
    </>
  );
}
