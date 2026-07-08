"use client";

import { useEffect, useState } from "react";
import { Flower } from "@/components/ui/Flower";
import { INTRO_VISIBLE_MS } from "@/lib/intro";

const FADE_MS = 500;

/**
 * Ecran de chargement rétro-botanique : fond crème, fleur du logo qui tourne
 * doucement, wordmark "Blossom", puis fondu de sortie.
 * Se retire seul après INTRO_VISIBLE_MS. Fallback no-JS via <noscript> (layout).
 */
export function Loader() {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const visible = reduce ? 150 : INTRO_VISIBLE_MS;
    document.body.style.overflow = "hidden";
    const t1 = setTimeout(() => setLeaving(true), visible);
    const t2 = setTimeout(() => {
      setGone(true);
      document.body.style.overflow = "";
    }, visible + FADE_MS);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <div
      id="site-loader"
      aria-hidden="true"
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-cream transition-opacity duration-500 ease-smooth ${
        leaving ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex animate-logo-pop flex-col items-center gap-5">
        <Flower
          size={76}
          petalColor="var(--terracotta)"
          centerColor="var(--mustard)"
          className="animate-spin-slow"
        />
        <span className="font-display text-3xl font-semibold tracking-wide text-pine">
          Blossom
        </span>
      </div>
    </div>
  );
}
