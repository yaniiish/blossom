"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";

export interface LightboxImage {
  src: string;
  alt: string;
}

/**
 * Lightbox plein ecran (DESIGN.md §4 et §7).
 * role=dialog + aria-modal, focus piege, Esc ferme, fleches pour naviguer.
 * Controlee : ouverte quand `index !== null`.
 */
export function Lightbox({
  images,
  index,
  onClose,
  onIndexChange,
}: {
  images: LightboxImage[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (next: number) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const isOpen = index !== null;

  const goTo = useCallback(
    (next: number) => {
      const count = images.length;
      onIndexChange((next + count) % count);
    },
    [images.length, onIndexChange],
  );

  // Memorise / restaure le focus + verrouille le scroll du body
  useEffect(() => {
    if (!isOpen) return;
    lastFocused.current = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      lastFocused.current?.focus?.();
    };
  }, [isOpen]);

  // Clavier : Esc ferme, fleches naviguent, Tab piege le focus
  useEffect(() => {
    if (!isOpen || index === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goTo(index + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goTo(index - 1);
      } else if (e.key === "Tab") {
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, index, goTo, onClose]);

  if (!isOpen || index === null) return null;

  const current = images[index];
  const hasMany = images.length > 1;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={current.alt}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-4 animate-fade-in sm:p-8"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Fermer"
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-pill bg-cream/90 text-pine shadow-card transition-colors duration-200 hover:bg-cream hover:text-terracotta focus-visible:outline-2 focus-visible:outline-cream focus-visible:outline-offset-2"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      {hasMany && (
        <>
          <LightboxArrow direction="prev" onClick={() => goTo(index - 1)} />
          <LightboxArrow direction="next" onClick={() => goTo(index + 1)} />
        </>
      )}

      <figure
        className="relative flex max-h-full max-w-5xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex max-h-[80vh] w-[88vw] max-w-4xl items-center justify-center">
          <Image
            src={current.src}
            alt={current.alt}
            width={1200}
            height={1600}
            sizes="88vw"
            className="h-auto max-h-[80vh] w-auto rounded-card object-contain shadow-card-hover"
          />
        </div>
        <figcaption className="mt-4 text-center text-sm text-cream">
          {current.alt}
          {hasMany && (
            <span className="ml-2 text-cream/70">
              ({index + 1} / {images.length})
            </span>
          )}
        </figcaption>
      </figure>
    </div>
  );
}

function LightboxArrow({
  direction,
  onClick,
}: {
  direction: "prev" | "next";
  onClick: () => void;
}) {
  const isPrev = direction === "prev";
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={isPrev ? "Image précédente" : "Image suivante"}
      className={`absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-pill bg-cream/90 text-pine shadow-card transition-colors duration-200 hover:bg-cream hover:text-terracotta focus-visible:outline-2 focus-visible:outline-cream focus-visible:outline-offset-2 ${
        isPrev ? "left-3 sm:left-6" : "right-3 sm:right-6"
      }`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d={isPrev ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
