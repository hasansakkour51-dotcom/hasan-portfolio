
"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Code2, Layers3, Sparkles } from "lucide-react";
import TechBadge from "./TechBadge";

export default function HeroInteractive() {
  const cardRef = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [9, -9]),
    { stiffness: 120, damping: 20 }
  );

  const rotateY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-11, 11]),
    { stiffness: 120, damping: 20 }
  );

  const glareX = useTransform(pointerX, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(pointerY, [-0.5, 0.5], ["0%", "100%"]);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,.2), transparent 38%)`;

  function handlePointerMove(
    event: React.PointerEvent<HTMLDivElement>
  ) {
    if (event.pointerType === "touch" || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();

    pointerX.set(
      (event.clientX - rect.left) / rect.width - 0.5
    );

    pointerY.set(
      (event.clientY - rect.top) / rect.height - 0.5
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
        style={{
          rotateX,
          rotateY,
          transformPerspective: 1100,
        }}
        initial={{ opacity: 0, y: 55, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 1.1,
          delay: 0.25,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <div className="hero-portrait-backlight" />

        <div className="hero-portrait-frame">
          <div className="hero-portrait-topline">
            <div className="hero-portrait-brand">
              <span className="hero-brand-symbol">H.</span>
              <span>HASAN SAQOUR</span>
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
              <strong>Building digital experiences.</strong>
            </div>

            <span className="hero-portrait-index">01 / 06</span>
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
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.7 }}
      >
        <Sparkles size={15} />
        <span>CRAFTED WITH PRECISION</span>
      </motion.div>

      <motion.div
        className="hero-floating-note hero-note-bottom"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.15, duration: 0.7 }}
      >
        <Code2 size={16} />
        <span>ENGINEERED FOR PERFORMANCE</span>
        <ArrowUpRight size={14} />
      </motion.div>

      <div className="hero-visual-coordinate">
        <Layers3 size={13} />
        <span>51°30' N — DIGITAL SPACE</span>
      </div>
    </div>
  );
}
