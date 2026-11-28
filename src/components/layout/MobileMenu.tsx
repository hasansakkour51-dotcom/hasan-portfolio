"use client";

import {
  useEffect,
  useState,
} from "react";

import Link from "next/link";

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
  const [isOpen, setIsOpen] =
    useState(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow =
      isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        className={`mobile-menu-trigger ${
          isOpen
            ? "is-open"
            : ""
        }`}
        onClick={() =>
          setIsOpen((value) => !value)
        }
        aria-label={
          isOpen
            ? "Close menu"
            : "Open menu"
        }
        aria-expanded={isOpen}
      >
        <span className="mobile-menu-trigger-line" />
        <span className="mobile-menu-trigger-line" />
      </button>

      <div
        className={`mobile-menu-overlay ${
          isOpen
            ? "is-open"
            : ""
        }`}
        onClick={closeMenu}
        aria-hidden={!isOpen}
      >
        <div
          className="mobile-menu-panel"
          onClick={(event) =>
            event.stopPropagation()
          }
        >
          <div className="mobile-menu-top">
            <span>
              NAVIGATION
            </span>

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
              <Link
                key={item.href}
                href={item.href}
                className="mobile-menu-link"
                onClick={closeMenu}
              >
                <span className="mobile-menu-index">
                  {String(
                    index + 1
                  ).padStart(2, "0")}
                </span>

                <span className="mobile-menu-label">
                  {item.label}
                </span>

                <ArrowUpRight
                  size={19}
                  strokeWidth={1.4}
                />
              </Link>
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
              <ArrowUpRight
                size={17}
              />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}