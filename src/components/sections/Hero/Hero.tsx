
import Link from "next/link";
import {
  ArrowDown,
  ArrowDownLeft,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

import HeroInteractive from "./HeroInteractive";
import {
  HeroLineReveal,
  HeroMetaReveal,
  HeroReveal,
} from "./HeroMotion";

import MagneticLink from "../../ui/MagneticLink";

import "./Hero.css";

const specialties = [
  "Frontend Engineering",
  "Creative Development",
  "Digital Experiences",
];

const heroMetrics = [
  { number: "01", label: "ENGINEERING" },
  { number: "02", label: "EXPERIENCE" },
  { number: "03", label: "DETAIL" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-section"
      aria-labelledby="hero-title"
    >
      <div className="hero-noise" aria-hidden="true" />
      <div className="hero-ambient hero-ambient-one" aria-hidden="true" />
      <div className="hero-ambient hero-ambient-two" aria-hidden="true" />

      <div className="hero-container">
        {/* Left editorial content */}
        <div className="hero-content">
          <HeroReveal delay={0.1}>
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-indicator">
                <span />
              </span>

              <span className="hero-eyebrow-label">
                INDEPENDENT SOFTWARE ENGINEER
              </span>

              <span className="hero-eyebrow-index">PORTFOLIO — 2026</span>
            </div>
          </HeroReveal>

          <div className="hero-heading-wrap">
            <HeroReveal delay={0.2}>
              <span className="hero-heading-kicker">
                HELLO, I'M HASAN
              </span>
            </HeroReveal>

            <HeroReveal delay={0.32}>
              <h1 id="hero-title" dir="rtl">
                أبني تجارب
                <span className="hero-title-line">
                  <span className="hero-title-accent">رقمية</span>
                  <span className="hero-title-period">.</span>
                </span>
                تستحق أن تُذكر.
              </h1>
            </HeroReveal>

            <HeroLineReveal delay={0.55}>
              <div className="hero-heading-underline" />
            </HeroLineReveal>
          </div>

          <HeroReveal delay={0.62}>
            <p className="hero-description" dir="rtl">
              أنا حسن صقور، مهندس برمجيات ومطور واجهات أمامية أركز على بناء
              منتجات ويب حديثة تجمع بين الهندسة النظيفة،
              الأداء العالي، والتجارب البصرية الاستثنائية.
            </p>
          </HeroReveal>

          <HeroReveal delay={0.76}>
            <div className="hero-actions">
              <MagneticLink
                href="#projects"
                className="hero-primary-button"
              >
                <span>استكشف أعمالي</span>

                <span className="hero-primary-icon">
                  <ArrowLeft size={18} strokeWidth={1.5} />
                </span>
              </MagneticLink>

              <Link
                href="#about"
                className="hero-secondary-button"
              >
                <span>اكتشف رحلتي</span>
                <ArrowDownLeft size={17} strokeWidth={1.5} />
              </Link>
            </div>
          </HeroReveal>

          <HeroMetaReveal delay={0.95}>
            <div className="hero-specialties">
              {specialties.map((item, index) => (
                <span key={item}>
                  {item}
                  {index !== specialties.length - 1 && (
                    <i aria-hidden="true">/</i>
                  )}
                </span>
              ))}
            </div>
          </HeroMetaReveal>

          <HeroMetaReveal delay={1.1}>
            <div className="hero-metrics">
              {heroMetrics.map((item) => (
                <div className="hero-metric" key={item.number}>
                  <span className="hero-metric-number">
                    {item.number}
                  </span>

                  <span className="hero-metric-label">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </HeroMetaReveal>
        </div>

        {/* Interactive portrait composition */}
        <HeroInteractive />
      </div>

      {/* Bottom navigation hint */}
      <HeroMetaReveal delay={1.3} className="hero-bottom">
        <div className="hero-bottom-left">
          <Sparkles size={14} />
          <span>DESIGNED TO MAKE AN IMPACT</span>
        </div>

        <a href="#architecture" className="hero-scroll">
          <span>SCROLL TO EXPLORE</span>

          <span className="hero-scroll-icon">
            <ArrowDown size={15} strokeWidth={1.5} />
          </span>
        </a>

        <div className="hero-bottom-right">
          <span>51°30' N</span>
          <span className="hero-bottom-divider" />
          <span>ONLINE</span>
        </div>
      </HeroMetaReveal>

      <div className="hero-side-index" aria-hidden="true">
        <span>01</span>
        <span className="hero-side-index-line" />
        <span>06</span>
      </div>
    </section>
  );
}
