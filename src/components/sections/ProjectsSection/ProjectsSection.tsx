
import { ArrowDownLeft, Sparkles } from "lucide-react";

import ProjectsInteractive from "./ProjectsInteractive";
import "./ProjectsSection.css";

const projectStats = [
  {
    value: "14",
    label: "SELECTED PROJECTS",
  },
  {
    value: "03",
    label: "CORE CATEGORIES",
  },
  {
    value: "∞",
    label: "IDEAS IN MOTION",
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="projects-section"
      aria-labelledby="projects-title"
    >
      <div
        className="projects-section-glow"
        aria-hidden="true"
      />

      <div
        className="projects-section-grid"
        aria-hidden="true"
      />

      <div className="projects-container">
        <header className="projects-heading">
          <div className="projects-heading-left">
            <div className="projects-eyebrow">
              <span
                className="projects-eyebrow-line"
                aria-hidden="true"
              />

              <Sparkles
                size={13}
                aria-hidden="true"
              />

              <span>SELECTED WORK / 2026</span>
            </div>

            <h2 id="projects-title" dir="rtl">
              مشاريع
              <br />
              <span>بنيتها فعلياً.</span>
            </h2>

            <div
              className="projects-heading-index"
              aria-hidden="true"
            >
              <span>03</span>
              <span className="projects-heading-index-line" />
              <span>06</span>
            </div>
          </div>

          <div className="projects-heading-right">
            <p dir="rtl">
              مجموعة مختارة من المشاريع التي تعكس طريقة تفكيري
              في بناء المنتجات الرقمية، من التجربة البصرية إلى
              الهندسة والأداء.
            </p>

            <div className="projects-stats">
              {projectStats.map((stat, index) => (
                <div className="projects-stat" key={stat.label}>
                  <span className="projects-stat-index">
                    0{index + 1}
                  </span>

                  <strong>{stat.value}</strong>

                  <span className="projects-stat-label">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <a href="#about" className="projects-about-link">
              <span>MORE ABOUT MY APPROACH</span>

              <ArrowDownLeft
                size={15}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </div>
        </header>

        <ProjectsInteractive />
      </div>

      <div
        className="projects-side-mark"
        aria-hidden="true"
      >
        <span>SELECTED</span>
        <span />
        <span>WORK</span>
      </div>
    </section>
  );
}
