"use client";

import Link from "next/link";
import {
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";

interface MagneticLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export default function MagneticLink({
  href,
  children,
  className = "",
}: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const [transform, setTransform] = useState({
    x: 0,
    y: 0,
  });

  const handleMouseMove = (
    event: MouseEvent<HTMLAnchorElement>
  ) => {
    const element = ref.current;

    if (!element) return;

    const rect = element.getBoundingClientRect();

    const x =
      (event.clientX - rect.left - rect.width / 2) * 0.18;

    const y =
      (event.clientY - rect.top - rect.height / 2) * 0.18;

    setTransform({ x, y });
  };

  const handleMouseLeave = () => {
    setTransform({
      x: 0,
      y: 0,
    });
  };

  return (
    <Link
      ref={ref}
      href={href}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }}
    >
      {children}
    </Link>
  );
}