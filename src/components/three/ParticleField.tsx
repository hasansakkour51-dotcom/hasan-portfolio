"use client";

import {
  useMemo,
  useRef,
} from "react";

import {
  useFrame,
} from "@react-three/fiber";

import * as THREE from "three";

const PARTICLE_COUNT = 900;

const SECTION_SPREAD = [
  1,
  1.12,
  0.82,
  1.05,
  0.92,
  0.9,
];

const SECTION_FLOW = [
  1,
  1.35,
  0.75,
  1.1,
  0.9,
  0.85,
];

interface ParticleData {
  speed: number;
  phase: number;
  depth: number;
  drift: number;
}

function getSectionValue(
  position: number,
  values: number[]
) {
  const safePosition =
    THREE.MathUtils.clamp(
      position,
      0,
      values.length - 1
    );

  const index =
    Math.floor(
      safePosition
    );

  const nextIndex =
    Math.min(
      index + 1,
      values.length - 1
    );

  const progress =
    THREE.MathUtils.smoothstep(
      safePosition -
        index,
      0,
      1
    );

  return THREE.MathUtils.lerp(
    values[index],
    values[nextIndex],
    progress
  );
}

export default function ParticleField() {
  const pointsRef =
    useRef<THREE.Points>(null);

  const materialRef =
    useRef<THREE.PointsMaterial>(
      null
    );

  const mouse =
    useRef(
      new THREE.Vector2()
    );

  const targetMouse =
    useRef(
      new THREE.Vector2()
    );

  const {
    geometry,
    basePositions,
    particleData,
  } = useMemo(() => {
    const positions =
      new Float32Array(
        PARTICLE_COUNT *
          3
      );

    const base =
      new Float32Array(
        PARTICLE_COUNT *
          3
      );

    const data =
      new Array<ParticleData>(
        PARTICLE_COUNT
      );

    for (
      let i = 0;
      i <
      PARTICLE_COUNT;
      i++
    ) {
      const index =
        i * 3;

      const x =
        (Math.random() -
          0.5) *
        13;

      const y =
        (Math.random() -
          0.5) *
        9;

      const z =
        (Math.random() -
          0.5) *
        10;

      positions[
        index
      ] = x;

      positions[
        index + 1
      ] = y;

      positions[
        index + 2
      ] = z;

      base[
        index
      ] = x;

      base[
        index + 1
      ] = y;

      base[
        index + 2
      ] = z;

      data[i] = {
        speed:
          0.15 +
          Math.random() *
            0.45,

        phase:
          Math.random() *
          Math.PI *
          2,

        depth:
          Math.random(),

        drift:
          0.3 +
          Math.random() *
            0.7,
      };
    }

    const particleGeometry =
      new THREE.BufferGeometry();

    const positionAttribute =
      new THREE.BufferAttribute(
        positions,
        3
      ).setUsage(THREE.DynamicDrawUsage);

    particleGeometry.setAttribute(
      "position",
      positionAttribute
    );

    return {
      geometry:
        particleGeometry,

      basePositions:
        base,

      particleData:
        data,
    };
  }, []);

  // The particle buffer is stable for the component lifetime.
  // Cache its typed array once instead of looking it up every frame.
  const positionAttribute =
    geometry.getAttribute(
      "position"
    ) as THREE.BufferAttribute;

  const positions =
    positionAttribute.array as Float32Array;

  useFrame(
    (state, delta) => {
      const points =
        pointsRef.current;

      if (!points) {
        return;
      }

      const sceneData =
        state.scene
          .userData;

      const mouseX =
        sceneData.mouseX ??
        state.pointer.x;

      const mouseY =
        sceneData.mouseY ??
        state.pointer.y;

      const scroll =
        sceneData.scroll ??
        0;

      const time =
        sceneData.time ??
        state.clock
          .elapsedTime;

      const sectionPosition =
        sceneData.sectionPosition ??
        scroll * 4;

      /*
       * Smooth shared
       * interaction input.
       */
      const smoothing =
        1 -
        Math.exp(
          -delta *
            3
        );

      targetMouse.current.set(
        mouseX,
        mouseY
      );

      mouse.current.lerp(
        targetMouse.current,
        smoothing *
          0.7
      );

      /*
       * Calculate section
       * values only once per
       * frame.
       */
      const spread =
        getSectionValue(
          sectionPosition,
          SECTION_SPREAD
        );

      const flow =
        getSectionValue(
          sectionPosition,
          SECTION_FLOW
        );

      /*
       * Cache mouse values.
       *
       * This avoids repeated
       * ref/property lookups
       * inside the 900-particle
       * loop.
       */
      const currentMouseX =
        mouse.current.x;

      const currentMouseY =
        mouse.current.y;

      /*
       * Precalculate values
       * used by every particle.
       */
      const mouseXScale =
        currentMouseX;

      const mouseYScale =
        currentMouseY;

      const inverseX =
        1 / 6.5;

      const inverseY =
        1 / 4.5;

      /*
       * Update particles.
       *
       * The visual formula remains
       * the same, but we avoid
       * sqrt() for every particle.
       */
      for (
        let i = 0;
        i <
        PARTICLE_COUNT;
        i++
      ) {
        const index =
          i * 3;

        const baseX =
          basePositions[
            index
          ];

        const baseY =
          basePositions[
            index + 1
          ];

        const baseZ =
          basePositions[
            index + 2
          ];

        const particle =
          particleData[
            i
          ];

        /*
         * Ambient motion.
         */
        const waveTime =
          time *
            particle.speed +
          particle.phase;

        const waveX =
          Math.sin(
            waveTime
          ) *
          0.12 *
          particle.drift;

        const waveY =
          Math.cos(
            waveTime
          ) *
          0.16 *
          particle.drift;

        /*
         * Scroll depth.
         */
        const scrollDrift =
          scroll *
          (0.25 +
            particle.depth *
              0.45);

        /*
         * Interactive magnetic
         * response.
         */
        const distanceX =
          baseX *
            inverseX -
          currentMouseX;

        const distanceY =
          baseY *
            inverseY +
          currentMouseY;

        /*
         * Instead of:
         *
         * sqrt(x² + y²)
         *
         * compare squared
         * distance first.
         *
         * This avoids one expensive
         * sqrt operation per particle.
         */
        const distanceSquared =
          distanceX *
            distanceX +
          distanceY *
            distanceY;

        let magneticStrength =
          0;

        if (
          distanceSquared <
          1
        ) {
          /*
           * sqrt is only calculated
           * for particles actually
           * inside the magnetic
           * influence.
           *
           * Most particles skip it.
           */
          const distance =
            Math.sqrt(
              distanceSquared
            );

          magneticStrength =
            (1 -
              distance) *
            0.16;
        }

        const magneticX =
          -distanceX *
          magneticStrength;

        const magneticY =
          -distanceY *
          magneticStrength;

        /*
         * Section expansion.
         */
        const sectionX =
          baseX *
          spread;

        const sectionY =
          baseY *
          spread;

        /*
         * Same final positions
         * as before.
         */
        positions[
          index
        ] =
          sectionX +
          waveX +
          magneticX +
          currentMouseX *
            particle.depth *
            0.12;

        positions[
          index + 1
        ] =
          sectionY +
          waveY +
          magneticY -
          scrollDrift *
            0.08;

        /*
         * Z movement.
         */
        positions[
          index + 2
        ] =
          baseZ +
          Math.sin(
            time *
              0.25 +
              particle.phase
          ) *
            0.12 +
          Math.cos(
            time *
              0.18 +
              particle.phase
          ) *
            0.08;
      }

      positionAttribute.needsUpdate =
        true;

      /*
       * Whole particle field
       * interaction.
       */
      const targetRotationY =
        currentMouseX *
          0.035 +
        scroll *
          0.08;

      const targetRotationX =
        -currentMouseY *
        0.025;

      points.rotation.y =
        THREE.MathUtils.lerp(
          points.rotation.y,
          targetRotationY,
          smoothing
        );

      points.rotation.x =
        THREE.MathUtils.lerp(
          points.rotation.x,
          targetRotationX,
          smoothing
        );

      /*
       * Very subtle continuous
       * rotation.
       */
      points.rotation.z +=
        delta *
        0.008 *
        flow;

      /*
       * Section-based material
       * response.
       */
      const material =
        materialRef.current;

      if (material) {
        material.opacity =
          THREE.MathUtils.lerp(
            material.opacity,
            0.38 +
              flow *
                0.08,
            smoothing
          );

        material.size =
          THREE.MathUtils.lerp(
            material.size,
            0.016 +
              flow *
                0.002,
            smoothing
          );
      }
    }
  );

  return (
    <points
      ref={pointsRef}
      geometry={geometry}
    >
      <pointsMaterial
        ref={
          materialRef
        }
        size={0.018}
        color="#9fa8ff"
        transparent
        opacity={0.46}
        sizeAttenuation
        depthWrite={
          false
        }
        blending={
          THREE.AdditiveBlending
        }
      />
    </points>
  );
}