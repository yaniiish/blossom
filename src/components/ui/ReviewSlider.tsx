"use client";

import { useEffect, useRef, useState } from "react";
import { reviews } from "@/data/reviews";

const AUTOPLAY_MS = 6000;

function reducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function Stars({ count, size }: { count: number; size: number }) {
  return (
    <div className="flex justify-center gap-1" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" className="text-mustard">
          <path
            fill="currentColor"
            d="M12 2l2.9 6.26L21.8 9l-5.2 4.78L18 21l-6-3.6L6 21l1.4-7.22L2.2 9l6.9-.74L12 2z"
          />
        </svg>
      ))}
    </div>
  );
}

/**
 * Carrousel d'avis : auto-rotation 6s avec crossfade 500ms, pause au hover et
 * au focus, fleches precedent/suivant (DESIGN.md §5 et §7).
 * Variante `compact` pour une integration discrete (ex. dans le hero).
 */
export function ReviewSlider({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = reviews.length;

  const go = (next: number) => setActive((next + count) % count);

  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    if (paused || reducedMotion() || count <= 1) return;
    timer.current = setInterval(() => {
      setActive((a) => (a + 1) % count);
    }, AUTOPLAY_MS);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, count]);

  return (
    <div
      role="region"
      aria-roledescription="carrousel"
      aria-label="Avis clients Google"
      className={`relative mx-auto ${compact ? "w-full" : "max-w-2xl"}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="grid">
        {reviews.map((review, i) => {
          const isActive = i === active;
          return (
            <blockquote
              key={review.author}
              aria-hidden={!isActive}
              className={`col-start-1 row-start-1 text-center transition-opacity duration-500 ease-smooth ${
                compact ? "px-2" : "px-10 sm:px-14"
              } ${isActive ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                <Stars count={review.rating} size={compact ? 14 : 18} />
                <cite
                  className={`font-display font-medium not-italic text-pine ${
                    compact ? "text-sm" : "text-base"
                  }`}
                >
                  {review.author}
                </cite>
              </div>
              <p
                className={`font-body text-ink ${
                  compact
                    ? "mt-2 line-clamp-4 text-sm leading-relaxed"
                    : "mt-3 text-base leading-relaxed sm:text-lg"
                }`}
              >
                « {review.text} »
              </p>
            </blockquote>
          );
        })}
      </div>

      {!compact && (
        <>
          <SliderArrow direction="prev" compact={compact} onClick={() => go(active - 1)} />
          <SliderArrow direction="next" compact={compact} onClick={() => go(active + 1)} />
        </>
      )}

      <div className={`flex justify-center gap-2 ${compact ? "mt-3" : "mt-6"}`}>
        {reviews.map((review, i) => (
          <button
            key={review.author}
            type="button"
            onClick={() => go(i)}
            aria-label={`Voir l'avis ${i + 1} sur ${count}`}
            aria-current={i === active}
            className={`h-2.5 rounded-pill transition-all duration-200 focus-visible:outline-2 focus-visible:outline-pine focus-visible:outline-offset-2 ${
              i === active ? "w-6 bg-terracotta" : "w-2.5 bg-sand hover:bg-salmon"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function SliderArrow({
  direction,
  onClick,
  compact,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  compact: boolean;
}) {
  const isPrev = direction === "prev";
  const dim = compact ? "h-8 w-8" : "h-10 w-10";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isPrev ? "Avis précédent" : "Avis suivant"}
      className={`absolute top-1/2 flex ${dim} -translate-y-1/2 items-center justify-center rounded-pill text-pine transition-colors duration-200 hover:text-terracotta focus-visible:outline-2 focus-visible:outline-pine focus-visible:outline-offset-2 ${
        isPrev ? "left-0" : "right-0"
      }`}
    >
      <svg width={compact ? 18 : 22} height={compact ? 18 : 22} viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
