
"use client";

import { motion, useReducedMotion } from "framer-motion";

type TechBadgeProps = {
  label: string;
  symbol: string;
  className?: string;
};

export default function TechBadge({
  label,
  symbol,
  className = "",
}: TechBadgeProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`hero-tech-badge ${className}`}
      initial={
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.7, y: 24 }
      }
      animate={
        reduceMotion
          ? { opacity: 1 }
          : { opacity: 1, scale: 1, y: 0 }
      }
      transition={{
        duration: 0.8,
        delay: 0.85,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <motion.div
        className="hero-tech-badge-inner"
        animate={
          reduceMotion
            ? undefined
            : {
                y: [0, -9, 0],
                rotate: [0, 1.5, 0, -1.5, 0],
              }
        }
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <span className="hero-tech-symbol">{symbol}</span>

        <span className="hero-tech-label">{label}</span>

        <span className="hero-tech-status" />
      </motion.div>
    </motion.div>
  );
}
