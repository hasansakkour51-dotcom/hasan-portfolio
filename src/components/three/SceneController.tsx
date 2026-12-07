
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

const SECTION_CENTER_RATIO = 0.5;

const MOBILE_POINTER_LIMIT = 0.75;

const DEVICE_ORIENTATION_LIMIT = 0.5;

type DeviceOrientationPermission =
  | "granted"
  | "denied";

interface DeviceOrientationConstructor {
  requestPermission?: () => Promise<DeviceOrientationPermission>;
}

interface SectionInfo {
  top: number;
  height: number;
}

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

  const sectionPosition = useRef(0);
  const targetSectionPosition = useRef(0);

  const isTouchDevice = useRef(false);

  const orientationEnabled = useRef(false);
  const orientationRequested = useRef(false);

  const orientationTarget = useRef(
    new THREE.Vector2(0, 0)
  );

  const sections = useRef<SectionInfo[]>([]);

  const measurementFrame = useRef<number | null>(null);
  const resizeFrame = useRef<number | null>(null);

  useEffect(() => {
    const coarsePointer = window.matchMedia(
      "(pointer: coarse)"
    );

    isTouchDevice.current = coarsePointer.matches;

    const updatePointerMode = () => {
      isTouchDevice.current = coarsePointer.matches;
    };

    coarsePointer.addEventListener(
      "change",
      updatePointerMode
    );

    /*
     * Measure section positions only when needed.
     */
    const measureSections = () => {
      const measuredSections: SectionInfo[] = [];

      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);

        if (!element) {
          continue;
        }

        const rect = element.getBoundingClientRect();

        measuredSections.push({
          top: rect.top + window.scrollY,
          height: rect.height,
        });
      }

      sections.current = measuredSections;
    };

    /*
     * Calculate scroll and active section from cached geometry.
     */
    const updatePagePosition = () => {
      const documentHeight =
        document.documentElement.scrollHeight;

      const maxScroll =
        documentHeight - window.innerHeight;

      targetScroll.current =
        maxScroll > 0
          ? window.scrollY / maxScroll
          : 0;

      const viewportCenter =
        window.scrollY +
        window.innerHeight * SECTION_CENTER_RATIO;

      const cachedSections = sections.current;

      if (cachedSections.length === 0) {
        return;
      }

      let currentIndex = 0;

      for (let i = 1; i < cachedSections.length; i++) {
        if (viewportCenter >= cachedSections[i].top) {
          currentIndex = i;
        } else {
          break;
        }
      }

      const currentSection =
        cachedSections[currentIndex];

      const nextSection =
        cachedSections[currentIndex + 1];

      const nextTop = nextSection
        ? nextSection.top
        : currentSection.top + currentSection.height;

      const sectionDistance = Math.max(
        nextTop - currentSection.top,
        1
      );

      const progress = THREE.MathUtils.clamp(
        (viewportCenter - currentSection.top) /
          sectionDistance,
        0,
        1
      );

      targetSectionPosition.current =
        currentIndex + progress;
    };

    /*
     * Schedule at most one page update per animation frame.
     */
    const schedulePageUpdate = () => {
      if (measurementFrame.current !== null) {
        return;
      }

      measurementFrame.current =
        window.requestAnimationFrame(() => {
          measurementFrame.current = null;

          updatePagePosition();
        });
    };

    /*
     * Debounce layout measurements to one animation frame.
     */
    const scheduleResizeUpdate = () => {
      if (resizeFrame.current !== null) {
        return;
      }

      resizeFrame.current =
        window.requestAnimationFrame(() => {
          resizeFrame.current = null;

          measureSections();
          updatePagePosition();
        });
    };

    /*
     * Desktop mouse interaction.
     */
    const handleMouseMove = (event: MouseEvent) => {
      if (isTouchDevice.current) {
        return;
      }

      targetMouse.current.set(
        (event.clientX / window.innerWidth - 0.5) * 2,
        (event.clientY / window.innerHeight - 0.5) * 2
      );
    };

    /*
     * Touch interaction fallback.
     */
    const handleTouchMove = (event: TouchEvent) => {
      if (!isTouchDevice.current) {
        return;
      }

      const touch = event.touches[0];

      if (!touch) {
        return;
      }

      targetMouse.current.set(
        THREE.MathUtils.clamp(
          (touch.clientX / window.innerWidth - 0.5) * 2,
          -MOBILE_POINTER_LIMIT,
          MOBILE_POINTER_LIMIT
        ),
        THREE.MathUtils.clamp(
          (touch.clientY / window.innerHeight - 0.5) * 2,
          -MOBILE_POINTER_LIMIT,
          MOBILE_POINTER_LIMIT
        )
      );
    };

    /*
     * Device orientation interaction.
     */
    const handleOrientation = (
      event: DeviceOrientationEvent
    ) => {
      if (!isTouchDevice.current) {
        return;
      }

      const gamma = event.gamma ?? 0;
      const beta = event.beta ?? 45;

      orientationTarget.current.set(
        THREE.MathUtils.clamp(
          gamma / 38,
          -DEVICE_ORIENTATION_LIMIT,
          DEVICE_ORIENTATION_LIMIT
        ),
        THREE.MathUtils.clamp(
          (beta - 45) / 38,
          -DEVICE_ORIENTATION_LIMIT,
          DEVICE_ORIENTATION_LIMIT
        )
      );

      orientationEnabled.current = true;
    };

    /*
     * Request gyroscope permission after user interaction.
     */
    const requestOrientationPermission = () => {
      if (
        !isTouchDevice.current ||
        orientationRequested.current
      ) {
        return;
      }

      orientationRequested.current = true;

      const OrientationEvent =
        window.DeviceOrientationEvent as unknown as
          DeviceOrientationConstructor;

      if (
        typeof OrientationEvent.requestPermission ===
        "function"
      ) {
        OrientationEvent.requestPermission()
          .then((permission) => {
            if (permission === "granted") {
              window.addEventListener(
                "deviceorientation",
                handleOrientation,
                true
              );
            }
          })
          .catch(() => {
            orientationRequested.current = false;
          });

        return;
      }

      window.addEventListener(
        "deviceorientation",
        handleOrientation,
        true
      );
    };

    const handleFirstTouch = () => {
      requestOrientationPermission();

      window.removeEventListener(
        "touchstart",
        handleFirstTouch
      );
    };

    /*
     * Initial measurements.
     */
    measureSections();
    updatePagePosition();

    /*
     * Observe section size changes.
     */
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleResizeUpdate)
        : null;

    if (resizeObserver) {
      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);

        if (element) {
          resizeObserver.observe(element);
        }
      }
    }

    /*
     * Event listeners.
     */
    window.addEventListener(
      "mousemove",
      handleMouseMove,
      { passive: true }
    );

    window.addEventListener(
      "touchmove",
      handleTouchMove,
      { passive: true }
    );

    window.addEventListener(
      "touchstart",
      handleFirstTouch,
      { passive: true }
    );

    window.addEventListener(
      "scroll",
      schedulePageUpdate,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      scheduleResizeUpdate,
      { passive: true }
    );

    /*
     * Cleanup.
     */
    return () => {
      coarsePointer.removeEventListener(
        "change",
        updatePointerMode
      );

      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );

      window.removeEventListener(
        "touchmove",
        handleTouchMove
      );

      window.removeEventListener(
        "touchstart",
        handleFirstTouch
      );

      window.removeEventListener(
        "scroll",
        schedulePageUpdate
      );

      window.removeEventListener(
        "resize",
        scheduleResizeUpdate
      );

      window.removeEventListener(
        "deviceorientation",
        handleOrientation,
        true
      );

      resizeObserver?.disconnect();

      if (measurementFrame.current !== null) {
        window.cancelAnimationFrame(
          measurementFrame.current
        );
      }

      if (resizeFrame.current !== null) {
        window.cancelAnimationFrame(
          resizeFrame.current
        );
      }
    };
  }, []);

  useFrame((state, delta) => {
    /*
     * Prevent unusually large animation steps after tab inactivity.
     */
    const safeDelta = Math.min(delta, 0.05);

    const smoothing =
      1 - Math.pow(0.001, safeDelta);

    /*
     * Gyroscope interaction.
     */
    if (
      isTouchDevice.current &&
      orientationEnabled.current
    ) {
      const orientationSmoothing =
        1 - Math.pow(0.001, safeDelta * 4);

      targetMouse.current.lerp(
        orientationTarget.current,
        orientationSmoothing
      );
    }

    /*
     * Smooth pointer interaction.
     */
    mouse.current.lerp(
      targetMouse.current,
      smoothing * 0.12
    );

    /*
     * Smooth global scroll.
     */
    scroll.current = THREE.MathUtils.lerp(
      scroll.current,
      targetScroll.current,
      smoothing * 0.08
    );

    /*
     * Smooth section transitions.
     */
    sectionPosition.current = THREE.MathUtils.lerp(
      sectionPosition.current,
      targetSectionPosition.current,
      smoothing * 0.07
    );

    const time = state.clock.elapsedTime;

    /*
     * Camera parallax.
     */
    const targetCameraX =
      mouse.current.x * 0.18;

    const targetCameraY =
      -mouse.current.y * 0.12;

    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      targetCameraX,
      smoothing * 0.7
    );

    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      targetCameraY,
      smoothing * 0.7
    );

    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      7 + scroll.current * 0.55,
      smoothing * 0.5
    );

    camera.lookAt(0, 0, 0);

    /*
     * Shared scene state.
     */
    const sceneData = state.scene.userData;

    sceneData.mouseX = mouse.current.x;
    sceneData.mouseY = mouse.current.y;
    sceneData.scroll = scroll.current;
    sceneData.time = time;

    sceneData.sectionPosition =
      sectionPosition.current;

    const sectionIndex = Math.min(
      Math.floor(sectionPosition.current),
      SECTION_IDS.length - 1
    );

    sceneData.sectionIndex = sectionIndex;

    sceneData.sectionProgress = THREE.MathUtils.clamp(
      sectionPosition.current - sectionIndex,
      0,
      1
    );

    sceneData.sectionName =
      SECTION_IDS[sectionIndex];
  });

  return null;
}
