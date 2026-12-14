import { ArrowUpRight } from "lucide-react";

import ContactInteractive from "./ContactInteractive";
import "./ContactSection.css";

const contactLinks = [
  {
    label: "EMAIL",
    value: "hasansakkour51@gmail.com",
    href: "mailto:hasansakkour51@gmail.com",
    external: false,
  },
  {
    label: "LINKEDIN",
    value: "linkedin.com/in/hasan-saqour-03480230b",
    href: "https://www.linkedin.com/in/hasan-saqour-03480230b/",
    external: true,
  },
  {
    label: "GITHUB",
    value: "github.com/hasansakkour51-dotcom",
    href: "https://github.com/hasansakkour51-dotcom",
    external: true,
  },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="contact-container">
        <header className="contact-header">
          <div className="contact-eyebrow">
            <span aria-hidden="true" />
            LET&apos;S BUILD SOMETHING
          </div>

          <h2 id="contact-title">
            عندك فكرة؟
            <br />
            <span>خلينا نبنيها.</span>
          </h2>

          <p>
            إذا كنت تبحث عن مطوّر يهتم بالتجربة، التفاصيل،
            والهندسة وراء المنتج — يسعدني أن أسمع عن مشروعك.
          </p>
        </header>

        <ContactInteractive />

        <nav className="contact-links" aria-label="Contact and social links">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="contact-link"
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              aria-label={
                link.external
                  ? `${link.label}: ${link.value} (opens in a new tab)`
                  : `${link.label}: ${link.value}`
              }
            >
              <span className="contact-link-label">
                {link.label}
              </span>

              <span className="contact-link-value">
                {link.value}
              </span>

              <span className="contact-link-arrow" aria-hidden="true">
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </span>
            </a>
          ))}
        </nav>

        <footer className="contact-bottom">
          <span>HASAN SAQOUR</span>

          <span>SOFTWARE ENGINEER · FRONTEND DEVELOPER</span>

          <span>© {CURRENT_YEAR}</span>
        </footer>
      </div>
    </section>
  );
}