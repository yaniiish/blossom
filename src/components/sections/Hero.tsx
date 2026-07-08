import Image from "next/image";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { HoverTitle } from "@/components/ui/HoverTitle";
import { ReviewSlider } from "@/components/ui/ReviewSlider";
import { HeroEntrance } from "@/components/ui/HeroEntrance";

function InfoRow({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span aria-hidden="true" className="text-lg leading-6">
        {icon}
      </span>
      <span className="font-body text-ink">{children}</span>
    </li>
  );
}

export function Hero() {
  return (
    <section
      id="accueil"
      className="relative isolate overflow-hidden pb-12 pt-12 sm:pb-16 sm:pt-16"
    >
      {/* Fond floral du header : version mobile (portrait) et desktop (paysage) */}
      <Image
        src="/images/hero-bg-mobile.png"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-90 md:hidden"
      />
      <Image
        src="/images/hero-bg.png"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="-z-10 hidden object-cover opacity-90 md:block"
      />
      <div className="absolute inset-0 -z-10 bg-cream/30" />
      {/* Fondu vers le crème pour une transition douce avec la section suivante */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-b from-transparent to-cream sm:h-56"
      />

      <HeroEntrance className="container-page">
        <div className="hero-anim mx-auto max-w-3xl text-center">
          <HoverTitle as="h1" className="tracking-tight text-pine">
            FOUGÈRE
          </HoverTitle>
          <p className="mt-3 font-body text-lg font-medium text-ink-soft sm:text-xl">
            <span aria-hidden="true">🍴 </span>
            {site.tagline}
          </p>
        </div>

        <div className="mt-10 grid items-center gap-8 md:mt-12 md:grid-cols-2 md:gap-12">
          {/* Infos pratiques */}
          <div className="hero-anim order-2 md:order-1">
            <div className="rounded-card bg-off-white/80 p-6 shadow-card backdrop-blur-sm sm:p-8">
              <ul className="space-y-4">
                <InfoRow icon="🕒">
                  {site.hours.map((h) => (
                    <span key={h.days} className="block">
                      {h.days} : {h.time}
                    </span>
                  ))}
                </InfoRow>
                <InfoRow icon="📍">{site.address}</InfoRow>
                <InfoRow icon="☎">
                  <a
                    href={site.phoneHref}
                    className="transition-colors duration-200 hover:text-terracotta"
                  >
                    {site.phoneDisplay}
                  </a>
                </InfoRow>
                <InfoRow icon="📷">
                  <a
                    href={site.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-200 hover:text-terracotta"
                  >
                    {site.instagramHandle}
                  </a>
                </InfoRow>
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Button href="#contact" variant="primary">
                  Réserver / Nous trouver
                </Button>
                <a
                  href={site.google.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-body text-sm text-ink-soft transition-colors duration-200 hover:text-terracotta"
                >
                  <strong className="font-bold text-ink">{site.google.rating}</strong>
                  <span aria-hidden="true" className="text-mustard">
                    ★
                  </span>
                  <span>({site.google.reviewsCount} avis Google)</span>
                </a>
              </div>

              {/* Avis Google compacts, sous le CTA */}
              <div className="mt-6 border-t border-sand pt-5">
                <ReviewSlider compact />
              </div>
            </div>
          </div>

          {/* Photo d'ambiance (image entiere, contour DA + hover) */}
          <div className="hero-anim order-1 md:order-2">
            <div className="group mx-auto w-full max-w-sm rounded-card border-4 border-teal bg-off-white p-2 shadow-card-hover transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-terracotta hover:shadow-cta-hover sm:p-2.5">
              <div className="overflow-hidden rounded-[8px]">
                <Image
                  src="/images/hero-vitrine.jpg"
                  alt="Salle chaleureuse et végétale du restaurant Fougère à Caen"
                  width={1080}
                  height={1350}
                  priority
                  sizes="(max-width: 768px) 90vw, 380px"
                  className="h-auto w-full transition-transform duration-500 ease-smooth group-hover:scale-[1.04]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Fleche douce vers la suite */}
        <div className="hero-anim mt-12 flex justify-center">
          <a
            href="#qui-sommes-nous"
            aria-label="Découvrir la suite"
            className="flex h-12 w-12 items-center justify-center rounded-pill text-pine transition-colors duration-200 hover:text-terracotta focus-visible:outline-2 focus-visible:outline-pine focus-visible:outline-offset-2"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="animate-bounce-soft"
            >
              <path
                d="M12 5v14M6 13l6 6 6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </HeroEntrance>
    </section>
  );
}
