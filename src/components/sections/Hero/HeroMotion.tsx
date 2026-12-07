
"use client";

import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

export function HeroReveal({
  children,
  delay = 0,
  className,
}: RevealProps) {
  return (
    <div
      className={`hero-reveal ${className ?? ""}`}
      style={{ "--reveal-delay": `${delay}s` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

export function HeroMetaReveal({
  children,
  delay = 0,
  className,
}: RevealProps) {
  return (
    <div
      className={`hero-meta-reveal ${className ?? ""}`}
      style={{ "--reveal-delay": `${delay}s` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

export function HeroLineReveal({
  children,
  delay = 0,
  className,
}: RevealProps) {
  return (
    <div
      className={`hero-line-reveal ${className ?? ""}`}
      style={{ "--reveal-delay": `${delay}s` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
