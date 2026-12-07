
"use client";

import Image from "next/image";
import { useCallback, useRef } from "react";

import {
  ArrowUpRight,
  Code2,
  Layers3,
  Sparkles,
} from "lucide-react";

import TechBadge from "./TechBadge";

export default function HeroInteractive() {
  const cardRef = useRef<HTMLDivElement>(null);

  const boundsRef = useRef<DOMRect | null>(null);

  const updateCard = useCallback((x: number, y: number) => {
    const card = cardRef.current;

    if (!card) return;

    const rotateX = -y * 9;
    const rotateY = x * 11;

    card.style.setProperty(
      "--hero-rotate-x",
      `${rotateX}deg`
    );

    card.style.setProperty(
      "--hero-rotate-y",
      `${rotateY}deg`
    );

    card.style.setProperty(
      "--hero-glare-x",
      `${(x + 0.5) * 100}%`
    );

    card.style.setProperty(
      "--hero-glare-y",
      `${(y + 0.5) * 100}%`
    );
  }, []);

  const resetCard = useCallback(() => {
    boundsRef.current = null;

    const card = cardRef.current;

    if (!card) return;

    card.style.setProperty("--hero-rotate-x", "0deg");
    card.style.setProperty("--hero-rotate-y", "0deg");
    card.style.setProperty("--hero-glare-x", "50%");
    card.style.setProperty("--hero-glare-y", "50%");
  }, []);

  const handlePointerEnter = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (event.pointerType === "touch") return;

      boundsRef.current =
        event.currentTarget.getBoundingClientRect();
    },
    []
  );

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (event.pointerType === "touch") {
        const rect = boundsRef.current;

        if (!rect) return;

        const x = Math.max(
          -0.5,
          Math.min(
            0.5,
            (event.clientX - rect.left) / rect.width - 0.5
          )
        );

        const y = Math.max(
          -0.5,
          Math.min(
            0.5,
            (event.clientY - rect.top) / rect.height - 0.5
          )
        );

        updateCard(x, y);
        return;
      }

      const rect = boundsRef.current;

      if (!rect) return;

      const x = Math.max(
        -0.5,
        Math.min(
          0.5,
          (event.clientX - rect.left) / rect.width - 0.5
        )
      );

      const y = Math.max(
        -0.5,
        Math.min(
          0.5,
          (event.clientY - rect.top) / rect.height - 0.5
        )
      );

      updateCard(x, y);
    },
    [updateCard]
  );

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      boundsRef.current =
        event.currentTarget.getBoundingClientRect();

      if (event.pointerType === "touch") {
        const rect = boundsRef.current;

        const x = Math.max(
          -0.5,
          Math.min(
            0.5,
            (event.clientX - rect.left) / rect.width - 0.5
          )
        );

        const y = Math.max(
          -0.5,
          Math.min(
            0.5,
            (event.clientY - rect.top) / rect.height - 0.5
          )
        );

        updateCard(x, y);
      }
    },
    [updateCard]
  );

  return (
    <div className="hero-visual">
      <div className="hero-visual-glow hero-visual-glow-one" />
      <div className="hero-visual-glow hero-visual-glow-two" />

      <div className="hero-visual-orbit hero-visual-orbit-one">
        <span className="hero-orbit-node" />
      </div>

      <div className="hero-visual-orbit hero-visual-orbit-two">
        <span className="hero-orbit-node hero-orbit-node-cyan" />
      </div>

      <div className="hero-visual-grid" />

      <div
        ref={cardRef}
        className="hero-portrait-stage"
        onPointerEnter={handlePointerEnter}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetCard}
        onPointerUp={resetCard}
        onPointerCancel={resetCard}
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

          <div className="hero-portrait-glare" />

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
      </div>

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

      <div className="hero-floating-note hero-note-top">
        <Sparkles size={15} />
        <span>CRAFTED WITH PRECISION</span>
      </div>

      <div className="hero-floating-note hero-note-bottom">
        <Code2 size={16} />
        <span>ENGINEERED FOR PERFORMANCE</span>
        <ArrowUpRight size={14} />
      </div>

      <div className="hero-visual-coordinate">
        <Layers3 size={13} />
        <span>51°30' N — DIGITAL SPACE</span>
      </div>
    </div>
  );
}
