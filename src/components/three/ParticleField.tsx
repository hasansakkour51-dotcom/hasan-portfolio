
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
      Array.from(
        {
          length:
            PARTICLE_COUNT,
        },
        () => ({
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
        })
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
    }

    const particleGeometry =
      new THREE.BufferGeometry();

    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(
        positions,
        3
      )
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

  useFrame(
    (state, delta) => {
      if (
        !pointsRef.current
      ) {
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
       * Smooth the shared
       * interaction input.
       *
       * This works for:
       * mouse
       * touch
       * gyro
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
       * Section-aware behavior.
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

      const positionAttribute =
        geometry.getAttribute(
          "position"
        ) as THREE.BufferAttribute;

      const positions =
        positionAttribute.array as Float32Array;

      /*
       * Update particles
       * directly in the
       * BufferGeometry.
       *
       * No React state.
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
         * Ambient particle
         * motion.
         */
        const waveX =
          Math.sin(
            time *
              particle.speed +
              particle.phase
          ) *
          0.12 *
          particle.drift;

        const waveY =
          Math.cos(
            time *
              particle.speed +
              particle.phase
          ) *
          0.16 *
          particle.drift;

        /*
         * Scroll creates
         * a depth drift.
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
        const mouseDistanceX =
          baseX /
            6.5 -
          mouse.current.x;

        const mouseDistanceY =
          baseY /
            4.5 +
          mouse.current.y;

        const distance =
          Math.sqrt(
            mouseDistanceX *
              mouseDistanceX +
              mouseDistanceY *
                mouseDistanceY
          );

        const magneticStrength =
          Math.max(
            0,
            1 -
              distance
          ) *
          0.16;

        const magneticX =
          -mouseDistanceX *
          magneticStrength;

        const magneticY =
          -mouseDistanceY *
          magneticStrength;

        /*
         * Section-based
         * expansion.
         */
        const sectionX =
          baseX *
          spread;

        const sectionY =
          baseY *
          spread;

        positions[
          index
        ] =
          sectionX +
          waveX +
          magneticX +
          mouse.current.x *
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
       * Entire particle field
       * responds to interaction
       * + scroll.
       */
      const targetRotationY =
        mouse.current.x *
          0.035 +
        scroll *
          0.08;

      const targetRotationX =
        -mouse.current.y *
        0.025;

      pointsRef.current.rotation.y =
        THREE.MathUtils.lerp(
          pointsRef.current
            .rotation.y,
          targetRotationY,
          smoothing
        );

      pointsRef.current.rotation.x =
        THREE.MathUtils.lerp(
          pointsRef.current
            .rotation.x,
          targetRotationX,
          smoothing
        );

      /*
       * Very subtle continuous
       * movement.
       */
      pointsRef.current.rotation.z +=
        delta *
        0.008 *
        flow;

      /*
       * Section-based material
       * response.
       */
      if (
        materialRef.current
      ) {
        materialRef.current.opacity =
          THREE.MathUtils.lerp(
            materialRef.current
              .opacity,
            0.38 +
              flow *
                0.08,
            smoothing
          );

        materialRef.current.size =
          THREE.MathUtils.lerp(
            materialRef.current
              .size,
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
