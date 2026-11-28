"use client";

import {
  useFrame,
  useThree,
} from "@react-three/fiber";

import {
  useEffect,
  useRef,
} from "react";

import * as THREE from "three";

const SECTION_IDS = [
  "home",
  "architecture",
  "projects",
  "about",
  "recommendation",
  "contact",
];

export default function SceneController() {
  const { camera } = useThree();

  const mouse = useRef(
    new THREE.Vector2(0, 0)
  );

  const targetMouse = useRef(
    new THREE.Vector2(0, 0)
  );

  const scroll = useRef(0);
  const targetScroll = useRef(0);

  // Current and target position between page sections.
  const sectionPosition = useRef(0);
  const targetSectionPosition = useRef(0);

  useEffect(() => {
    const updatePagePosition = () => {
      const maxScroll =
        document.documentElement.scrollHeight -
        window.innerHeight;

      targetScroll.current =
        maxScroll > 0
          ? window.scrollY / maxScroll
          : 0;

      // Use the center of the viewport to detect
      // which section is currently in focus.
      const viewportCenter =
        window.scrollY +
        window.innerHeight * 0.5;

      const sections = SECTION_IDS
        .map((id) => document.getElementById(id))
        .filter(
          (section): section is HTMLElement =>
            section !== null
        );

      if (sections.length === 0) return;

      let currentIndex = 0;

      for (
        let i = 0;
        i < sections.length;
        i++
      ) {
        if (
          viewportCenter >=
          sections[i].offsetTop
        ) {
          currentIndex = i;
        } else {
          break;
        }
      }

      const currentSection =
        sections[currentIndex];

      const nextSection =
        sections[currentIndex + 1];

      const currentTop =
        currentSection.offsetTop;

      const nextTop = nextSection
        ? nextSection.offsetTop
        : currentTop +
          currentSection.offsetHeight;

      const distance = Math.max(
        nextTop - currentTop,
        1
      );

      const progress = THREE.MathUtils.clamp(
        (viewportCenter - currentTop) /
          distance,
        0,
        1
      );

      targetSectionPosition.current =
        currentIndex + progress;
    };

    const handleMouseMove = (
      event: MouseEvent
    ) => {
      targetMouse.current.x =
        (event.clientX /
          window.innerWidth -
          0.5) *
        2;

      targetMouse.current.y =
        (event.clientY /
          window.innerHeight -
          0.5) *
        2;
    };

    window.addEventListener(
      "mousemove",
      handleMouseMove,
      { passive: true }
    );

    window.addEventListener(
      "scroll",
      updatePagePosition,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      updatePagePosition
    );

    updatePagePosition();

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );

      window.removeEventListener(
        "scroll",
        updatePagePosition
      );

      window.removeEventListener(
        "resize",
        updatePagePosition
      );
    };
  }, []);

  useFrame((state, delta) => {
    const smoothing =
      1 - Math.pow(0.001, delta);

    // Smooth mouse movement.
    mouse.current.lerp(
      targetMouse.current,
      smoothing * 0.12
    );

    // Smooth global scroll progress.
    scroll.current = THREE.MathUtils.lerp(
      scroll.current,
      targetScroll.current,
      smoothing * 0.08
    );

    // Smooth section transitions.
    sectionPosition.current =
      THREE.MathUtils.lerp(
        sectionPosition.current,
        targetSectionPosition.current,
        smoothing * 0.07
      );

    const time =
      state.clock.elapsedTime;

    // Camera parallax.
    camera.position.x =
      mouse.current.x * 0.18;

    camera.position.y =
      -mouse.current.y * 0.12;

    camera.position.z =
      7 + scroll.current * 0.55;

    camera.lookAt(0, 0, 0);

    // Shared state for the entire 3D world.
    const sceneData = state.scene.userData;

    sceneData.mouseX = mouse.current.x;
    sceneData.mouseY = mouse.current.y;

    sceneData.scroll = scroll.current;
    sceneData.time = time;

    sceneData.sectionPosition =
      sectionPosition.current;

    sceneData.sectionIndex = Math.min(
      Math.floor(sectionPosition.current),
      SECTION_IDS.length - 1
    );

    sceneData.sectionProgress =
      sectionPosition.current -
      Math.floor(sectionPosition.current);

    sceneData.sectionName =
      SECTION_IDS[
        Math.min(
          Math.floor(sectionPosition.current),
          SECTION_IDS.length - 1
        )
      ];
  });

  return null;
}