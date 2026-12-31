"use client";

import { useEffect } from "react";

/**
 * Reports the visit to /api/visit, once per browser tab. Opening any page with ?me=1 turns it
 * off for good in that browser (my own visits), ?me=0 turns it back on.
 */
export default function VisitBeacon() {
  useEffect(() => {
    try {
      const me = new URLSearchParams(location.search).get("me");
      if (me === "1") localStorage.setItem("visit:me", "1");
      if (me === "0") localStorage.removeItem("visit:me");
      if (localStorage.getItem("visit:me") || sessionStorage.getItem("visit:sent")) return;
      if (navigator.webdriver) return;
      sessionStorage.setItem("visit:sent", "1");
      navigator.sendBeacon(
        "/api/visit",
        JSON.stringify({ path: location.pathname, referrer: document.referrer }),
      );
    } catch {
      // storage blocked: no notification, and nothing breaks
    }
  }, []);
  return null;
}
