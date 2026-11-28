
"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

import {
  ArrowUpRight,
  Code2,
  Layers3,
  Sparkles,
} from "lucide-react";

import TechBadge from "./TechBadge";

export default function HeroInteractive() {
  const cardRef = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const [isTouchDevice, setIsTouchDevice] =
    useState(false);

  const rotateX = useSpring(
    useTransform(
      pointerY,
      [-0.5, 0.5],
      [9, -9]
    ),
    {
      stiffness: 120,
      damping: 20,
      mass: 0.55,
    }
  );

  const rotateY = useSpring(
    useTransform(
      pointerX,
      [-0.5, 0.5],
      [-11, 11]
    ),
    {
      stiffness: 120,
      damping: 20,
      mass: 0.55,
    }
  );

  const glareX = useTransform(
    pointerX,
    [-0.5, 0.5],
    ["0%", "100%"]
  );

  const glareY = useTransform(
    pointerY,
    [-0.5, 0.5],
    ["0%", "100%"]
  );

  const glare = useMotionTemplate`
    radial-gradient(
      circle at ${glareX} ${glareY},
      rgba(255,255,255,.2),
      transparent 38%
    )
  `;

  /*
   * Detect touch / coarse pointer devices.
   */
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(pointer: coarse)"
    );

    const updatePointerMode = () => {
      setIsTouchDevice(mediaQuery.matches);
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
   * Device orientation / gyroscope.
   *
   * iOS requires permission from a user gesture.
   * Android and other browsers can usually listen
   * directly.
   */
  useEffect(() => {
    if (!isTouchDevice) {
      return;
    }

    const DeviceOrientationEventClass =
      window.DeviceOrientationEvent;

    if (!DeviceOrientationEventClass) {
      return;
    }

    const requestPermission =
      (
        DeviceOrientationEventClass as typeof DeviceOrientationEvent & {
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
       * gamma:
       * left / right
       *
       * beta:
       * forward / backward
       *
       * Values are clamped to keep the
       * 3D effect subtle and premium.
       */
      const normalizedX = Math.max(
        -0.5,
        Math.min(
          0.5,
          gamma / 35
        )
      );

      const normalizedY = Math.max(
        -0.5,
        Math.min(
          0.5,
          (beta - 45) / 35
        )
      );

      pointerX.set(normalizedX);
      pointerY.set(normalizedY);
    };

    /*
     * iOS Safari.
     *
     * Permission must be requested after
     * a user interaction.
     */
    if (
      typeof requestPermission ===
      "function"
    ) {
      const handleFirstTouch = () => {
        requestPermission()
          .then((permission) => {
            if (
              permission === "granted"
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
             * Gyroscope denied or unavailable.
             * Touch drag remains available as fallback.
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
     * Browsers that don't require
     * explicit permission.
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
    pointerX,
    pointerY,
  ]);

  /*
   * Touch drag fallback.
   */
  function handleTouchMove(
    event: React.TouchEvent<HTMLDivElement>
  ) {
    if (!cardRef.current) {
      return;
    }

    const touch =
      event.touches[0];

    if (!touch) {
      return;
    }

    const rect =
      cardRef.current.getBoundingClientRect();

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
  }

  function handleTouchEnd() {
    pointerX.set(0);
    pointerY.set(0);
  }

  /*
   * Original desktop mouse interaction.
   */
  function handlePointerMove(
    event: React.PointerEvent<HTMLDivElement>
  ) {
    if (
      event.pointerType === "touch" ||
      !cardRef.current
    ) {
      return;
    }

    const rect =
      cardRef.current.getBoundingClientRect();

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
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <div className="hero-visual">
      <div className="hero-visual-glow hero-visual-glow-one" />
      <div className="hero-visual-glow hero-visual-glow-two" />

      <motion.div
        className="hero-visual-orbit hero-visual-orbit-one"
        animate={{ rotate: 360 }}
        transition={{
          duration: 36,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <span className="hero-orbit-node" />
      </motion.div>

      <motion.div
        className="hero-visual-orbit hero-visual-orbit-two"
        animate={{ rotate: -360 }}
        transition={{
          duration: 48,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <span className="hero-orbit-node hero-orbit-node-cyan" />
      </motion.div>

      <div className="hero-visual-grid" />

      <motion.div
        ref={cardRef}
        className="hero-portrait-stage"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        whileTap={{
          scale: 0.97,
        }}
        style={{
          rotateX,
          rotateY,
          transformPerspective: 1100,
          touchAction: "none",
        }}
        initial={{
          opacity: 0,
          y: 55,
          scale: 0.92,
        }}
        animate={{
          opacity: 1,
          y: isTouchDevice
            ? [0, -5, 0]
            : 0,
          scale: 1,
          rotateY: isTouchDevice
            ? [0, 0.8, 0]
            : undefined,
        }}
        transition={{
          opacity: {
            duration: 1.1,
            delay: 0.25,
            ease: [0.16, 1, 0.3, 1],
          },

          y: isTouchDevice
            ? {
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              }
            : {
                duration: 1.1,
                delay: 0.25,
                ease: [0.16, 1, 0.3, 1],
              },

          scale: {
            duration: 1.1,
            delay: 0.25,
            ease: [0.16, 1, 0.3, 1],
          },

          rotateY: isTouchDevice
            ? {
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }
            : undefined,
        }}
      >
        <div className="hero-portrait-backlight" />

        <div className="hero-portrait-frame">
          <div className="hero-portrait-topline">
            <div className="hero-portrait-brand">
              <span className="hero-brand-symbol">
                H.
              </span>

              <span>
                HASAN SAQOUR
              </span>
            </div>

            <div className="hero-availability">
              <span />
              AVAILABLE FOR WORK
            </div>
          </div>

          <div className="hero-portrait-image">
            <Image
              src="/images/hasan-hero.jpg"
              alt="Hasan Saqour — Software Engineer"
              fill
              priority
              sizes="(max-width: 768px) 85vw, 42vw"
              className="hero-profile-image"
            />

            <div className="hero-image-shade" />
            <div className="hero-image-grain" />
          </div>

          <motion.div
            className="hero-portrait-glare"
            style={{
              background: glare,
            }}
          />

          <div className="hero-portrait-bottomline">
            <div>
              <span className="hero-portrait-role">
                SOFTWARE ENGINEER
              </span>

              <strong>
                Building digital experiences.
              </strong>
            </div>

            <span className="hero-portrait-index">
              01 / 06
            </span>
          </div>
        </div>

        <div className="hero-portrait-corner hero-corner-tl" />
        <div className="hero-portrait-corner hero-corner-br" />
      </motion.div>

      <TechBadge
        className="hero-badge-react"
        label="React"
        symbol="R"
      />

      <TechBadge
        className="hero-badge-next"
        label="Next.js"
        symbol="N"
      />

      <TechBadge
        className="hero-badge-ts"
        label="TypeScript"
        symbol="TS"
      />

      <motion.div
        className="hero-floating-note hero-note-top"
        initial={{
          opacity: 0,
          x: 20,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        transition={{
          delay: 1,
          duration: 0.7,
        }}
      >
        <Sparkles size={15} />

        <span>
          CRAFTED WITH PRECISION
        </span>
      </motion.div>

      <motion.div
        className="hero-floating-note hero-note-bottom"
        initial={{
          opacity: 0,
          x: -20,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        transition={{
          delay: 1.15,
          duration: 0.7,
        }}
      >
        <Code2 size={16} />

        <span>
          ENGINEERED FOR PERFORMANCE
        </span>

        <ArrowUpRight size={14} />
      </motion.div>

      <div className="hero-visual-coordinate">
        <Layers3 size={13} />

        <span>
          51°30' N — DIGITAL SPACE
        </span>
      </div>
    </div>
  );
}
