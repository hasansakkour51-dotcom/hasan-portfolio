"use client";

import {
  useEffect,
  useState,
} from "react";

import "./CustomCursor.css";

export default function CustomCursor() {
  const [position, setPosition] =
    useState({
      x: -100,
      y: -100,
    });

  const [isHovering, setIsHovering] =
    useState(false);

  const [isVisible, setIsVisible] =
    useState(false);

  useEffect(() => {
    const handleMouseMove = (
      event: MouseEvent
    ) => {
      setPosition({
        x: event.clientX,
        y: event.clientY,
      });

      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseOver = (
      event: MouseEvent
    ) => {
      const target =
        event.target as HTMLElement;

      const interactive =
        target.closest(
          "a, button, [data-cursor]"
        );

      setIsHovering(
        Boolean(interactive)
      );
    };

    window.addEventListener(
      "mousemove",
      handleMouseMove
    );

    document.addEventListener(
      "mouseover",
      handleMouseOver
    );

    document.addEventListener(
      "mouseleave",
      handleMouseLeave
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );

      document.removeEventListener(
        "mouseover",
        handleMouseOver
      );

      document.removeEventListener(
        "mouseleave",
        handleMouseLeave
      );
    };
  }, []);

  return (
    <div
      className={`custom-cursor ${
        isVisible
          ? "is-visible"
          : ""
      } ${
        isHovering
          ? "is-hovering"
          : ""
      }`}
      style={{
        left: position.x,
        top: position.y,
      }}
      aria-hidden="true"
    >
      <span className="custom-cursor-dot" />

      <span className="custom-cursor-ring" />
    </div>
  );
}