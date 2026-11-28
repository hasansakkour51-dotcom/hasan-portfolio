import Link from "next/link";

import MobileMenu from "./MobileMenu";

import "./Navbar.css";

const navItems = [
  {
    href: "#home",
    label: "HOME",
  },
  {
    href: "#architecture",
    label: "ARCHITECTURE",
  },
  {
    href: "#projects",
    label: "WORK",
  },
  {
    href: "#about",
    label: "ABOUT",
  },
  {
    href: "#recommendation",
    label: "RECOGNITION",
  },
  {
    href: "#contact",
    label: "CONTACT",
  },
];

export default function Navbar() {
  return (
    <header className="site-navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <Link
          href="#home"
          className="navbar-logo"
          aria-label="Hasan Saqour home"
        >
          <span className="navbar-logo-mark">
            HS
          </span>

          <span className="navbar-logo-name">
            HASAN
            <span>SAQOUR</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          className="navbar-nav"
          aria-label="Main navigation"
        >
          {navItems.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="navbar-link"
            >
              <span className="navbar-link-index">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span>
                {item.label}
              </span>
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="navbar-right">
          <a
            href="#contact"
            className="navbar-availability"
          >
            <span className="navbar-status-dot" />

            <span>
              AVAILABLE
            </span>
          </a>

          <MobileMenu items={navItems} />
        </div>
      </div>
    </header>
  );
}