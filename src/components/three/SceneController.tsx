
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

  const sectionPosition =
    useRef(0);

  const targetSectionPosition =
    useRef(0);

  const isTouchDevice =
    useRef(false);

  const orientationEnabled =
    useRef(false);

  /*
   * Keep the device orientation
   * subtle. We don't want the entire
   * 3D world moving aggressively.
   */
  const orientationTarget =
    useRef(
      new THREE.Vector2(0, 0)
    );

  useEffect(() => {
    const coarsePointer =
      window.matchMedia(
        "(pointer: coarse)"
      );

    isTouchDevice.current =
      coarsePointer.matches;

    const updatePointerMode = () => {
      isTouchDevice.current =
        coarsePointer.matches;
    };

    coarsePointer.addEventListener(
      "change",
      updatePointerMode
    );

    /*
     * PAGE POSITION
     */
    const updatePagePosition =
      () => {
        const maxScroll =
          document.documentElement
            .scrollHeight -
          window.innerHeight;

        targetScroll.current =
          maxScroll > 0
            ? window.scrollY /
              maxScroll
            : 0;

        /*
         * Detect the section currently
         * occupying the viewport center.
         */
        const viewportCenter =
          window.scrollY +
          window.innerHeight *
            0.5;

        const sections =
          SECTION_IDS
            .map((id) =>
              document.getElementById(
                id
              )
            )
            .filter(
              (
                section
              ): section is HTMLElement =>
                section !== null
            );

        if (
          sections.length === 0
        ) {
          return;
        }

        let currentIndex =
          0;

        for (
          let i = 0;
          i <
          sections.length;
          i++
        ) {
          if (
            viewportCenter >=
            sections[i]
              .offsetTop
          ) {
            currentIndex =
              i;
          } else {
            break;
          }
        }

        const currentSection =
          sections[
            currentIndex
          ];

        const nextSection =
          sections[
            currentIndex + 1
          ];

        const currentTop =
          currentSection.offsetTop;

        const nextTop =
          nextSection
            ? nextSection.offsetTop
            : currentTop +
              currentSection.offsetHeight;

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
     * DESKTOP MOUSE
     *
     * Desktop behavior remains
     * exactly the same.
     */
    const handleMouseMove =
      (event: MouseEvent) => {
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
     * TOUCH FALLBACK
     *
     * This gives the 3D scene a
     * response even when gyro is
     * unavailable.
     */
    const handleTouchMove =
      (event: TouchEvent) => {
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

        /*
         * Limit the range so the
         * background doesn't jump.
         */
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
     * DEVICE ORIENTATION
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

        /*
         * gamma:
         * left / right
         *
         * beta:
         * front / back
         */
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
     *
     * The explicit type keeps
     * TypeScript happy because
     * requestPermission is not
     * included in every browser's
     * standard TS definition.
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
               * Touch fallback
               * remains active.
               */
            });

          return;
        }

        /*
         * Android / browsers that
         * don't require explicit
         * permission.
         */
        window.addEventListener(
          "deviceorientation",
          handleOrientation,
          true
        );
      };

    /*
     * On iOS this first touch is
     * the user gesture that allows
     * orientation permission.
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
     * Always attach touch movement.
     * It is the fallback if gyro
     * isn't available.
     */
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
      "mousemove",
      handleMouseMove,
      {
        passive: true,
      }
    );

    window.addEventListener(
      "scroll",
      updatePagePosition,
      {
        passive: true,
      }
    );

    window.addEventListener(
      "resize",
      updatePagePosition
    );

    updatePagePosition();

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
        updatePagePosition
      );

      window.removeEventListener(
        "resize",
        updatePagePosition
      );

      window.removeEventListener(
        "deviceorientation",
        handleOrientation,
        true
      );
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
       * If gyro is active, use
       * orientation as the primary
       * mobile input.
       *
       * Touch remains the fallback.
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
       * Smooth mouse / touch /
       * gyro movement.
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
       * Smooth section transition.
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

      camera.lookAt(
        0,
        0,
        0
      );

      /*
       * Shared state for the
       * entire Three.js world.
       *
       * GlassSculpture and
       * ParticleField consume
       * these values.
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

      sceneData.sectionIndex =
        Math.min(
          Math.floor(
            sectionPosition.current
          ),
          SECTION_IDS.length -
            1
        );

      sceneData.sectionProgress =
        sectionPosition.current -
        Math.floor(
          sectionPosition.current
        );

      sceneData.sectionName =
        SECTION_IDS[
          Math.min(
            Math.floor(
              sectionPosition.current
            ),
            SECTION_IDS.length -
              1
          )
        ];
    }
  );

  return null;
}
