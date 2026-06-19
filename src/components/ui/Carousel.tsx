"use client";

import { Children, useCallback, useRef, type ReactNode } from "react";

function reducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

const GAP = 24; // gap-6

/**
 * Carrousel responsive : 1 carte (mobile), 2 (tablette), 3 (desktop).
 * Defilement par scroll-snap natif (swipe tactile) + fleches focusables.
 * Accessibilite : role region + aria-roledescription carrousel (DESIGN.md §7).
 */
export function Carousel({
  children,
  ariaLabel,
}: {
  children: ReactNode;
  ariaLabel: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = useCallback((direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-card]");
    const amount = card ? card.offsetWidth + GAP : track.clientWidth;
    track.scrollBy({
      left: direction * amount,
      behavior: reducedMotion() ? "auto" : "smooth",
    });
  }, []);

  const items = Children.toArray(children);

  return (
    <div
      role="region"
      aria-roledescription="carrousel"
      aria-label={ariaLabel}
      className="relative"
    >
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((child, i) => (
          <div
            key={i}
            data-card
            className="shrink-0 snap-start basis-[86%] sm:basis-[calc(50%-12px)] lg:basis-[calc((100%-48px)/3)]"
          >
            {child}
          </div>
        ))}
      </div>

      <CarouselButton direction="prev" onClick={() => scrollByCard(-1)} />
      <CarouselButton direction="next" onClick={() => scrollByCard(1)} />
    </div>
  );
}

function CarouselButton({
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
      onClick={onClick}
      aria-label={isPrev ? "Carte précédente" : "Carte suivante"}
      className={`absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-pill bg-cream/90 text-pine shadow-card backdrop-blur transition-all duration-200 ease-smooth hover:bg-cream hover:text-terracotta focus-visible:outline-2 focus-visible:outline-pine focus-visible:outline-offset-2 sm:flex ${
        isPrev ? "-left-3 lg:-left-5" : "-right-3 lg:-right-5"
      }`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
