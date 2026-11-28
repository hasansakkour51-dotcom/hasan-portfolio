"use client";

import {
  useReducedMotion,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";

import type { PointerEvent } from "react";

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

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, {
    stiffness: 120,
    damping: 22,
    mass: 0.4,
  });

  const smoothY = useSpring(pointerY, {
    stiffness: 120,
    damping: 22,
    mass: 0.4,
  });

  const rotateX = useTransform(
    smoothY,
    [-0.5, 0.5],
    [5, -5]
  );

  const rotateY = useTransform(
    smoothX,
    [-0.5, 0.5],
    [-7, 7]
  );

  const spotlightX = useTransform(
    smoothX,
    [-0.5, 0.5],
    [0, 100]
  );

  const spotlightY = useTransform(
    smoothY,
    [-0.5, 0.5],
    [0, 100]
  );

  const spotlightXPercent =
    useMotionTemplate`${spotlightX}%`;

  const spotlightYPercent =
    useMotionTemplate`${spotlightY}%`;

  const spotlight = useMotionTemplate`
    radial-gradient(
      circle at ${spotlightXPercent} ${spotlightYPercent},
      rgba(99, 102, 241, 0.19),
      rgba(6, 182, 212, 0.07) 22%,
      transparent 52%
    )
  `;

  const handlePointerMove = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    if (
      reduceMotion ||
      event.pointerType !== "mouse"
    ) {
      return;
    }

    const rect =
      event.currentTarget.getBoundingClientRect();

    pointerX.set(
      (event.clientX - rect.left) /
        rect.width -
        0.5
    );

    pointerY.set(
      (event.clientY - rect.top) /
        rect.height -
        0.5
    );
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      className="about-interactive"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
    <motion.div
  className="about-interactive-glow"
  style={{
    background: spotlight,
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
                transformPerspective: 1400,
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
                  rotate: [0, 2, 0],
                }
          }
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="about-core-ring" />

          <div className="about-core-ring about-core-ring-inner" />

          <div className="about-core-inner">
            <Cpu
              size={30}
              strokeWidth={1.2}
            />

            <span>ENGINEERING</span>

            <strong>
              + EXPERIENCE
            </strong>

            <div className="about-core-indicator">
              <i />
              SYSTEM THINKING
            </div>
          </div>
        </motion.div>

        {layers.map((layer, index) => {
          const Icon = layer.icon;

          return (
            <motion.div
              key={layer.label}
              className={`about-layer about-layer-${
                index + 1
              }`}
              animate={
                reduceMotion
                  ? undefined
                  : {
                      y: [
                        0,
                        index === 1
                          ? 8
                          : -7,
                        0,
                      ],
                    }
              }
              transition={{
                duration:
                  4.5 + index * 0.7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="about-layer-icon">
                <Icon
                  size={17}
                  strokeWidth={1.4}
                />
              </div>

              <div className="about-layer-copy">
                <span>
                  {layer.label}
                </span>

                <p>
                  {layer.description}
                </p>
              </div>

              <span className="about-layer-index">
                0{index + 1}
              </span>
            </motion.div>
          );
        })}

        <div className="about-world-label about-world-label-top">
          <span className="about-world-label-line" />
          DIGITAL PRODUCT ARCHITECTURE
        </div>

        <div className="about-live">
          <span className="about-live-dot" />
          BUILDING DIGITAL EXPERIENCES
        </div>

        <div className="about-coordinate">
          <span>52° / 04'</span>
          <span>PRODUCT / FRONTEND</span>
        </div>

        <div className="about-world-index">
          <span>01</span>
          <span className="about-world-index-line" />
          <span>03</span>
        </div>
      </motion.div>
    </div>
  );
}