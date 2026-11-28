
import { ArrowUpRight } from "lucide-react";

import AboutInteractive from "./AboutInteractive";
import "./AboutSection.css";

const aboutStats = [
  {
    value: "React",
    label: "CORE STACK",
  },
  {
    value: "Next.js",
    label: "MODERN WEB",
  },
  {
    value: "01",
    label: "ENGINEERING MINDSET",
  },
];

const principles = [
  {
    number: "01",
    title: "Clarity",
    description:
      "أبني الواجهات بطريقة تجعل الكود واضحاً، منطقياً، وسهل التطوير حتى عندما يكبر المنتج.",
  },
  {
    number: "02",
    title: "Experience",
    description:
      "التصميم بالنسبة إلي ليس طبقة فوق الكود؛ هو جزء من طريقة بناء المنتج من الأساس.",
  },
  {
    number: "03",
    title: "Performance",
    description:
      "أهتم بما يحدث خلف الواجهة بقدر ما أهتم بما يراه المستخدم أمامه.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="about-section"
      aria-labelledby="about-title"
    >
      <div className="about-container">
        <header className="about-header">
          <div className="about-eyebrow">
            <span />
            ABOUT THE ENGINEER
            <span className="about-eyebrow-index">04 / 06</span>
          </div>

          <div className="about-header-grid">
            <div className="about-heading-wrap">
              <span className="about-heading-kicker">
                BEYOND THE INTERFACE
              </span>

              <h2 id="about-title">
                لا أبني
                <br />
                <span>واجهات فقط.</span>
              </h2>
            </div>

            <div className="about-intro">
              <span className="about-intro-mark">“</span>

              <p>
                أبني تجارب رقمية تجمع بين التفكير الهندسي،
                التصميم المدروس، والأداء الحقيقي.
              </p>

              <p>
                أحب تحويل الأفكار المعقدة إلى منتجات واضحة،
                سريعة، وقابلة للتوسع — مع اهتمام بالتفاصيل
                الصغيرة التي تجعل التجربة مختلفة.
              </p>

              <div className="about-intro-signature">
                <span />
                THE WAY I BUILD
              </div>
            </div>
          </div>
        </header>

        <div className="about-world-heading">
          <div>
            <span>HOW I THINK</span>
            <h3>Behind every experience.</h3>
          </div>

          <p>
            THREE FOUNDATIONS
            <span> / </span>
            ONE DIGITAL PRODUCT
          </p>
        </div>

        <AboutInteractive />

        <div className="about-stats">
          {aboutStats.map((stat, index) => (
            <div className="about-stat" key={stat.label}>
              <span className="about-stat-index">
                0{index + 1}
              </span>

              <strong>{stat.value}</strong>

              <span className="about-stat-label">
                {stat.label}
              </span>

              <ArrowUpRight
                className="about-stat-arrow"
                size={17}
                strokeWidth={1.3}
              />
            </div>
          ))}
        </div>

        <div className="about-principles-heading">
          <div>
            <span>MY PRINCIPLES</span>
            <h3>What guides the work.</h3>
          </div>

          <span className="about-principles-count">
            03 PRINCIPLES
          </span>
        </div>

        <div className="about-principles">
          {principles.map((principle) => (
            <article
              className="about-principle"
              key={principle.number}
            >
              <span className="about-principle-number">
                {principle.number}
              </span>

              <div className="about-principle-body">
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </div>

              <span className="about-principle-mark">
                <ArrowUpRight size={19} strokeWidth={1.3} />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
