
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
            <span
              className="recommendation-eyebrow-line"
              aria-hidden="true"
            />
            <span>RECOGNITION &amp; RECOMMENDATION</span>
            <span className="recommendation-index" dir="ltr">
              05 / 06
            </span>
          </div>

          <div className="recommendation-heading-content">
            <div className="recommendation-title-wrap">
              <span className="recommendation-kicker">
                A LETTER THAT SPEAKS FOR THE WORK
              </span>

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
          <div
            className="recommendation-side-note"
            aria-hidden="true"
          >
            <span className="recommendation-side-rule" />
            <span>OFFICIAL DOCUMENT</span>
            <span className="recommendation-side-vertical">
              TAMKEEN · 2026
            </span>
          </div>

          <figure className="recommendation-certificate">
            <div className="recommendation-certificate-topline">
              <span className="recommendation-document-type">
                <Award
                  size={14}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                TRAINING RECOGNITION
              </span>

              <span className="recommendation-document-details">
                120 HOURS · FRONTEND DEVELOPMENT
              </span>

              <a
                className="recommendation-original-link"
                href="/images/tamkeen-recommendation.jpg"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open the original Tamkeen recommendation letter in a new tab"
              >
                OPEN ORIGINAL
                <ExternalLink
                  size={12}
                  aria-hidden="true"
                />
              </a>
            </div>

            <a
              className="recommendation-image-link"
              href="/images/tamkeen-recommendation.jpg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View the original Tamkeen recommendation letter in a new tab"
            >
              <Image
                src="/images/tamkeen-recommendation.jpg"
                alt="Tamkeen letter of recommendation issued to Hasan Saqour, showing the official evaluation, signatures, award seal, date, and QR code."
                width={656}
                height={926}
                sizes="(max-width: 47.5rem) 100vw, (max-width: 75rem) 82vw, 56.25rem"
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

        <div
          className="recommendation-bottom-note"
          aria-label="Skills, consistency, and engineering"
        >
          <span
            className="recommendation-bottom-line"
            aria-hidden="true"
          />
          <span>SKILLS · CONSISTENCY · ENGINEERING</span>
          <span
            className="recommendation-bottom-line"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
