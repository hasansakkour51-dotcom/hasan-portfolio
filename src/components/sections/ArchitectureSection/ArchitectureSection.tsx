
import { ArrowDownLeft, ArrowUpLeft } from "lucide-react";
import ArchitectureInteractive from "./ArchitectureInteractive";
import "./ArchitectureSection.css";

const principles = [
  {
    number: "01",
    title: "Clean Architecture",
    description:
      "تقسيم واضح للمسؤوليات، ومكوّنات قابلة لإعادة الاستخدام، وبنية تسهّل تطوير المنتج مع الوقت.",
    tags: ["Scalable Structure", "Reusable Components"],
  },
  {
    number: "02",
    title: "Performance First",
    description:
      "الاهتمام بسرعة التحميل، وتقليل JavaScript غير الضروري، وتحسين تجربة المستخدم على مختلف الأجهزة.",
    tags: ["Core Web Vitals", "Optimized Rendering"],
  },
  {
    number: "03",
    title: "Product Experience",
    description:
      "واجهات مدروسة وتفاعلات واضحة، تجمع بين سهولة الاستخدام والهوية البصرية المتماسكة.",
    tags: ["Responsive UX", "Micro Interactions"],
  },
];

export default function ArchitectureSection() {
  return (
    <section
      id="architecture"
      className="architecture-section"
      aria-labelledby="architecture-title"
    >
      <div
        className="architecture-section-noise"
        aria-hidden="true"
      />

      <div className="architecture-container">
        <header className="architecture-heading">
          <div className="architecture-intro">
            <span className="architecture-kicker" dir="ltr">
              <span
                className="architecture-kicker-dot"
                aria-hidden="true"
              />
              HOW I BUILD
              <span
                className="architecture-kicker-line"
                aria-hidden="true"
              />
            </span>

            <p dir="rtl">
              بالنسبة إلي، الواجهة الجميلة هي البداية فقط. القيمة الحقيقية
              تظهر عندما يكون المنتج سريعاً، منظماً، منطقياً، وقادراً على
              النمو بدون أن يتحول الكود إلى فوضى.
            </p>

            <a
              href="#projects"
              className="architecture-text-link"
              dir="rtl"
            >
              <span>شاهد تطبيق ذلك في مشاريعي</span>
              <ArrowDownLeft
                size={17}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="architecture-title-wrap">
            <span className="architecture-index" dir="ltr">
              02 / 06 — ENGINEERING
            </span>

            <h2 id="architecture-title" dir="rtl">
              الكود الجيد
              <br />
              يبدأ من قرار هندسي
              <br />
              <span>صحيح.</span>
            </h2>

            <div
              className="architecture-title-decoration"
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
            </div>
          </div>
        </header>

        <ArchitectureInteractive />

        <div className="architecture-principles">
          {principles.map((principle) => (
            <article
              className="architecture-principle"
              key={principle.number}
            >
              <div className="architecture-principle-top">
                <span>{principle.number}</span>
                <ArrowUpLeft
                  size={17}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>

              <h3>{principle.title}</h3>

              <p dir="rtl">{principle.description}</p>

              <div className="architecture-principle-tags">
                {principle.tags.map((tag) => (
                  <span key={tag} dir="ltr">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
