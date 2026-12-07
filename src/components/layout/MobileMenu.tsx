
"use client";

import { useEffect, useId, useState } from "react";
import {
  ArrowUpRight,
  X,
} from "lucide-react";

import "./MobileMenu.css";

interface MenuItem {
  href: string;
  label: string;
}

interface MobileMenuProps {
  items: MenuItem[];
}

export default function MobileMenu({
  items,
}: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      <button
        type="button"
        className={`mobile-menu-trigger ${
          isOpen ? "is-open" : ""
        }`}
        onClick={() => setIsOpen((value) => !value)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls={menuId}
      >
        <span className="mobile-menu-trigger-line" />
        <span className="mobile-menu-trigger-line" />
      </button>

      <div
        id={menuId}
        className={`mobile-menu-overlay ${
          isOpen ? "is-open" : ""
        }`}
        onClick={closeMenu}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div
          className="mobile-menu-panel"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="mobile-menu-top">
            <span>NAVIGATION</span>

            <button
              type="button"
              className="mobile-menu-close"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          <nav
            className="mobile-menu-nav"
            aria-label="Mobile navigation"
          >
            {items.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-menu-link"
                onClick={closeMenu}
              >
                <span className="mobile-menu-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="mobile-menu-label">
                  {item.label}
                </span>

                <ArrowUpRight
                  size={19}
                  strokeWidth={1.4}
                />
              </a>
            ))}
          </nav>

          <div className="mobile-menu-bottom">
            <div>
              <span className="mobile-menu-bottom-label">
                AVAILABLE FOR SELECTED PROJECTS
              </span>

              <span className="mobile-menu-status">
                <span />
                OPEN TO WORK
              </span>
            </div>

            <a
              href="#contact"
              className="mobile-menu-contact"
              onClick={closeMenu}
            >
              START A CONVERSATION
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
