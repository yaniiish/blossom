"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { INTRO_VISIBLE_MS } from "@/lib/intro";

gsap.registerPlugin(useGSAP);

/**
 * Entree animee du header : les elements marques `.hero-anim` apparaissent en
 * cascade (fade + translateY) une fois le loader retire.
 * L'etat initial est pose en JS (gsap.set) pour ne jamais rester cache si le
 * script echoue. Respecte prefers-reduced-motion.
 */
export function HeroEntrance({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".hero-anim", ref.current);
      if (items.length === 0) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        gsap.set(items, { opacity: 1, y: 0 });
        return;
      }

      gsap.set(items, { opacity: 0, y: 32 });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power2.out",
        stagger: 0.12,
        delay: INTRO_VISIBLE_MS / 1000,
        clearProps: "transform",
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
