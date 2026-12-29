"use client";

import { useEffect } from "react";

export default function WebAnalytics({
  token,
  origin,
}: {
  token: string;
  origin: string;
}) {
  useEffect(() => {
    // Keep preview traffic out of the production site's statistics.
    if (
      window.location.origin !== origin ||
      document.querySelector("script[data-cf-beacon]")
    )
      return;

    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://static.cloudflareinsights.com/beacon.min.js";
    script.dataset.cfBeacon = JSON.stringify({ token });
    document.body.append(script);
  }, [origin, token]);

  return null;
}
