
"use client";

import {
  useMemo,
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

const filters: {
  id: "all" | ProjectCategory;
  label: string;
}[] = [
  { id: "all", label: "الكل" },
  { id: "product", label: "منصات متكاملة" },
  { id: "landing", label: "صفحات وتجارب" },
  { id: "dashboard", label: "لوحات تحكم" },
];

type ProjectsInteractiveProps = {
  projects?: Project[];
};

export default function ProjectsInteractive({
  projects: projectList = projects,
}: ProjectsInteractiveProps) {
  const [activeFilter, setActiveFilter] =
    useState<"all" | ProjectCategory>("all");

  const reducedMotion = useReducedMotion();

  const visibleProjects = useMemo(() => {
    if (activeFilter === "all") {
      return projectList;
    }

    return projectList.filter(
      (project) => project.category === activeFilter
    );
  }, [activeFilter, projectList]);

  return (
    <div className="projects-workspace">
      <div className="projects-filter-row">
        <div
          className="projects-filter"
          role="group"
          aria-label="تصفية المشاريع حسب الفئة"
        >
          {filters.map((filter) => {
            const active = activeFilter === filter.id;

            return (
              <motion.button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                whileTap={
                  reducedMotion ? undefined : { scale: 0.96 }
                }
                aria-pressed={active}
                className={`projects-filter-button${active ? " is-active" : ""}`}
              >
                {filter.label}
              </motion.button>
            );
          })}
        </div>

        <div className="projects-count-wrap" aria-live="polite">
          <span className="projects-count-line" aria-hidden="true" />

          <motion.span
            key={visibleProjects.length}
            className="projects-count"
            initial={
              reducedMotion ? false : { opacity: 0, y: 6 }
            }
            animate={
              reducedMotion ? undefined : { opacity: 1, y: 0 }
            }
          >
            {String(visibleProjects.length).padStart(2, "0")}
          </motion.span>

          <span className="projects-count-label">
            PROJECTS
          </span>
        </div>
      </div>

      <motion.div
        layout={!reducedMotion}
        className="projects-grid"
        aria-label="المشاريع المختارة"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              reducedMotion={reducedMotion}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {visibleProjects.length === 0 && (
        <div className="projects-empty-state" role="status">
          لا توجد مشاريع ضمن هذه الفئة حالياً.
        </div>
      )}

      <div className="projects-grid-end" aria-hidden="true">
        <span />
        <span>END OF SELECTION</span>
        <span />
      </div>
    </div>
  );
}

/* ========================================================================== */
/* Project Card                                                               */
/* ========================================================================== */

type ProjectCardProps = {
  project: Project;
  index: number;
  reducedMotion: boolean | null;
};

function ProjectCard({
  project,
  index,
  reducedMotion,
}: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);

  const rotateX = useSpring(
    useTransform(
      pointerY,
      [0, 100],
      reducedMotion ? [0, 0] : [5, -5]
    ),
    {
      stiffness: 140,
      damping: 24,
      mass: 0.7,
    }
  );

  const rotateY = useSpring(
    useTransform(
      pointerX,
      [0, 100],
      reducedMotion ? [0, 0] : [-5, 5]
    ),
    {
      stiffness: 140,
      damping: 24,
      mass: 0.7,
    }
  );

  const spotlightX = useTransform(
    pointerX,
    (value) => `${value}%`
  );

  const spotlightY = useTransform(
    pointerY,
    (value) => `${value}%`
  );

  const spotlight = useMotionTemplate`
    radial-gradient(
      circle 240px at ${spotlightX} ${spotlightY},
      rgba(255,255,255,0.10),
      rgba(255,255,255,0.035) 34%,
      transparent 70%
    )
  `;

  const updatePointer = (
    clientX: number,
    clientY: number,
    element: HTMLElement
  ) => {
    const bounds = element.getBoundingClientRect();

    if (!bounds.width || !bounds.height) {
      return;
    }

    pointerX.set(
      Math.max(
        0,
        Math.min(
          100,
          ((clientX - bounds.left) / bounds.width) * 100
        )
      )
    );

    pointerY.set(
      Math.max(
        0,
        Math.min(
          100,
          ((clientY - bounds.top) / bounds.height) * 100
        )
      )
    );
  };

  const resetPointer = () => {
    pointerX.set(50);
    pointerY.set(50);
  };

  const handlePointerEnter = (
    event: PointerEvent<HTMLElement>
  ) => {
    if (event.pointerType !== "mouse" || reducedMotion) {
      return;
    }

    updatePointer(
      event.clientX,
      event.clientY,
      event.currentTarget
    );
  };

  const handlePointerMove = (
    event: PointerEvent<HTMLElement>
  ) => {
    if (event.pointerType !== "mouse" || reducedMotion) {
      return;
    }

    updatePointer(
      event.clientX,
      event.clientY,
      event.currentTarget
    );
  };

  const handlePointerLeave = () => {
    resetPointer();
  };

  const handleTouchStart = (
    event: TouchEvent<HTMLElement>
  ) => {
    if (reducedMotion) {
      return;
    }

    const touch = event.touches[0];

    if (!touch) {
      return;
    }

    updatePointer(
      touch.clientX,
      touch.clientY,
      event.currentTarget
    );
  };

  const handleTouchMove = (
    event: TouchEvent<HTMLElement>
  ) => {
    if (reducedMotion) {
      return;
    }

    const touch = event.touches[0];

    if (!touch) {
      return;
    }

    updatePointer(
      touch.clientX,
      touch.clientY,
      event.currentTarget
    );
  };

  const handleTouchEnd = () => {
    resetPointer();
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLElement>
  ) => {
    if (
      event.key !== "Enter" &&
      event.key !== " "
    ) {
      return;
    }

    const target =
      event.currentTarget.querySelector<HTMLAnchorElement>(
        "a"
      );

    if (target) {
      event.preventDefault();
      target.click();
    }
  };

  return (
    <motion.article
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
      initial={
        reducedMotion ? false : { opacity: 0, y: 30 }
      }
      whileInView={
        reducedMotion ? undefined : { opacity: 1, y: 0 }
      }
      viewport={{
        once: true,
        amount: 0.12,
      }}
      exit={
        reducedMotion
          ? undefined
          : {
              opacity: 0,
              y: 20,
              scale: 0.98,
            }
      }
      transition={{
        duration: 0.55,
        delay: reducedMotion ? 0 : index * 0.025,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{
        perspective: 1400,
        touchAction: "pan-y",
      }}
      className="project-card"
    >
      <motion.div
        className="project-card-motion"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        <div className="project-card-inner">
          <motion.div
            aria-hidden="true"
            style={{ background: spotlight }}
            className="project-card-spotlight"
          />

          <div className="project-card-top">
            <div className="project-card-meta">
              <span className="project-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="project-meta-divider" />

              <span className="project-category">
                {project.categoryLabel}
              </span>
            </div>

            <div
              className="project-card-indicator"
              aria-hidden="true"
            >
              <ArrowUpLeft
                size={17}
                strokeWidth={1.6}
              />
            </div>
          </div>

          <div className="project-image-stage">
            <div className="project-image-frame">
              <div className="project-image-viewport">
                {!imageFailed ? (
                  <Image
                    src={project.image}
                    alt={`معاينة مشروع ${project.title}`}
                    fill
                    sizes="
                      (max-width: 700px) 94vw,
                      (max-width: 1100px) 48vw,
                      42vw
                    "
                    loading="lazy"
                    className="project-image"
                    onError={() => setImageFailed(true)}
                  />
                ) : (
                  <div className="project-image-fallback">
                    <span>PROJECT PREVIEW</span>
                    <strong>{project.title}</strong>
                  </div>
                )}

                <div
                  className="project-image-overlay"
                  aria-hidden="true"
                />

                <div
                  className="project-image-index"
                  aria-hidden="true"
                >
                  0{index + 1} / SELECTED
                </div>

                <div
                  className="project-image-action"
                  aria-hidden="true"
                >
                  <MoveUpRight
                    size={17}
                    strokeWidth={1.6}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="project-card-content">
            <div className="project-title-group">
              <div className="project-title-meta">
                <span>FEATURED PROJECT</span>

                <span className="project-title-meta-line" />

                <span>{project.categoryLabel}</span>
              </div>

              <h3>{project.title}</h3>

              <p className="project-subtitle">
                {project.subtitle}
              </p>
            </div>

            <p className="project-description">
              {project.description}
            </p>

            <div
              className="project-technologies"
              aria-label="التقنيات المستخدمة"
            >
              {project.technologies.map((technology: string) => (
                <span key={technology}>
                  {technology}
                </span>
              ))}
            </div>

            <div className="project-card-footer">
              <span className="project-footer-label">
                SELECTED WORK
              </span>

              {project.href ? (
                <Link
                  href={project.href}
                  onClick={(event) => {
                    event.stopPropagation();
                  }}
                  className="project-view-button"
                >
                  <span>View project</span>

                  <MoveUpRight
                    size={15}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </Link>
              ) : (
                <span className="project-coming-soon">
                  <span aria-hidden="true" />
                  Coming soon
                </span>
              )}
            </div>
          </div>

          <div
            className="project-card-edge"
            aria-hidden="true"
          />
        </div>
      </motion.div>
    </motion.article>
  );
}
