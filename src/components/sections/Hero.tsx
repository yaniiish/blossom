import Image from "next/image";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";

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
      {/* Fond floral du header */}
      <Image
        src="/images/hero-bg.png"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover opacity-90"
      />
      <div className="absolute inset-0 -z-10 bg-cream/30" />

      <div className="container-blossom animate-fade-in">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="tracking-tight text-pine">BLOSSOM</h1>
          <p className="mt-3 font-body text-lg font-medium text-ink-soft sm:text-xl">
            <span aria-hidden="true">🍴 </span>
            {site.tagline}
          </p>
        </div>

        <div className="mt-10 grid items-center gap-8 md:mt-12 md:grid-cols-2 md:gap-12">
          {/* Infos pratiques */}
          <div className="order-2 md:order-1">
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
            </div>
          </div>

          {/* Devanture */}
          <div className="order-1 md:order-2">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-lg overflow-hidden rounded-card shadow-card-hover">
              <Image
                src="/images/devanture.png"
                alt="Devanture du restaurant Blossom au 9 rue Gémare à Caen"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Fleche douce vers la suite */}
        <div className="mt-12 flex justify-center">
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
      </div>
    </section>
  );
}
