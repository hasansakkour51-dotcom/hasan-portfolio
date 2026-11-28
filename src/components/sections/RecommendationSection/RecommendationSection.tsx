import Image from "next/image";
import { Award, ExternalLink } from "lucide-react";

import "./RecommendationSection.css";

export default function RecommendationSection() {
  return (
    <section
      id="recommendation"
      className="recommendation-section"
      aria-labelledby="recommendation-title"
    >
      <div className="recommendation-container">
        <header className="recommendation-heading">
          <div className="recommendation-eyebrow">
            <span className="recommendation-eyebrow-line" />
            RECOGNITION &amp; RECOMMENDATION
            <span className="recommendation-index">05 / 06</span>
          </div>

          <div className="recommendation-heading-content">
            <div>
              <span className="recommendation-kicker">A LETTER THAT SPEAKS FOR THE WORK</span>
              <h2 id="recommendation-title" dir="ltr">
                Recognized for <span>the craft.</span>
              </h2>
            </div>

            <p dir="rtl">
              شهادة توصية من تمكين توثّق إتمام مسار تطوير الواجهات الأمامية،
              والتقييم الذي حصلت عليه خلال البرنامج التدريبي.
            </p>
          </div>
        </header>

        <div className="recommendation-layout">
          <div className="recommendation-side-note" aria-hidden="true">
            <span className="recommendation-side-rule" />
            <span>OFFICIAL DOCUMENT</span>
            <span className="recommendation-side-vertical">TAMKEEN · 2026</span>
          </div>

          <figure className="recommendation-certificate">
            <div className="recommendation-certificate-topline">
              <span><Award size={14} strokeWidth={1.5} /> TRAINING RECOGNITION</span>
              <span>120 HOURS · FRONTEND DEVELOPMENT</span>
              <a
                href="/images/tamkeen-recommendation.jpg"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open the original Tamkeen recommendation letter in a new tab"
              >
                OPEN ORIGINAL <ExternalLink size={12} />
              </a>
            </div>

            <a
              className="recommendation-image-link"
              href="/images/tamkeen-recommendation.jpg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open the original Tamkeen recommendation letter in a new tab"
            >
              <Image
                src="/images/tamkeen-recommendation.jpg"
                alt="Original Tamkeen Letter of Recommendation for Hasan Saqour, including its decorative blue border, evaluations, signatures, award seal, date, and QR code"
                width={656}
                height={926}
                sizes="(max-width: 760px) 100vw, (max-width: 1200px) 82vw, 900px"
                quality={95}
                className="recommendation-certificate-image"
              />
            </a>

            <figcaption className="recommendation-certificate-caption">
              <span>01 — LETTER OF RECOMMENDATION</span>
              <span>ISSUED BY TAMKEEN · 02 FEB 2026</span>
            </figcaption>
          </figure>
        </div>

        <div className="recommendation-bottom-note">
          <span className="recommendation-bottom-line" />
          <span>SKILLS · CONSISTENCY · ENGINEERING</span>
          <span className="recommendation-bottom-line" />
        </div>
      </div>
    </section>
  );
}
