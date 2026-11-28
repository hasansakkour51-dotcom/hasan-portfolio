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

type DeviceOrientationPermission =
  | "granted"
  | "denied";

interface DeviceOrientationConstructor {
  requestPermission?: () => Promise<DeviceOrientationPermission>;
}

interface SectionInfo {
  element: HTMLElement;
  top: number;
  height: number;
}

export default function SceneController() {
  const { camera } =
    useThree();

  const mouse =
    useRef(
      new THREE.Vector2(
        0,
        0
      )
    );

  const targetMouse =
    useRef(
      new THREE.Vector2(
        0,
        0
      )
    );

  const scroll =
    useRef(0);

  const targetScroll =
    useRef(0);

  const sectionPosition =
    useRef(0);

  const targetSectionPosition =
    useRef(0);

  const isTouchDevice =
    useRef(false);

  const orientationEnabled =
    useRef(false);

  const orientationTarget =
    useRef(
      new THREE.Vector2(
        0,
        0
      )
    );

  /*
   * Cache section positions
   * instead of querying the DOM
   * on every scroll event.
   */
  const sections =
    useRef<SectionInfo[]>(
      []
    );

  /*
   * Prevent multiple DOM
   * measurements from being
   * scheduled at once.
   */
  const measurementFrame =
    useRef<number | null>(
      null
    );

  useEffect(() => {
    const coarsePointer =
      window.matchMedia(
        "(pointer: coarse)"
      );

    isTouchDevice.current =
      coarsePointer.matches;

    const updatePointerMode =
      () => {
        isTouchDevice.current =
          coarsePointer.matches;
      };

    coarsePointer.addEventListener(
      "change",
      updatePointerMode
    );

    /*
     * Cache the actual section
     * geometry.
     *
     * This is called on:
     * - initial load
     * - resize
     *
     * NOT on every scroll.
     */
    const measureSections =
      () => {
        sections.current =
          SECTION_IDS
            .map((id) => {
              const element =
                document.getElementById(
                  id
                );

              if (!element) {
                return null;
              }

              return {
                element,
                top:
                  element.offsetTop,
                height:
                  element.offsetHeight,
              };
            })
            .filter(
              (
                section
              ): section is SectionInfo =>
                section !== null
            );
      };

    /*
     * Calculate current page
     * position using cached
     * section geometry.
     */
    const updatePagePosition =
      () => {
        const documentHeight =
          document.documentElement
            .scrollHeight;

        const maxScroll =
          documentHeight -
          window.innerHeight;

        targetScroll.current =
          maxScroll > 0
            ? window.scrollY /
              maxScroll
            : 0;

        const viewportCenter =
          window.scrollY +
          window.innerHeight *
            0.5;

        const cachedSections =
          sections.current;

        if (
          cachedSections.length ===
          0
        ) {
          return;
        }

        let currentIndex =
          0;

        for (
          let i = 0;
          i <
          cachedSections.length;
          i++
        ) {
          if (
            viewportCenter >=
            cachedSections[
              i
            ].top
          ) {
            currentIndex =
              i;
          } else {
            break;
          }
        }

        const currentSection =
          cachedSections[
            currentIndex
          ];

        const nextSection =
          cachedSections[
            currentIndex + 1
          ];

        const currentTop =
          currentSection.top;

        const nextTop =
          nextSection
            ? nextSection.top
            : currentTop +
              currentSection.height;

        const distance =
          Math.max(
            nextTop -
              currentTop,
            1
          );

        const progress =
          THREE.MathUtils.clamp(
            (viewportCenter -
              currentTop) /
              distance,
            0,
            1
          );

        targetSectionPosition.current =
          currentIndex +
          progress;
      };

    /*
     * Schedule scroll work
     * once per animation frame.
     *
     * This prevents dozens of
     * DOM calculations during
     * fast scrolling.
     */
    const schedulePageUpdate =
      () => {
        if (
          measurementFrame.current !==
          null
        ) {
          return;
        }

        measurementFrame.current =
          window.requestAnimationFrame(
            () => {
              measurementFrame.current =
                null;

              updatePagePosition();
            }
          );
      };

    /*
     * Resize requires fresh
     * section positions.
     */
    const handleResize =
      () => {
        measureSections();
        schedulePageUpdate();
      };

    /*
     * Desktop mouse.
     */
    const handleMouseMove =
      (
        event: MouseEvent
      ) => {
        if (
          isTouchDevice.current
        ) {
          return;
        }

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

    /*
     * Touch fallback.
     */
    const handleTouchMove =
      (
        event: TouchEvent
      ) => {
        if (
          !isTouchDevice.current
        ) {
          return;
        }

        const touch =
          event.touches[0];

        if (!touch) {
          return;
        }

        const x =
          (touch.clientX /
            window.innerWidth -
            0.5) *
          2;

        const y =
          (touch.clientY /
            window.innerHeight -
            0.5) *
          2;

        targetMouse.current.x =
          THREE.MathUtils.clamp(
            x,
            -0.75,
            0.75
          );

        targetMouse.current.y =
          THREE.MathUtils.clamp(
            y,
            -0.75,
            0.75
          );
      };

    /*
     * Device orientation.
     */
    const handleOrientation =
      (
        event: DeviceOrientationEvent
      ) => {
        if (
          !isTouchDevice.current
        ) {
          return;
        }

        const gamma =
          event.gamma ?? 0;

        const beta =
          event.beta ?? 45;

        const x =
          THREE.MathUtils.clamp(
            gamma / 38,
            -0.5,
            0.5
          );

        const y =
          THREE.MathUtils.clamp(
            (beta - 45) /
              38,
            -0.5,
            0.5
          );

        orientationTarget.current.set(
          x,
          y
        );

        orientationEnabled.current =
          true;
      };

    /*
     * Request gyro permission
     * after a real user gesture.
     */
    const requestOrientationPermission =
      () => {
        if (
          !isTouchDevice.current ||
          orientationEnabled.current
        ) {
          return;
        }

        const OrientationEvent =
          window
            .DeviceOrientationEvent as unknown as DeviceOrientationConstructor;

        if (
          typeof OrientationEvent.requestPermission ===
          "function"
        ) {
          OrientationEvent.requestPermission()
            .then(
              (
                permission
              ) => {
                if (
                  permission ===
                  "granted"
                ) {
                  window.addEventListener(
                    "deviceorientation",
                    handleOrientation,
                    true
                  );
                }
              }
            )
            .catch(() => {
              /*
               * Touch remains
               * the fallback.
               */
            });

          return;
        }

        /*
         * Browsers that don't
         * require explicit permission.
         */
        window.addEventListener(
          "deviceorientation",
          handleOrientation,
          true
        );
      };

    /*
     * First touch is used as
     * the user gesture for
     * iOS orientation permission.
     */
    const handleFirstTouch =
      () => {
        requestOrientationPermission();

        window.removeEventListener(
          "touchstart",
          handleFirstTouch
        );
      };

    /*
     * Initial geometry cache.
     */
    measureSections();
    updatePagePosition();

    /*
     * Event listeners.
     */
    window.addEventListener(
      "mousemove",
      handleMouseMove,
      {
        passive: true,
      }
    );

    window.addEventListener(
      "touchmove",
      handleTouchMove,
      {
        passive: true,
      }
    );

    window.addEventListener(
      "touchstart",
      handleFirstTouch,
      {
        passive: true,
      }
    );

    window.addEventListener(
      "scroll",
      schedulePageUpdate,
      {
        passive: true,
      }
    );

    window.addEventListener(
      "resize",
      handleResize
    );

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
        handleResize
      );

      window.removeEventListener(
        "deviceorientation",
        handleOrientation,
        true
      );

      if (
        measurementFrame.current !==
        null
      ) {
        window.cancelAnimationFrame(
          measurementFrame.current
        );
      }
    };
  }, []);

  useFrame(
    (state, delta) => {
      /*
       * Frame-rate independent
       * smoothing.
       */
      const smoothing =
        1 -
        Math.pow(
          0.001,
          delta
        );

      /*
       * Gyro becomes the primary
       * mobile input when active.
       */
      if (
        isTouchDevice.current &&
        orientationEnabled.current
      ) {
        targetMouse.current.lerp(
          orientationTarget.current,
          0.12
        );
      }

      /*
       * Smooth mouse /
       * touch / gyro.
       */
      mouse.current.lerp(
        targetMouse.current,
        smoothing *
          0.12
      );

      /*
       * Smooth global scroll.
       */
      scroll.current =
        THREE.MathUtils.lerp(
          scroll.current,
          targetScroll.current,
          smoothing *
            0.08
        );

      /*
       * Smooth section
       * transition.
       */
      sectionPosition.current =
        THREE.MathUtils.lerp(
          sectionPosition.current,
          targetSectionPosition.current,
          smoothing *
            0.07
        );

      const time =
        state.clock.elapsedTime;

      /*
       * Camera parallax.
       */
      const targetCameraX =
        mouse.current.x *
        0.18;

      const targetCameraY =
        -mouse.current.y *
        0.12;

      camera.position.x =
        THREE.MathUtils.lerp(
          camera.position.x,
          targetCameraX,
          smoothing *
            0.7
        );

      camera.position.y =
        THREE.MathUtils.lerp(
          camera.position.y,
          targetCameraY,
          smoothing *
            0.7
        );

      camera.position.z =
        THREE.MathUtils.lerp(
          camera.position.z,
          7 +
            scroll.current *
              0.55,
          smoothing *
            0.5
        );

      /*
       * Keep the same camera
       * orientation behavior.
       */
      camera.lookAt(
        0,
        0,
        0
      );

      /*
       * Shared state.
       */
      const sceneData =
        state.scene
          .userData;

      sceneData.mouseX =
        mouse.current.x;

      sceneData.mouseY =
        mouse.current.y;

      sceneData.scroll =
        scroll.current;

      sceneData.time =
        time;

      sceneData.sectionPosition =
        sectionPosition.current;

      const sectionIndex =
        Math.min(
          Math.floor(
            sectionPosition.current
          ),
          SECTION_IDS.length -
            1
        );

      sceneData.sectionIndex =
        sectionIndex;

      sceneData.sectionProgress =
        sectionPosition.current -
        Math.floor(
          sectionPosition.current
        );

      sceneData.sectionName =
        SECTION_IDS[
          sectionIndex
        ];
    }
  );

  return null;
}