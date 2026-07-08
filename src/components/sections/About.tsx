import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { HoverTitle } from "@/components/ui/HoverTitle";

export function About() {
  return (
    <section id="qui-sommes-nous" className="bg-cream py-16 sm:py-24">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div className="group relative aspect-[5/4] w-full overflow-hidden rounded-card shadow-card transition-shadow duration-300 ease-smooth hover:shadow-card-hover">
              <Image
                src="/images/about-bar.jpg"
                alt="Camille et Théo dans la salle conviviale de Fougère à Caen"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 ease-smooth group-hover:scale-105"
              />
            </div>
          </Reveal>

          <Reveal className="order-1 lg:order-2">
            <HoverTitle as="h2">Le lieu de vie de Camille et Théo</HoverTitle>
            <div className="mt-6 space-y-4 font-body text-ink-soft">
              <p>
                Une page se tourne, une nouvelle aventure commence. Après plusieurs années
                passées derrière les fourneaux de belles maisons,{" "}
                <strong className="text-ink">Camille et Théo</strong> donnent naissance à{" "}
                <strong className="text-ink">Fougère</strong>, un nouveau lieu de vie pensé
                pour se sentir bien à toute heure de la journée.
              </p>
              <p>
                Dans un espace baigné de lumière et de verdure (parquet chaleureux, mobilier
                chiné, fougères suspendues et un grand comptoir convivial),{" "}
                <strong className="text-ink">Fougère</strong> cultive une ambiance{" "}
                <strong className="text-ink">feutrée, cosy et végétale</strong>.
              </p>
              <p>
                Ici, l&apos;exigence du fait-maison reste la signature.{" "}
                <strong className="text-ink">Le midi</strong>, une formule généreuse et
                accessible mêle entrées à partager, plats qui invitent au voyage et classiques
                revisités. <strong className="text-ink">Le salon de thé</strong> fonctionne en
                continu, avec des desserts maison qui changent au fil des envies. Et{" "}
                <strong className="text-ink">le soir</strong>, le lieu se transforme autour du
                bar.
              </p>
              <p>
                Une carte courte, claire et soignée, un service qui s&apos;adapte du déjeuner à
                la soirée :{" "}
                <strong className="text-pine">
                  Fougère, c&apos;est l&apos;art de vivre ensemble, simplement.
                </strong>
              </p>
            </div>

            <div className="mt-8">
              <Button href="#la-carte" variant="secondary">
                Voir la carte
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 5v14M6 13l6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
