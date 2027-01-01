"use client";

import { useEffect } from "react";

const STORAGE_KEY = "jb_visit_tracked_v1";

export function VisitTracker() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const host = window.location.hostname;
    const isLocal = host === "localhost" || host === "127.0.0.1";
    const params = new URLSearchParams(window.location.search);
    const debug = params.get("debug_track") === "1";

    if (isLocal && !debug) return;

    const refKey = params.get("ref") || params.get("utm_source") || "direct";
    const dedupValue = `${window.location.pathname}::${refKey}`;

    try {
      if (!debug && sessionStorage.getItem(STORAGE_KEY) === dedupValue) return;
      sessionStorage.setItem(STORAGE_KEY, dedupValue);
    } catch {
      // sessionStorage bloqueado (modo privado restritivo) — envia normalmente
    }

    const payload = JSON.stringify({
      path: window.location.pathname,
      search: window.location.search,
      referrer: document.referrer || "",
      screen: `${window.screen.width}x${window.screen.height}`,
      language: navigator.language || "",
    });

    const send = () => {
      if (navigator.sendBeacon) {
        const blob = new Blob([payload], { type: "application/json" });
        navigator.sendBeacon("/api/track", blob);
      } else {
        fetch("/api/track", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
        }).catch(() => {});
      }
    };

    // Adia o envio para não competir com LCP / hidratação
    const timer = window.setTimeout(send, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  return null;
}
