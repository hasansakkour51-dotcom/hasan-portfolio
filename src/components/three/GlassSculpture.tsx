
"use client";

import {
  useFrame,
} from "@react-three/fiber";

import {
  Float,
  MeshTransmissionMaterial,
} from "@react-three/drei";

import {
  useRef,
} from "react";

import * as THREE from "three";

export default function GlassSculpture() {
  const groupRef =
    useRef<THREE.Group>(null);

  const coreRef =
    useRef<THREE.Mesh>(null);

  const ringOneRef =
    useRef<THREE.Mesh>(null);

  const ringTwoRef =
    useRef<THREE.Mesh>(null);

  const ringThreeRef =
    useRef<THREE.Mesh>(null);

  useFrame(
    (state, delta) => {
      if (
        !groupRef.current
      ) {
        return;
      }

      const data =
        state.scene
          .userData;

      /*
       * Shared interaction
       * pipeline:
       *
       * mouse
       * touch
       * gyro
       * scroll
       */
      const mouseX =
        data.mouseX ??
        state.pointer.x;

      const mouseY =
        data.mouseY ??
        state.pointer.y;

      const scroll =
        data.scroll ?? 0;

      const sectionPosition =
        data.sectionPosition ??
        0;

      const sectionProgress =
        data.sectionProgress ??
        0;

      const time =
        data.time ??
        state.clock
          .elapsedTime;

      /*
       * Scroll creates a very
       * subtle depth rotation.
       */
      const scrollDepth =
        Math.sin(
          sectionPosition *
            Math.PI
        ) * 0.08;

      /*
       * Main target rotation.
       */
      const targetX =
        mouseY *
          0.18 +
        Math.sin(
          time *
            0.2
        ) *
          0.04 +
        scrollDepth;

      const targetY =
        mouseX *
          0.22 +
        scroll *
          0.12 +
        sectionProgress *
          0.035;

      const targetZ =
        Math.sin(
          time *
            0.3
        ) *
        0.06;

      /*
       * Smooth rotation.
       */
      groupRef.current.rotation.x =
        THREE.MathUtils.damp(
          groupRef.current
            .rotation.x,
          targetX,
          2.2,
          delta
        );

      groupRef.current.rotation.y =
        THREE.MathUtils.damp(
          groupRef.current
            .rotation.y,
          targetY,
          2.2,
          delta
        );

      /*
       * Vertical scroll depth +
       * ambient floating.
       */
      const targetPositionY =
        Math.sin(
          time *
            0.45
        ) *
          0.12 -
        sectionPosition *
          0.08 +
        Math.sin(
          scroll *
            Math.PI *
            2
        ) *
          0.08;

      groupRef.current.position.y =
        THREE.MathUtils.damp(
          groupRef.current
            .position.y,
          targetPositionY,
          2,
          delta
        );

      /*
       * Subtle z movement gives
       * the sculpture depth while
       * scrolling.
       */
      const targetPositionZ =
        targetZ +
        Math.sin(
          sectionPosition *
            Math.PI
        ) *
          0.08;

      groupRef.current.position.z =
        THREE.MathUtils.damp(
          groupRef.current
            .position.z,
          targetPositionZ,
          2,
          delta
        );

      /*
       * Core breathing effect.
       */
      if (
        coreRef.current
      ) {
        const pulse =
          1 +
          Math.sin(
            time *
              1.4
          ) *
            0.045;

        coreRef.current.scale.setScalar(
          pulse
        );
      }

      /*
       * Orbit animation.
       */
      if (
        ringOneRef.current
      ) {
        ringOneRef.current.rotation.z +=
          delta *
          0.16;
      }

      if (
        ringTwoRef.current
      ) {
        ringTwoRef.current.rotation.x +=
          delta *
          0.12;
      }

      if (
        ringThreeRef.current
      ) {
        ringThreeRef.current.rotation.y -=
          delta *
          0.1;
      }
    }
  );

  return (
    <group
      ref={groupRef}
      position={[
        1.8,
        0,
        -1.5,
      ]}
    >
      <Float
        speed={1}
        rotationIntensity={
          0.12
        }
        floatIntensity={
          0.16
        }
      >
        {/* Outer glass shell */}
        <mesh scale={1.35}>
          <icosahedronGeometry
            args={[
              1,
              2,
            ]}
          />

          <MeshTransmissionMaterial
            backside
            samples={8}
            resolution={256}
            transmission={1}
            thickness={0.8}
            roughness={0.12}
            ior={1.35}
            chromaticAberration={
              0.06
            }
            anisotropy={
              0.25
            }
            distortion={
              0.12
            }
            distortionScale={
              0.3
            }
            temporalDistortion={
              0.08
            }
            color="#a5b4fc"
            attenuationColor="#6366f1"
            attenuationDistance={
              1.5
            }
          />
        </mesh>

        {/* Outer wire structure */}
        <mesh scale={1.39}>
          <icosahedronGeometry
            args={[
              1,
              2,
            ]}
          />

          <meshBasicMaterial
            color="#818cf8"
            wireframe
            transparent
            opacity={0.23}
          />
        </mesh>

        {/* Inner geometric core */}
        <mesh
          ref={coreRef}
          scale={0.62}
        >
          <octahedronGeometry
            args={[
              1,
              2,
            ]}
          />

          <meshStandardMaterial
            color="#6366f1"
            emissive="#4338ca"
            emissiveIntensity={
              2.2
            }
            metalness={
              0.65
            }
            roughness={
              0.2
            }
            transparent
            opacity={0.88}
          />
        </mesh>

        <mesh scale={0.42}>
          <icosahedronGeometry
            args={[
              1,
              1,
            ]}
          />

          <meshBasicMaterial
            color="#67e8f9"
            wireframe
            transparent
            opacity={0.55}
          />
        </mesh>

        {/* Orbit rings */}
        <mesh
          ref={ringOneRef}
          rotation={[
            0.8,
            0.2,
            0,
          ]}
        >
          <torusGeometry
            args={[
              1.75,
              0.006,
              8,
              180,
            ]}
          />

          <meshBasicMaterial
            color="#818cf8"
            transparent
            opacity={0.65}
          />
        </mesh>

        <mesh
          ref={ringTwoRef}
          rotation={[
            1.2,
            0.8,
            0.6,
          ]}
        >
          <torusGeometry
            args={[
              1.95,
              0.004,
              8,
              180,
            ]}
          />

          <meshBasicMaterial
            color="#22d3ee"
            transparent
            opacity={0.48}
          />
        </mesh>

        <mesh
          ref={ringThreeRef}
          rotation={[
            0.2,
            1.2,
            0.8,
          ]}
        >
          <torusGeometry
            args={[
              2.12,
              0.003,
              8,
              180,
            ]}
          />

          <meshBasicMaterial
            color="#c4b5fd"
            transparent
            opacity={0.3}
          />
        </mesh>

        {/* Energy points */}
        <mesh
          position={[
            1.5,
            0.8,
            0.2,
          ]}
        >
          <sphereGeometry
            args={[
              0.045,
              16,
              16,
            ]}
          />

          <meshBasicMaterial
            color="#67e8f9"
          />
        </mesh>

        <mesh
          position={[
            -1.6,
            -0.5,
            0.1,
          ]}
        >
          <sphereGeometry
            args={[
              0.035,
              16,
              16,
            ]}
          />

          <meshBasicMaterial
            color="#a5b4fc"
          />
        </mesh>

        <mesh
          position={[
            0.2,
            -1.65,
            0,
          ]}
        >
          <sphereGeometry
            args={[
              0.03,
              16,
              16,
            ]}
          />

          <meshBasicMaterial
            color="#818cf8"
          />
        </mesh>
      </Float>
    </group>
  );
}
