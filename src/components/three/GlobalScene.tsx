"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";

import ParticleField from "./ParticleField";
import GlassSculpture from "./GlassSculpture";
import SceneController from "./SceneController";

type CanvasDpr = number | [number, number];

export default function GlobalScene() {
  const [dpr, setDpr] = useState<CanvasDpr>([1, 1.2]);
  const [isPageVisible, setIsPageVisible] = useState(true);

  useEffect(() => {
    const mobileViewport = window.matchMedia("(max-width: 767px)");

    const updateDpr = () => {
      // Keep the existing desktop/tablet DPR range unchanged.
      setDpr(mobileViewport.matches ? 1 : [1, 1.2]);
    };

    const updateVisibility = () => {
      setIsPageVisible(!document.hidden);
    };

    updateDpr();
    updateVisibility();

    mobileViewport.addEventListener("change", updateDpr);
    document.addEventListener("visibilitychange", updateVisibility);

    return () => {
      mobileViewport.removeEventListener("change", updateDpr);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    >
      <Canvas
        dpr={dpr}
        frameloop={isPageVisible ? "always" : "never"}
        camera={{
          position: [0, 0, 7],
          fov: 50,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference:
            "high-performance",
        }}
      >
        <Suspense fallback={null}>
          <ambientLight
            intensity={0.3}
          />

          <pointLight
            position={[
              3,
              2,
              4,
            ]}
            intensity={10}
            color="#6366F1"
          />

          <pointLight
            position={[
              -3,
              -1,
              3,
            ]}
            intensity={7}
            color="#06B6D4"
          />

          <SceneController />

          <ParticleField />

          <GlassSculpture />
        </Suspense>
      </Canvas>
    </div>
  );
}
