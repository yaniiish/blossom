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
 *
 * `variant` :
 *  - "fit"  : l'image tient dans la fenetre (photos de galerie).
 *  - "tall" : grand format vertical, scrollable, pour les cartes du menu
 *             (texte lisible meme si l'image depasse la hauteur d'ecran).
 */
export function Lightbox({
  images,
  index,
  onClose,
  onIndexChange,
  variant = "fit",
}: {
  images: LightboxImage[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (next: number) => void;
  variant?: "fit" | "tall";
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

  // Remet le scroll en haut a chaque changement d'image
  useEffect(() => {
    if (isOpen) dialogRef.current?.scrollTo({ top: 0 });
  }, [index, isOpen]);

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
  const isTall = variant === "tall";

  const imgClass = isTall
    ? "h-auto w-[min(94vw,860px)] max-w-full rounded-card shadow-card-hover"
    : "h-auto max-h-[88vh] w-auto max-w-[92vw] rounded-card object-contain shadow-card-hover";

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={current.alt}
      className="fixed inset-0 z-[100] overflow-y-auto overscroll-contain bg-ink/90 animate-fade-in"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Fermer"
        className="fixed right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-pill bg-cream/90 text-pine shadow-card transition-colors duration-200 hover:bg-cream hover:text-terracotta focus-visible:outline-2 focus-visible:outline-cream focus-visible:outline-offset-2"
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

      <div className="flex min-h-full items-center justify-center p-3 sm:p-6">
        <figure
          className="flex flex-col items-center"
          onClick={(e) => e.stopPropagation()}
        >
          <Image
            src={current.src}
            alt={current.alt}
            width={1400}
            height={1900}
            sizes={isTall ? "(max-width: 768px) 94vw, 860px" : "92vw"}
            className={imgClass}
          />
          <figcaption className="mt-3 text-center text-sm text-cream">
            {current.alt}
            {hasMany && (
              <span className="ml-2 text-cream/70">
                ({index + 1} / {images.length})
              </span>
            )}
          </figcaption>
        </figure>
      </div>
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
      className={`fixed top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-pill bg-cream/90 text-pine shadow-card transition-colors duration-200 hover:bg-cream hover:text-terracotta focus-visible:outline-2 focus-visible:outline-cream focus-visible:outline-offset-2 ${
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
