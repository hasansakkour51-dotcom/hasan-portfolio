"use client";

import { useEffect, useState } from "react";
import "./Preloader.css";

type PreloaderState = "visible" | "leaving" | "hidden";

export default function Preloader() {
  const [state, setState] = useState<PreloaderState>("visible");

  useEffect(() => {
    let leaveTimer: ReturnType<typeof setTimeout> | undefined;
    let removeTimer: ReturnType<typeof setTimeout> | undefined;
    let safetyTimer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;

    const startedAt = Date.now();
    const fontReady = document.fonts?.ready ?? Promise.resolve();
    const safetyTimeout = new Promise<void>((resolve) => {
      safetyTimer = window.setTimeout(resolve, 1500);
    });

    Promise.race([fontReady, safetyTimeout]).then(() => {
      if (safetyTimer) window.clearTimeout(safetyTimer);
      if (cancelled) return;

      const elapsed = Date.now() - startedAt;
      const minimumDisplayTime = 850;
      const remainingTime = Math.max(0, minimumDisplayTime - elapsed);

      leaveTimer = window.setTimeout(() => {
        setState("leaving");
        removeTimer = window.setTimeout(() => {
          setState("hidden");
        }, 550);
      }, remainingTime);
    });

    return () => {
      cancelled = true;
      if (leaveTimer) window.clearTimeout(leaveTimer);
      if (removeTimer) window.clearTimeout(removeTimer);
      if (safetyTimer) window.clearTimeout(safetyTimer);
    };
  }, []);

  if (state === "hidden") return null;

  return (
    <div
      className={`site-preloader${state === "leaving" ? " is-leaving" : ""}`}
      role="status"
      aria-label="Loading portfolio"
      aria-live="polite"
    >
      <div className="preloader-content">
        <div className="preloader-mark" aria-hidden="true">
          <span>S</span>
          <i />
          <span>H</span>
        </div>

        <div className="preloader-name">HASAN SAQOUR</div>
        <div className="preloader-caption">DIGITAL EXPERIENCES · BUILT WITH INTENT</div>

        <div className="preloader-track" aria-hidden="true">
          <span />
        </div>
      </div>

      <span className="preloader-index" aria-hidden="true">HS / 01</span>
    </div>
  );
}
