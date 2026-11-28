
"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type TouchEvent,
} from "react";

import Image from "next/image";
import Link from "next/link";

import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

import {
  ArrowUpLeft,
  MoveUpRight,
} from "lucide-react";

import {
  projects,
  type Project,
  type ProjectCategory,
} from "./projectsData";

const filters: Array<{
  id: "all" | ProjectCategory;
  label: string;
}> = [
  { id: "all", label: "الكل" },
  { id: "product", label: "منصات متكاملة" },
  { id: "landing", label: "صفحات وتجارب" },
  { id: "dashboard", label: "لوحات تحكم" },
];

export default function ProjectsInteractive() {
  const [activeFilter, setActiveFilter] =
    useState<"all" | ProjectCategory>("all");

  const reducedMotion = useReducedMotion();

  const visibleProjects = useMemo(() => {
    if (activeFilter === "all") {
      return projects;
    }

    return projects.filter(
      (project) =>
        project.category === activeFilter
    );
  }, [activeFilter]);

  return (
    <div className="projects-workspace">
      <div className="projects-filter-row">
        <div
          className="projects-filter"
          role="group"
          aria-label="تصفية المشاريع حسب التصنيف"
        >
          {filters.map((filter) => {
            const isActive =
              activeFilter === filter.id;

            return (
              <motion.button
                key={filter.id}
                type="button"
                className={`projects-filter-button ${
                  isActive ? "is-active" : ""
                }`}
                aria-pressed={isActive}
                onClick={() =>
                  setActiveFilter(filter.id)
                }
                whileTap={
                  reducedMotion
                    ? undefined
                    : { scale: 0.96 }
                }
              >
                <span>
                  {filter.label}
                </span>

                {isActive && (
                  <motion.span
                    layoutId="projects-filter-pill"
                    className="projects-filter-pill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                    }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        <div
          className="projects-count-wrap"
          aria-live="polite"
        >
          <span className="projects-count-label">
            SHOWING
          </span>

          <span className="projects-count">
            {String(
              visibleProjects.length
            ).padStart(2, "0")}
          </span>

          <span className="projects-count-label">
            / PROJECTS
          </span>
        </div>
      </div>

      <motion.div
        layout
        className="projects-grid"
        aria-label="قائمة المشاريع"
      >
        <AnimatePresence
          mode="popLayout"
          initial={false}
        >
          {visibleProjects.map(
            (project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                reducedMotion={Boolean(
                  reducedMotion
                )}
              />
            )
          )}
        </AnimatePresence>
      </motion.div>

      <div
        className="projects-grid-end"
        aria-hidden="true"
      >
        <span />
        <span>
          END OF SELECTED WORK
        </span>
        <span />
      </div>
    </div>
  );
}

interface ProjectCardProps {
  project: Project;
  index: number;
  reducedMotion: boolean;
}

function ProjectCard({
  project,
  index,
  reducedMotion,
}: ProjectCardProps) {
  const [imageFailed, setImageFailed] =
    useState(false);

  const cardRef =
    useRef<HTMLElement>(null);

  /*
   * Shared interaction values.
   *
   * Mouse, touch and gyroscope all drive
   * these same values.
   */
  const pointerX =
    useMotionValue(50);

  const pointerY =
    useMotionValue(50);

  /*
   * Detect coarse / touch devices.
   */
  const [isTouchDevice, setIsTouchDevice] =
    useState(false);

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
   * Scroll-linked depth.
   *
   * The card gets a very subtle 3D shift
   * while moving through the viewport.
   */
  const { scrollYProgress } =
    useScroll({
      target: cardRef,
      offset: [
        "start end",
        "end start",
      ],
    });

  const scrollRotateX =
    useTransform(
      scrollYProgress,
      [0, 0.5, 1],
      [1.4, 0, -1.4]
    );

  const scrollRotateY =
    useTransform(
      scrollYProgress,
      [0, 0.5, 1],
      [-1.6, 0, 1.6]
    );

  const scrollDepth =
    useTransform(
      scrollYProgress,
      [0, 0.5, 1],
      [10, 0, -10]
    );

  /*
   * Pointer-based rotation.
   *
   * This preserves the original desktop
   * behavior.
   */
  const rawRotateX =
    useTransform(
      pointerY,
      [0, 100],
      [4.5, -4.5]
    );

  const rawRotateY =
    useTransform(
      pointerX,
      [0, 100],
      [-5.5, 5.5]
    );

  const pointerRotateX =
    useSpring(
      rawRotateX,
      {
        stiffness: 170,
        damping: 24,
        mass: 0.65,
      }
    );

  const pointerRotateY =
    useSpring(
      rawRotateY,
      {
        stiffness: 170,
        damping: 24,
        mass: 0.65,
      }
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
   * Spotlight follows the same pointer
   * values used by the 3D rotation.
   */
  const spotlight =
    useMotionTemplate`
      radial-gradient(
        360px circle at
        ${pointerX}% ${pointerY}%,
        rgba(104, 99, 255, 0.19),
        rgba(6, 182, 212, 0.07) 35%,
        transparent 72%
      )
    `;

  /*
   * Device orientation.
   *
   * iOS requires permission from a user gesture.
   * Other browsers can listen directly.
   */
  useEffect(() => {
    if (
      !isTouchDevice ||
      reducedMotion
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
       * Keep the effect intentionally subtle.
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

      /*
       * Convert from -0.5..0.5
       * into the card's 0..100 range.
       */
      pointerX.set(
        50 + x * 50
      );

      pointerY.set(
        50 + y * 50
      );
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
             * Touch drag remains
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
     * Android / browsers without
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
    reducedMotion,
    pointerX,
    pointerY,
  ]);

  /*
   * Touch drag fallback.
   */
  const handleTouchMove = (
    event: TouchEvent<HTMLElement>
  ) => {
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
      0,
      Math.min(
        100,
        ((touch.clientX -
          rect.left) /
          rect.width) *
          100
      )
    );

    const y = Math.max(
      0,
      Math.min(
        100,
        ((touch.clientY -
          rect.top) /
          rect.height) *
          100
      )
    );

    pointerX.set(x);
    pointerY.set(y);
  };

  const handleTouchEnd = () => {
    pointerX.set(50);
    pointerY.set(50);
  };

  /*
   * Original desktop mouse interaction.
   */
  const handlePointerMove = (
    event: PointerEvent<HTMLElement>
  ) => {
    if (
      reducedMotion ||
      event.pointerType ===
        "touch"
    ) {
      return;
    }

    const rect =
      event.currentTarget.getBoundingClientRect();

    const x =
      ((event.clientX -
        rect.left) /
        rect.width) *
      100;

    const y =
      ((event.clientY -
        rect.top) /
        rect.height) *
      100;

    pointerX.set(x);
    pointerY.set(y);
  };

  const handlePointerLeave =
    () => {
      pointerX.set(50);
      pointerY.set(50);
    };

  const handleCardClick =
    () => {
      if (!project.href) {
        return;
      }

      window.location.href =
        project.href;
    };

  const handleCardKeyDown = (
    event: KeyboardEvent<HTMLElement>
  ) => {
    if (!project.href) {
      return;
    }

    if (
      event.key === "Enter" ||
      event.key === " "
    ) {
      event.preventDefault();

      window.location.href =
        project.href;
    }
  };

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={
        reducedMotion
          ? { opacity: 0 }
          : {
              opacity: 0,
              y: 34,
              scale: 0.975,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      exit={
        reducedMotion
          ? { opacity: 0 }
          : {
              opacity: 0,
              y: -18,
              scale: 0.975,
            }
      }
      transition={{
        layout: {
          type: "spring",
          stiffness: 280,
          damping: 30,
        },

        opacity: {
          duration: 0.5,
        },

        y: {
          duration: 0.7,
          delay: reducedMotion
            ? 0
            : Math.min(
                index * 0.045,
                0.36
              ),
          ease: [
            0.22,
            1,
            0.36,
            1,
          ],
        },

        scale: {
          duration: 0.55,
        },
      }}
      className={`project-card project-card-${project.size} ${
        project.href
          ? "project-card-clickable"
          : ""
      }`}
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
      onClick={
        handleCardClick
      }
      onKeyDown={
        handleCardKeyDown
      }
      role={
        project.href
          ? "link"
          : undefined
      }
      tabIndex={
        project.href
          ? 0
          : undefined
      }
      whileTap={
        project.href &&
        !reducedMotion
          ? {
              scale: 0.97,
            }
          : undefined
      }
      style={{
        perspective: 1400,
        touchAction:
          "pan-y",
      }}
    >
      <motion.div
        className="project-card-inner"
        style={
          reducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                y: scrollDepth,
                transformStyle:
                  "preserve-3d",
              }
        }
      >
        <motion.div
          className="project-card-spotlight"
          style={{
            background:
              spotlight,
          }}
          aria-hidden="true"
        />

        <div className="project-card-top">
          <span className="project-number">
            {project.number}
          </span>

          <span className="project-category">
            {project.categoryLabel}
          </span>

          <span className="project-card-indicator">
            <span />
            SELECTED
          </span>
        </div>

        <div className="project-image-stage">
          <div className="project-image-glow" />

          <div className="project-image-frame">
            {!imageFailed &&
            project.image ? (
              <Image
                src={
                  project.image
                }
                alt={`${project.title} — ${project.subtitle}`}
                fill
                sizes="
                  (max-width: 700px) 94vw,
                  (max-width: 1100px) 48vw,
                  42vw
                "
                className="project-image"
                onError={() =>
                  setImageFailed(
                    true
                  )
                }
              />
            ) : (
              <ProjectImageFallback
                project={
                  project
                }
              />
            )}

            <div className="project-image-overlay" />

            <div className="project-image-ui">
              <span>
                PROJECT PREVIEW
              </span>

              <span className="project-image-ui-dot">
                <span />
              </span>
            </div>

            <span className="project-image-index">
              {project.number}{" "}
              / 12
            </span>
          </div>
        </div>

        <div className="project-card-content">
          <div className="project-title-group">
            <span>
              {project.subtitle}
            </span>

            <h3>
              {project.title}
            </h3>
          </div>

          <p>
            {project.description}
          </p>

          <div className="project-card-footer">
            <div
              className="project-technologies"
              aria-label="التقنيات المستخدمة"
            >
              {project.technologies.map(
                (
                  technology
                ) => (
                  <span
                    key={
                      technology
                    }
                  >
                    {
                      technology
                    }
                  </span>
                )
              )}
            </div>

            {project.href ? (
              <Link
                href={
                  project.href
                }
                className="project-view-button"
                aria-label={`عرض مشروع ${project.title}`}
                onClick={(
                  event
                ) =>
                  event.stopPropagation()
                }
              >
                <span>
                  VIEW PROJECT
                </span>

                <MoveUpRight
                  size={
                    15
                  }
                  strokeWidth={
                    1.5
                  }
                />
              </Link>
            ) : (
              <span className="project-coming-soon">
                <span />
                CASE STUDY SOON
              </span>
            )}
          </div>
        </div>

        <div
          className="project-hover-corner"
          aria-hidden="true"
        >
          <ArrowUpLeft
            size={
              17
            }
            strokeWidth={
              1.5
            }
          />
        </div>

        <span
          className="project-card-edge"
          aria-hidden="true"
        />
      </motion.div>
    </motion.article>
  );
}

function ProjectImageFallback({
  project,
}: {
  project: Project;
}) {
  return (
    <div className="project-image-fallback">
      <div className="project-fallback-orbit fallback-orbit-one" />
      <div className="project-fallback-orbit fallback-orbit-two" />

      <div className="project-fallback-content">
        <span>
          SELECTED DIGITAL PRODUCT
        </span>

        <strong>
          {project.title}
        </strong>

        <small>
          {project.subtitle}
        </small>
      </div>

      <div className="project-fallback-bars">
        <span />
        <span />
        <span />
      </div>

      <div className="project-fallback-cross">
        <span />
        <span />
      </div>
    </div>
  );
}
