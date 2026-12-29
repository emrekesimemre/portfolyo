"use client";
import Image from "next/image";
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
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: profile.timezone,
      timeStyle: "short",
      hourCycle: "h23",
    });
    let timer: number;
    function tick() {
      const now = new Date();
      setTime(formatter.format(now));
      timer = window.setTimeout(tick, 60_000 - (now.getTime() % 60_000));
    }
    tick();
    return () => window.clearTimeout(timer);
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
      <section className="hero" aria-labelledby="headline">
        <div className="intro">
          <div className="status">
            <i />
            {t.status}
            <IstanbulClock />
          </div>
          <div className="hero-role">
            <strong>{profile.name}</strong> · {t.heroRole}
          </div>
          <h1 id="headline">{t.headline}</h1>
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
        <Image
          className="art"
          src="/layers.svg"
          width={620}
          height={500}
          alt=""
          loading="eager"
          fetchPriority="high"
        />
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
