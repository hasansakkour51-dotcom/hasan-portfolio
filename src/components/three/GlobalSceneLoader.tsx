"use client";

import { useEffect, useState } from "react";
import GlobalScene from "./GlobalScene";

export default function GlobalSceneLoader() {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const loadScene = () => {
      if (!cancelled) {
        setShouldLoad(true);
      }
    };

    if (
      typeof window !== "undefined" &&
      "requestIdleCallback" in window
    ) {
      const idleId = window.requestIdleCallback(loadScene, {
        timeout: 1500,
      });

      return () => {
        cancelled = true;
        window.cancelIdleCallback(idleId);
      };
    }

    const timeoutId = setTimeout(loadScene, 800);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, []);

  if (!shouldLoad) {
    return null;
  }

  return <GlobalScene />;
}