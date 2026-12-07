
"use client";

import { useEffect, useRef } from "react";
import "./CustomCursor.css";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;

    if (!cursor) return;

    const isFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    if (!isFinePointer.matches) return;

    let animationFrame = 0;
    let mouseX = -100;
    let mouseY = -100;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      if (animationFrame) return;

      animationFrame = window.requestAnimationFrame(() => {
        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;
        cursor.classList.add("is-visible");

        animationFrame = 0;
      });
    };

    const handleMouseOver = (event: MouseEvent) => {
      const target = event.target;

      if (!(target instanceof Element)) return;

      const interactive = target.closest(
        "a, button, [data-cursor]"
      );

      cursor.classList.toggle(
        "is-hovering",
        Boolean(interactive)
      );
    };

    const handleMouseLeave = () => {
      cursor.classList.remove("is-visible");
    };

    const handleMouseEnter = () => {
      cursor.classList.add("is-visible");
    };

    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });

    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);

      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="custom-cursor"
      aria-hidden="true"
    >
      <span className="custom-cursor-dot" />
      <span className="custom-cursor-ring" />
    </div>
  );
}
