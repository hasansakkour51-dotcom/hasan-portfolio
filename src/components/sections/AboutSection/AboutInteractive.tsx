"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type TouchEvent,
} from "react";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

import {
  Braces,
  Cpu,
  Layers3,
  Zap,
} from "lucide-react";

const layers = [
  {
    label: "INTERFACE",
    icon: Layers3,
    description:
      "واجهة واضحة ومصممة حول احتياج المستخدم.",
  },
  {
    label: "LOGIC",
    icon: Braces,
    description:
      "منطق منظم يفصل المسؤوليات ويحافظ على قابلية التوسع.",
  },
  {
    label: "PERFORMANCE",
    icon: Zap,
    description:
      "تحميل سريع وتجربة سلسة بدون تعقيد غير ضروري.",
  },
];

export default function AboutInteractive() {
  const reduceMotion = useReducedMotion();

  const interactiveRef =
    useRef<HTMLDivElement>(null);

  /*
   * Cache the interactive element dimensions.
   *
   * We don't want to call getBoundingClientRect()
   * on every touchmove / pointermove event.
   */
  const boundsRef =
    useRef<DOMRect | null>(null);

  const pointerX =
    useMotionValue(0);

  const pointerY =
    useMotionValue(0);

  const [isTouchDevice, setIsTouchDevice] =
    useState(false);

  /*
   * Detect coarse pointer devices.
   */
  useEffect(() => {
    const mediaQuery =
      window.matchMedia(
        "(pointer: coarse)"
      );

    const updatePointerMode = () => {
      setIsTouchDevice(
        mediaQuery.matches
      );
    };

    updatePointerMode();

    mediaQuery.addEventListener(
      "change",
      updatePointerMode
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        updatePointerMode
      );
    };
  }, []);

  /*
   * Keep cached bounds in sync
   * with viewport/layout changes.
   */
  useEffect(() => {
    const updateBounds = () => {
      boundsRef.current =
        interactiveRef.current?.getBoundingClientRect() ??
        null;
    };

    updateBounds();

    window.addEventListener(
      "resize",
      updateBounds,
      {
        passive: true,
      }
    );

    return () => {
      window.removeEventListener(
        "resize",
        updateBounds
      );
    };
  }, []);

  /*
   * Smooth pointer values.
   *
   * Mouse, touch and gyroscope all
   * eventually feed these values.
   */
  const smoothX =
    useSpring(pointerX, {
      stiffness: 120,
      damping: 22,
      mass: 0.4,
    });

  const smoothY =
    useSpring(pointerY, {
      stiffness: 120,
      damping: 22,
      mass: 0.4,
    });

  /*
   * Scroll-linked 3D depth.
   */
  const {
    scrollYProgress,
  } = useScroll({
    target:
      interactiveRef,
    offset: [
      "start end",
      "end start",
    ],
  });

  const scrollRotateX =
    useTransform(
      scrollYProgress,
      [0, 0.5, 1],
      [2.2, 0, -2.2]
    );

  const scrollRotateY =
    useTransform(
      scrollYProgress,
      [0, 0.5, 1],
      [-2.5, 0, 2.5]
    );

  const scrollY =
    useTransform(
      scrollYProgress,
      [0, 0.5, 1],
      [14, 0, -14]
    );

  /*
   * Pointer-based rotation.
   *
   * Desktop behavior remains the same.
   */
  const pointerRotateX =
    useTransform(
      smoothY,
      [-0.5, 0.5],
      [5, -5]
    );

  const pointerRotateY =
    useTransform(
      smoothX,
      [-0.5, 0.5],
      [-7, 7]
    );

  /*
   * Combine pointer / gyro rotation
   * with scroll depth.
   */
  const rotateX =
    useTransform(
      [
        pointerRotateX,
        scrollRotateX,
      ],
      ([pointer, scroll]) =>
        Number(pointer) +
        Number(scroll)
    );

  const rotateY =
    useTransform(
      [
        pointerRotateY,
        scrollRotateY,
      ],
      ([pointer, scroll]) =>
        Number(pointer) +
        Number(scroll)
    );

  /*
   * Spotlight follows the same
   * interaction pipeline.
   */
  const spotlightX =
    useTransform(
      smoothX,
      [-0.5, 0.5],
      [0, 100]
    );

  const spotlightY =
    useTransform(
      smoothY,
      [-0.5, 0.5],
      [0, 100]
    );

  const spotlightXPercent =
    useMotionTemplate`${spotlightX}%`;

  const spotlightYPercent =
    useMotionTemplate`${spotlightY}%`;

  const spotlight =
    useMotionTemplate`
      radial-gradient(
        circle at
        ${spotlightXPercent}
        ${spotlightYPercent},
        rgba(99, 102, 241, 0.19),
        rgba(6, 182, 212, 0.07) 22%,
        transparent 52%
      )
    `;

  /*
   * Update cached bounds on demand.
   *
   * This is only used when the cache
   * doesn't exist yet.
   */
  const getBounds =
    useCallback(() => {
      if (
        boundsRef.current
      ) {
        return boundsRef.current;
      }

      const rect =
        interactiveRef.current?.getBoundingClientRect() ??
        null;

      boundsRef.current =
        rect;

      return rect;
    }, []);

  /*
   * Device orientation.
   *
   * iOS requires permission from
   * a user gesture.
   */
  useEffect(() => {
    if (
      !isTouchDevice ||
      reduceMotion
    ) {
      return;
    }

    const orientationClass =
      window.DeviceOrientationEvent;

    if (!orientationClass) {
      return;
    }

    const requestPermission =
      (
        orientationClass as typeof DeviceOrientationEvent & {
          requestPermission?: () => Promise<
            "granted" | "denied"
          >;
        }
      ).requestPermission;

    const handleOrientation = (
      event: DeviceOrientationEvent
    ) => {
      const gamma =
        event.gamma ?? 0;

      const beta =
        event.beta ?? 45;

      /*
       * Keep gyro movement subtle.
       */
      const x = Math.max(
        -0.5,
        Math.min(
          0.5,
          gamma / 38
        )
      );

      const y = Math.max(
        -0.5,
        Math.min(
          0.5,
          (beta - 45) / 38
        )
      );

      pointerX.set(x);
      pointerY.set(y);
    };

    /*
     * iOS Safari.
     */
    if (
      typeof requestPermission ===
      "function"
    ) {
      let requested = false;

      const handleFirstTouch = () => {
        if (requested) {
          return;
        }

        requested = true;

        requestPermission()
          .then((permission) => {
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
          })
          .catch(() => {
            /*
             * Touch interaction remains
             * available as fallback.
             */
          });
      };

      window.addEventListener(
        "touchstart",
        handleFirstTouch,
        {
          passive: true,
          once: true,
        }
      );

      return () => {
        window.removeEventListener(
          "touchstart",
          handleFirstTouch
        );

        window.removeEventListener(
          "deviceorientation",
          handleOrientation,
          true
        );
      };
    }

    /*
     * Browsers without explicit
     * orientation permission.
     */
    window.addEventListener(
      "deviceorientation",
      handleOrientation,
      true
    );

    return () => {
      window.removeEventListener(
        "deviceorientation",
        handleOrientation,
        true
      );
    };
  }, [
    isTouchDevice,
    reduceMotion,
    pointerX,
    pointerY,
  ]);

  /*
   * Desktop mouse interaction.
   *
   * Cached bounds prevent layout
   * measurement on every pointer event.
   */
  const handlePointerMove = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    if (
      reduceMotion ||
      event.pointerType !==
        "mouse"
    ) {
      return;
    }

    const rect =
      getBounds();

    if (!rect) {
      return;
    }

    pointerX.set(
      (event.clientX -
        rect.left) /
        rect.width -
        0.5
    );

    pointerY.set(
      (event.clientY -
        rect.top) /
        rect.height -
        0.5
    );
  };

  /*
   * Touch drag fallback.
   *
   * IMPORTANT:
   * Touch interaction stays fully enabled.
   */
  const handleTouchMove = (
    event: TouchEvent<HTMLDivElement>
  ) => {
    if (
      reduceMotion
    ) {
      return;
    }

    const touch =
      event.touches[0];

    if (!touch) {
      return;
    }

    const rect =
      getBounds();

    if (!rect) {
      return;
    }

    const x = Math.max(
      -0.5,
      Math.min(
        0.5,
        (touch.clientX -
          rect.left) /
          rect.width -
          0.5
      )
    );

    const y = Math.max(
      -0.5,
      Math.min(
        0.5,
        (touch.clientY -
          rect.top) /
          rect.height -
          0.5
      )
    );

    pointerX.set(x);
    pointerY.set(y);
  };

  const handlePointerLeave =
    () => {
      pointerX.set(0);
      pointerY.set(0);
    };

  const handleTouchEnd =
    () => {
      pointerX.set(0);
      pointerY.set(0);
    };

  return (
    <motion.div
      ref={interactiveRef}
      className="about-interactive"
      onPointerMove={
        handlePointerMove
      }
      onPointerLeave={
        handlePointerLeave
      }
      onTouchMove={
        handleTouchMove
      }
      onTouchEnd={
        handleTouchEnd
      }
      onTouchCancel={
        handleTouchEnd
      }
      whileTap={
        reduceMotion
          ? undefined
          : {
              scale: 0.985,
            }
      }
      style={{
        touchAction:
          "pan-y",
      }}
    >
      <motion.div
        className="about-interactive-glow"
        style={{
          background:
            spotlight,
        }}
      />

      <motion.div
        className="about-interactive-world"
        style={
          reduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                y: scrollY,
                transformPerspective:
                  1400,
                transformStyle:
                  "preserve-3d",
              }
        }
      >
        <div className="about-grid" />

        <div className="about-orbit about-orbit-one">
          <span className="about-orbit-point" />
        </div>

        <div className="about-orbit about-orbit-two">
          <span className="about-orbit-point about-orbit-point-cyan" />
        </div>

        <div className="about-orbit about-orbit-three" />

        <motion.div
          className="about-core"
          animate={
            reduceMotion
              ? undefined
              : {
                  y: [0, -8, 0],
                  rotate: [
                    0,
                    2,
                    0,
                  ],
                }
          }
          transition={{
            duration: 6,
            repeat:
              Infinity,
            ease:
              "easeInOut",
          }}
        >
          <div className="about-core-ring" />

          <div className="about-core-ring about-core-ring-inner" />

          <div className="about-core-inner">
            <Cpu
              size={30}
              strokeWidth={1.2}
            />

            <span>
              ENGINEERING
            </span>

            <strong>
              + EXPERIENCE
            </strong>

            <div className="about-core-indicator">
              <i />
              SYSTEM THINKING
            </div>
          </div>
        </motion.div>

        {layers.map(
          (
            layer,
            index
          ) => {
            const Icon =
              layer.icon;

            return (
              <motion.div
                key={
                  layer.label
                }
                className={`about-layer about-layer-${
                  index + 1
                }`}
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        y: [
                          0,
                          index ===
                          1
                            ? 8
                            : -7,
                          0,
                        ],
                      }
                }
                transition={{
                  duration:
                    4.5 +
                    index *
                      0.7,
                  repeat:
                    Infinity,
                  ease:
                    "easeInOut",
                }}
              >
                <div className="about-layer-icon">
                  <Icon
                    size={
                      17
                    }
                    strokeWidth={
                      1.4
                    }
                  />
                </div>

                <div className="about-layer-copy">
                  <span>
                    {
                      layer.label
                    }
                  </span>

                  <p>
                    {
                      layer.description
                    }
                  </p>
                </div>

                <span className="about-layer-index">
                  0
                  {index +
                    1}
                </span>
              </motion.div>
            );
          }
        )}

        <div className="about-world-label about-world-label-top">
          <span className="about-world-label-line" />

          DIGITAL PRODUCT ARCHITECTURE
        </div>

        <div className="about-live">
          <span className="about-live-dot" />

          BUILDING DIGITAL EXPERIENCES
        </div>

        <div className="about-coordinate">
          <span>
            52° / 04'
          </span>

          <span>
            PRODUCT / FRONTEND
          </span>
        </div>

        <div className="about-world-index">
          <span>
            01
          </span>

          <span className="about-world-index-line" />

          <span>
            03
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}