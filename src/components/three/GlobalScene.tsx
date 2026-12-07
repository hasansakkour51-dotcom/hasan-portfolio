
"use client";

import { Canvas } from "@react-three/fiber";

import {
  Suspense,
  useEffect,
  useState,
} from "react";

import ParticleField from "./ParticleField";
import GlassSculpture from "./GlassSculpture";
import SceneController from "./SceneController";

type CanvasDpr = number | [number, number];

export default function GlobalScene() {
  const [dpr, setDpr] = useState<CanvasDpr>([1, 1.2]);

  const [isPageVisible, setIsPageVisible] = useState(true);

  const [isMobile, setIsMobile] = useState(false);

  const [isSceneVisible, setIsSceneVisible] = useState(true);

  useEffect(() => {
    const mobileViewport = window.matchMedia(
      "(max-width: 767px)"
    );

    const updateDevice = () => {
      const mobile = mobileViewport.matches;

      setIsMobile(mobile);

      setDpr(mobile ? 0.85 : [1, 1.2]);
    };

    const updateVisibility = () => {
      setIsPageVisible(!document.hidden);
    };

    updateDevice();
    updateVisibility();

    mobileViewport.addEventListener(
      "change",
      updateDevice
    );

    document.addEventListener(
      "visibilitychange",
      updateVisibility
    );

    let observer: IntersectionObserver | null = null;

    const canvasContainer = document.querySelector(
      "[data-global-scene]"
    );

    if (canvasContainer) {
      observer = new IntersectionObserver(
        ([entry]) => {
          setIsSceneVisible(entry.isIntersecting);
        },
        {
          threshold: 0,
        }
      );

      observer.observe(canvasContainer);
    }

    return () => {
      mobileViewport.removeEventListener(
        "change",
        updateDevice
      );

      document.removeEventListener(
        "visibilitychange",
        updateVisibility
      );

      observer?.disconnect();
    };
  }, []);

  const shouldRender =
    isPageVisible && isSceneVisible;

  return (
    <div
      data-global-scene
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    >
      <Canvas
        dpr={dpr}
        frameloop={shouldRender ? "always" : "never"}
        camera={{
          position: [0, 0, 7],
          fov: 50,
        }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} />

          <pointLight
            position={[3, 2, 4]}
            intensity={10}
            color="#6366F1"
          />

          <pointLight
            position={[-3, -1, 3]}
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
