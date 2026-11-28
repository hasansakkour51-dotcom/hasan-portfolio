"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

import ParticleField from "./ParticleField";
import GlassSculpture from "./GlassSculpture";
import SceneController from "./SceneController";

export default function GlobalScene() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    >
      <Canvas
        dpr={[1, 1.35]}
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