
"use client";

import { useEffect, useState } from "react";
import "./Preloader.css";

type PreloaderState = "visible" | "leaving" | "hidden";

export default function Preloader() {
  const [state, setState] =
    useState<PreloaderState>("visible");

    useEffect(() => {
      const leaveTimer = window.setTimeout(() => {
        setState("leaving");
    
        const hideTimer = window.setTimeout(() => {
          setState("hidden");
        }, 550);
    
        // Keep the second timer available for cleanup.
        cleanupHideTimer = hideTimer;
      }, 350);
    
      let cleanupHideTimer: number | undefined;
    
      return () => {
        window.clearTimeout(leaveTimer);
    
        if (cleanupHideTimer !== undefined) {
          window.clearTimeout(cleanupHideTimer);
        }
      };
    }, []);

  if (state === "hidden") {
    return null;
  }

  return (
    <div
      className={`site-preloader${
        state === "leaving" ? " is-leaving" : ""
      }`}
      role="status"
      aria-label="Loading portfolio"
      aria-live="polite"
    >
      <div className="preloader-content">
        <div
          className="preloader-mark"
          aria-hidden="true"
        >
          <span>S</span>
          <i />
          <span>H</span>
        </div>

        <div className="preloader-name">
          HASAN SAQOUR
        </div>

        <div className="preloader-caption">
          DIGITAL EXPERIENCES · BUILT WITH INTENT
        </div>

        <div
          className="preloader-track"
          aria-hidden="true"
        >
          <span />
        </div>
      </div>

      <span
        className="preloader-index"
        aria-hidden="true"
      >
        HS / 01
      </span>
    </div>
  );
}
