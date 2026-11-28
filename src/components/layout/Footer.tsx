
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowUp,
} from "lucide-react";

import "./Footer.css";

const footerLinks = [
  { href: "#home", label: "HOME" },
  { href: "#architecture", label: "ARCHITECTURE" },
  { href: "#projects", label: "WORK" },
  { href: "#about", label: "ABOUT" },
  { href: "#recommendation", label: "RECOMMENDATION" },
  { href: "#contact", label: "CONTACT" },
];

const socialLinks = [
  {
    label: "LINKEDIN",
    href: "https://www.linkedin.com/in/hasan-saqour-03480230b/",
  },
  {
    label: "GITHUB",
    href: "https://github.com/hasansakkour51-dotcom",
  },
];

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="site-footer">
      <div className="footer-container">

        {/* Top */}
        <div className="footer-top">
          <div className="footer-brand">
            <Link
              href="#home"
              className="footer-logo"
              aria-label="Hasan Saqour home"
            >
              <span className="footer-logo-mark">
                HS
              </span>

              <span className="footer-logo-name">
                HASAN
                <span>SAQOUR</span>
              </span>
            </Link>

            <p>
              Software Engineer &amp; Frontend Developer
              <br />
              building digital experiences with intent.
            </p>
          </div>

          <a
            href="#home"
            className="footer-back-top-link"
          >
            <span>BACK TO TOP</span>

            <span className="footer-back-top-icon">
              <ArrowUp
                size={16}
                strokeWidth={1.4}
              />
            </span>
          </a>
        </div>

        {/* Main navigation */}
        <div className="footer-main">
          <div className="footer-navigation">
            <span className="footer-label">
              NAVIGATION
            </span>

            <nav aria-label="Footer navigation">
              {footerLinks.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="footer-nav-link"
                >
                  <span className="footer-nav-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span>{link.label}</span>

                  <ArrowUpRight
                    size={13}
                    strokeWidth={1.3}
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </nav>
          </div>

          <div className="footer-connect">
            <span className="footer-label">
              ELSEWHERE
            </span>

            <div className="footer-socials">
              {socialLinks.map((link) =>
                link.href ? (
                  <a
                    key={link.label}
                    href={link.href}
                    className="footer-social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{link.label}</span>

                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.3}
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <div
                    key={link.label}
                    className="footer-social-link footer-social-pending"
                  >
                    <span>{link.label}</span>

                    <span className="footer-coming-soon">
                    https://www.linkedin.com/in/hasan-saqour-03480230b/
                    </span>
                  </div>
                )
              )}
            </div>

            <a
              href="mailto:hasansakkour51@gmail.com"
              className="footer-email"
            >
              hasansakkour51@gmail.com
              <ArrowUpRight
                size={12}
              />
            </a>
          </div>

          <div className="footer-availability">
            <span className="footer-label">
              STATUS
            </span>

            <div className="footer-status">
              <span className="footer-status-dot" />

              <span>
                AVAILABLE FOR SELECTED PROJECTS
              </span>
            </div>

            <p>
              Open to meaningful collaborations,
              product work, and ambitious digital
              experiences.
            </p>
          </div>
        </div>

        {/* Signature */}
        <div className="footer-signature">
          <span className="footer-signature-mark">
            H
          </span>

          <div className="footer-signature-copy">
            <strong>
              BUILD WITH INTENT.
            </strong>

            <small>
              DESIGN · ENGINEERING · EXPERIENCE
            </small>
          </div>

          <span className="footer-signature-index">
            HS / {currentYear}
          </span>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <span>
            © {currentYear} HASAN SAQOUR
          </span>

          <span>
            SOFTWARE ENGINEER · FRONTEND DEVELOPER
          </span>

          <span>
            BUILT WITH REACT · NEXT.JS
          </span>
        </div>
      </div>
    </footer>
  );
}
