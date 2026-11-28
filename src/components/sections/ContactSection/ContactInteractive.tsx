
"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Quote,
} from "lucide-react";

const EMAIL = "hasansakkour51@gmail.com";

export default function ContactInteractive() {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);

  const rotateX = useSpring(0, {
    stiffness: 120,
    damping: 20,
    mass: 0.6,
  });

  const rotateY = useSpring(0, {
    stiffness: 120,
    damping: 20,
    mass: 0.6,
  });

  const spotlight = useMotionTemplate`
    radial-gradient(
      circle at ${pointerX}% ${pointerY}%,
      rgba(99, 102, 241, 0.22),
      rgba(6, 182, 212, 0.07) 18%,
      transparent 50%
    )
  `;

  useEffect(() => {
    return () => {
      if (resetTimer.current) {
        clearTimeout(resetTimer.current);
      }
    };
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || event.pointerType === "touch") return;

    const rect = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    pointerX.set(x * 100);
    pointerY.set(y * 100);

    rotateX.set((0.5 - y) * 5);
    rotateY.set((x - 0.5) * 7);
  };

  const handlePointerLeave = () => {
    pointerX.set(50);
    pointerY.set(50);
    rotateX.set(0);
    rotateY.set(0);
  };

  const copyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API is unavailable");
      }

      await navigator.clipboard.writeText(EMAIL);

      setCopied(true);
      setCopyFailed(false);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }

    if (resetTimer.current) {
      clearTimeout(resetTimer.current);
    }

    resetTimer.current = setTimeout(() => {
      setCopied(false);
      setCopyFailed(false);
    }, 2200);
  };

  return (
    <div
      className="contact-vault"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <motion.div
        className="contact-vault-glow"
        style={{ background: spotlight }}
        aria-hidden="true"
      />

      <motion.div
        className="contact-vault-world"
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformPerspective: 1400,
              }
        }
      >
        <div
          className="contact-vault-ring contact-vault-ring-one"
          aria-hidden="true"
        />
        <div
          className="contact-vault-ring contact-vault-ring-two"
          aria-hidden="true"
        />

        <div className="contact-vault-status">
          <span />
          AVAILABLE FOR SELECTED PROJECTS
        </div>

        <motion.article
          className="contact-recommendation"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.8 }}
        >
          <div className="contact-recommendation-top">
            <Quote size={28} strokeWidth={1.1} />

            <span>ENGINEERING PHILOSOPHY</span>
          </div>

          <p>
            Great digital products are not only about writing code.
            They are about understanding the experience, solving
            meaningful problems, and caring about every detail.
          </p>

          <div className="contact-recommendation-author">
            <div className="contact-author-avatar">H</div>

            <div>
              <strong>Hasan Saqour</strong>
              <span>PRODUCT · ENGINEERING</span>
            </div>
          </div>
        </motion.article>

        <motion.div
          className="contact-vault-core"
          animate={
            shouldReduceMotion
              ? undefined
              : { y: [0, -6, 0] }
          }
          transition={{
            duration: 5,
            repeat: shouldReduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="contact-vault-core-glass">
            <Mail size={27} strokeWidth={1.2} />

            <span>OPEN CHANNEL</span>

            <strong>LET&apos;S TALK</strong>
          </div>
        </motion.div>

        <button
          type="button"
          className="contact-copy"
          onClick={copyEmail}
          aria-live="polite"
          aria-label="Copy email address"
        >
          <span className="contact-copy-icon">
            {copied ? (
              <Check size={15} />
            ) : (
              <Copy size={15} />
            )}
          </span>

          <span>
            {copied
              ? "EMAIL COPIED"
              : copyFailed
                ? "COPY UNAVAILABLE"
                : EMAIL}
          </span>
        </button>

        <a
          href={`mailto:${EMAIL}`}
          className="contact-main-cta"
        >
          <span>START A CONVERSATION</span>
          <ArrowUpRight size={18} strokeWidth={1.5} />
        </a>

        <div className="contact-vault-coordinates">
          <span>06 / 06 — CONTACT</span>
          <span>DIGITAL · PRODUCT · ENGINEERING</span>
        </div>
      </motion.div>
    </div>
  );
}
