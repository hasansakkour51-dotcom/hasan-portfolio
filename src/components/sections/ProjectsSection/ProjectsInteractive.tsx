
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
    <div className="w-full">
      {/* Filters */}
      <div className="mb-10 flex flex-col gap-5 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => {
            const active = activeFilter === filter.id;

            return (
              <motion.button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                className={[
                  "relative overflow-hidden rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300",
                  active
                    ? "border-white/20 bg-white text-black"
                    : "border-white/10 bg-white/[0.03] text-white/55 hover:border-white/20 hover:bg-white/[0.07] hover:text-white",
                ].join(" ")}
              >
                <span className="relative z-10">
                  {filter.label}
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-white/35">
          <span className="h-px w-8 bg-white/15" />

          <motion.span
            key={visibleProjects.length}
            initial={
              reducedMotion
                ? false
                : { opacity: 0, y: 6 }
            }
            animate={
              reducedMotion
                ? undefined
                : { opacity: 1, y: 0 }
            }
          >
            {String(visibleProjects.length).padStart(2, "0")} projects
          </motion.span>
        </div>
      </div>

      {/* Projects grid */}
      <motion.div
        layout={!reducedMotion}
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        <AnimatePresence
          mode="popLayout"
          initial={false}
        >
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

  /*
   * Local pointer values.
   * Each card updates only its own values.
   */
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);

  const rotateX = useSpring(
    useTransform(
      pointerY,
      [0, 100],
      reducedMotion ? [0, 0] : [7, -7]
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
      reducedMotion ? [0, 0] : [-7, 7]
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

  /*
   * Update pointer position without measuring the DOM
   * repeatedly. The bounding rectangle is read only
   * during the interaction.
   */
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

  /* Mouse */
  const handlePointerEnter = (
    event: PointerEvent<HTMLElement>
  ) => {
    if (event.pointerType !== "mouse") {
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
    if (event.pointerType !== "mouse") {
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

  /* Touch */
  const handleTouchStart = (
    event: TouchEvent<HTMLElement>
  ) => {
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

  /* Keyboard */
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
      role="article"
      onKeyDown={handleKeyDown}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: 30 }
      }
      whileInView={
        reducedMotion
          ? undefined
          : { opacity: 1, y: 0 }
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
      className="group relative cursor-pointer outline-none"
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative"
      >
        {/* Main card */}
        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.025] transition-colors duration-500 group-hover:border-white/20">
          {/* Spotlight */}
          <motion.div
            aria-hidden="true"
            style={{
              background: spotlight,
            }}
            className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />

          {/* Project header */}
          <div className="relative z-20 flex items-center justify-between px-5 pt-5 sm:px-6 sm:pt-6">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="h-px w-8 bg-white/10" />

              <span className="text-[10px] uppercase tracking-[0.18em] text-white/40">
                {project.categoryLabel}
              </span>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/20 text-white/45 transition-all duration-300 group-hover:border-white/20 group-hover:bg-white group-hover:text-black">
              <ArrowUpLeft
                size={15}
                strokeWidth={1.7}
              />
            </div>
          </div>

          {/* Image */}
          <div className="relative px-4 pb-0 pt-4 sm:px-5 sm:pt-5">
            <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-black/30">
              <div className="relative aspect-[16/10] overflow-hidden">
                {!imageFailed ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="
                      (max-width: 700px) 94vw,
                      (max-width: 1100px) 48vw,
                      42vw
                    "
                    loading="lazy"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    onError={() => setImageFailed(true)}
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/[0.025]">
                    <div className="text-center">
                      <div className="mb-2 text-xs uppercase tracking-[0.25em] text-white/20">
                        Project
                      </div>

                      <div className="text-lg font-medium text-white/40">
                        {project.title}
                      </div>
                    </div>
                  </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70" />

                <div className="pointer-events-none absolute inset-0 rounded-[22px] border border-white/[0.08]" />

                <div className="pointer-events-none absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full border border-white/10 bg-black/35 text-white/70 opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <MoveUpRight
                    size={16}
                    strokeWidth={1.6}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="relative z-20 px-5 pb-6 pt-6 sm:px-6 sm:pb-7">
            <div className="mb-5 flex items-start justify-between gap-6">
              <div>
                <h3 className="text-2xl font-medium tracking-[-0.04em] text-white sm:text-[28px]">
                  {project.title}
                </h3>

                <p className="mt-2 max-w-[34rem] text-sm leading-7 text-white/45 sm:text-[15px]">
                  {project.subtitle}
                </p>
              </div>

              <div className="hidden shrink-0 text-right sm:block">
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/25">
                  Type
                </div>

                <div className="mt-2 text-xs text-white/50">
                  {project.categoryLabel}
                </div>
              </div>
            </div>

            <p className="max-w-[42rem] text-sm leading-7 text-white/35">
              {project.description}
            </p>

            {/* Technologies */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((technology: string) => (
                <span
                  key={technology}
                  className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] text-white/35 transition-colors duration-300 group-hover:border-white/15 group-hover:text-white/50"
                >
                  {technology}
                </span>
              ))}
            </div>

            {/* Footer */}
            <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/25">
                Selected project
              </span>

              {project.href ? (
                <Link
                  href={project.href}
                  onClick={(event) => {
                    event.stopPropagation();
                  }}
                  className="group/link inline-flex items-center gap-2 text-xs font-medium text-white/55 transition-colors duration-300 hover:text-white"
                >
                  <span>View project</span>

                  <MoveUpRight
                    size={14}
                    strokeWidth={1.6}
                    className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  />
                </Link>
              ) : (
                <span className="text-xs text-white/25">
                  Coming soon
                </span>
              )}
            </div>
          </div>

          {/* Edge highlights */}
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          <div className="pointer-events-none absolute bottom-0 left-8 h-px w-24 bg-white/10 opacity-0 transition-all duration-500 group-hover:w-40 group-hover:opacity-100" />
        </div>
      </motion.div>
    </motion.article>
  );
}
