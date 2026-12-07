
"use client";

import {
  useEffect,
  useState,
  type ComponentType,
} from "react";

export default function GlobalSceneLoader() {
  const [SceneComponent, setSceneComponent] =
    useState<ComponentType | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadScene = async () => {
      if (cancelled) return;

      try {
        const module = await import("./GlobalScene");

        if (!cancelled) {
          setSceneComponent(() => module.default);
        }
      } catch (error) {
        if (!cancelled) {
          console.error(
            "Failed to load the 3D scene:",
            error
          );
        }
      }
    };

    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(
        () => {
          void loadScene();
        },
        {
          timeout: 2000,
        }
      );

      return () => {
        cancelled = true;
        window.cancelIdleCallback(idleId);
      };
    }

    const timeoutId: ReturnType<typeof setTimeout> =
      setTimeout(() => {
        void loadScene();
      }, 1000);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, []);

  if (!SceneComponent) {
    return null;
  }

  return <SceneComponent />;
}
