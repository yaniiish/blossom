"use client";

import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";
import { Flower } from "@/components/ui/Flower";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Verrouille le scroll quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 h-[72px] w-full transition-all duration-300 ease-smooth ${
          scrolled || open
            ? "bg-cream/85 shadow-nav backdrop-blur-md"
            : "bg-cream/0"
        }`}
      >
      <nav
        aria-label="Navigation principale"
        className="container-blossom flex h-full items-center justify-between"
      >
        <a
          href="#accueil"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-pine focus-visible:outline-offset-2"
        >
          <Flower size={30} petalColor="var(--terracotta)" centerColor="var(--mustard)" />
          <span className="font-display text-2xl font-semibold text-pine">
            Blossom
          </span>
        </a>

        {/* Liens desktop */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={
                  link.label === "Contact"
                    ? "rounded-pill border-[1.5px] border-pine px-5 py-2 font-body font-medium text-pine transition-colors duration-200 hover:bg-pine/10"
                    : "nav-underline font-body font-medium text-pine transition-colors duration-200 hover:text-terracotta"
                }
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Burger mobile */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="flex h-11 w-11 items-center justify-center text-pine focus-visible:outline-2 focus-visible:outline-pine focus-visible:outline-offset-2 md:hidden"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>
      </header>

      {/* Panneau mobile plein ecran (hors du header pour que `fixed` se
          reference au viewport et non au backdrop-filter du header) */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 top-[72px] z-40 bg-cream md:hidden"
      >
        <ul className="container-blossom flex flex-col items-center gap-8 pt-16">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-3xl font-semibold text-pine transition-colors duration-200 hover:text-terracotta"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="mt-4 text-center font-body text-sm text-ink-soft">
            {site.addressShort}
          </li>
        </ul>
      </div>
    </>
  );
}
