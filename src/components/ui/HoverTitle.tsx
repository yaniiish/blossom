"use client";

import { useRef, type ElementType, type ReactNode } from "react";

/**
 * Titre avec animation "loupe" au survol : une copie coloree du texte est
 * revelee dans un cercle qui suit le curseur. La copie est aria-hidden pour
 * ne pas etre lue deux fois par les lecteurs d'ecran.
 */
export function HoverTitle({
  as: Tag = "h2",
  children,
  className = "",
  lensColor = "var(--terracotta)",
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  lensColor?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Tag ref={ref} onMouseMove={onMove} className={`hover-title ${className}`}>
      <span className="hover-title__text">{children}</span>
      <span aria-hidden="true" className="hover-title__lens" style={{ color: lensColor }}>
        {children}
      </span>
    </Tag>
  );
}
