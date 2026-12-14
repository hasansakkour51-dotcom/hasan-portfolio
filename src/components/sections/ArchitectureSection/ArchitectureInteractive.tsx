
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Braces,
  Boxes,
  Code2,
  Database,
  Layers3,
  Network,
  Server,
} from "lucide-react";

const technologies = [
  {
    name: "React",
    detail: "COMPONENTS",
    icon: Boxes,
    className: "architecture-tech-react",
  },
  {
    name: "Next.js",
    detail: "APP ROUTER",
    icon: Network,
    className: "architecture-tech-next",
  },
  {
    name: "TypeScript",
    detail: "TYPE SAFETY",
    icon: Code2,
    className: "architecture-tech-typescript",
  },
  {
    name: "API Layer",
    detail: "DATA FLOW",
    icon: Database,
    className: "architecture-tech-api",
  },
  {
    name: "Server",
    detail: "RENDERING",
    icon: Server,
    className: "architecture-tech-server",
  },
];

const systemLayers = [
  { label: "UI LAYER", icon: Layers3 },
  { label: "LOGIC", icon: Braces },
  { label: "DATA", icon: Database },
];

export default function ArchitectureInteractive() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="architecture-system-panel">
      <div className="architecture-panel-grid" aria-hidden="true" />
      <div className="architecture-panel-glow" aria-hidden="true" />

      <div className="architecture-panel-header">
        <div className="architecture-system-status" dir="ltr">
          <span
            className="architecture-status-indicator"
            aria-hidden="true"
          />
          <span>SYSTEM ONLINE</span>
          <span
            className="architecture-status-divider"
            aria-hidden="true"
          >
            /
          </span>
          <span className="architecture-status-muted">
            STABLE STRUCTURE
          </span>
        </div>

        <div className="architecture-panel-coordinate" dir="ltr">
          <span>HS — 002</span>
          <span>34° / 08°</span>
        </div>
      </div>

      <div
        className="architecture-system-stage"
        dir="ltr"
        role="img"
        aria-label="System architecture diagram showing the central architecture core, React and Next.js components, and their connections."
      >
        <div className="architecture-orbit architecture-orbit-one">
          <motion.span
            className="architecture-orbit-point point-one"
            animate={reducedMotion ? undefined : { rotate: 360 }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>

        <div className="architecture-orbit architecture-orbit-two">
          <motion.span
            className="architecture-orbit-point point-two"
            animate={reducedMotion ? undefined : { rotate: -360 }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>

        <div className="architecture-orbit architecture-orbit-three" />

        <div className="architecture-orbit-center">
          <motion.div
            className="architecture-center-icon"
            animate={
              reducedMotion
                ? undefined
                : {
                    y: [0, -5, 0],
                    scale: [1, 1.035, 1],
                  }
            }
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Layers3 size={27} strokeWidth={1.5} />
          </motion.div>

          <span className="architecture-center-overline">
            SYSTEM CORE
          </span>

          <strong>ARCHITECTURE</strong>

          <span className="architecture-center-caption">
            STRUCTURE · LOGIC · SCALE
          </span>
        </div>

        <motion.div
          className="architecture-tech-node architecture-tech-node-react"
          whileHover={
            reducedMotion ? undefined : { y: -5, scale: 1.04 }
          }
        >
          <div className="architecture-tech-icon">
            <Boxes size={17} />
          </div>

          <div>
            <strong>React</strong>
            <span>COMPONENTS</span>
          </div>

          <span className="architecture-node-signal" />
        </motion.div>

        <motion.div
          className="architecture-tech-node architecture-tech-node-next"
          whileHover={
            reducedMotion ? undefined : { y: -5, scale: 1.04 }
          }
        >
          <div className="architecture-tech-icon">
            <Network size={17} />
          </div>

          <div>
            <strong>Next.js</strong>
            <span>APP ROUTER</span>
          </div>

          <span className="architecture-node-signal" />
        </motion.div>

        <div className="architecture-connection connection-one" />
        <div className="architecture-connection connection-two" />
        <div className="architecture-connection connection-three" />

        <div className="architecture-floating-label architecture-label-bottom">
          <Activity size={14} />
          <span>BUILT TO EVOLVE</span>
          <span className="architecture-label-line" />
        </div>
      </div>

      <div className="architecture-panel-footer">
        <div className="architecture-panel-footer-title">
          <span>FOUNDATION</span>
          <strong>From interface to infrastructure.</strong>
        </div>

        <div className="architecture-layer-list">
          {systemLayers.map((layer, index) => {
            const Icon = layer.icon;

            return (
              <div className="architecture-layer" key={layer.label}>
                <span className="architecture-layer-number">
                  0{index + 1}
                </span>

                <Icon
                  size={15}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />

                <span>{layer.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div
        className="architecture-panel-corner corner-top-left"
        aria-hidden="true"
      />

      <div
        className="architecture-panel-corner corner-bottom-right"
        aria-hidden="true"
      />

      <div
        className="architecture-panel-side-index"
        aria-hidden="true"
      >
        <span>01</span>
        <span />
        <span>03</span>
      </div>

      <div
        className="architecture-tech-rail"
        role="list"
        aria-label="Technology stack"
      >
        {technologies.map((technology) => {
          const Icon = technology.icon;

          return (
            <div
              className={`architecture-rail-item ${technology.className}`}
              key={technology.name}
              role="listitem"
            >
              <Icon
                size={15}
                strokeWidth={1.7}
                aria-hidden="true"
              />

              <span className="architecture-rail-name">
                {technology.name}
              </span>

              <span className="architecture-rail-detail">
                {technology.detail}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
