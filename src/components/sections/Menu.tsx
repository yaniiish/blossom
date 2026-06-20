"use client";

import { useState } from "react";
import { menu } from "@/data/menu";
import { Card } from "@/components/ui/Card";
import { Carousel } from "@/components/ui/Carousel";
import { Lightbox } from "@/components/ui/Lightbox";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { HoverTitle } from "@/components/ui/HoverTitle";

export function Menu() {
  const [openFamily, setOpenFamily] = useState<string | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const activeImages =
    menu.find((family) => family.id === openFamily)?.images ?? [];

  return (
    <section id="la-carte" className="bg-off-white py-16 sm:py-24">
      <div className="container-blossom">
        <Reveal>
          <div className="text-center">
            <HoverTitle as="h2">La carte</HoverTitle>
            <p className="mx-auto mt-4 max-w-2xl font-body text-ink-soft">
              Une carte courte et soignée, midi et soir, accompagnée d&apos;une sélection de
              boissons. Cliquez sur une carte pour l&apos;ouvrir en grand.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 space-y-14">
          {menu.map((family) => (
            <div key={family.id}>
              <Reveal>
                <HoverTitle as="h3" className="mb-6 text-pine">
                  {family.label}
                </HoverTitle>
              </Reveal>
              <RevealGroup>
                <Carousel ariaLabel={`Cartes ${family.label} de Blossom`}>
                  {family.images.map((image, index) => (
                    <Card
                      key={image.src}
                      src={image.src}
                      alt={image.alt}
                      aspect="aspect-[3/4]"
                      sizes="(max-width: 768px) 86vw, (max-width: 1024px) 50vw, 33vw"
                      className="reveal"
                      onClick={() => {
                        setOpenFamily(family.id);
                        setOpenIndex(index);
                      }}
                    />
                  ))}
                </Carousel>
              </RevealGroup>
            </div>
          ))}
        </div>
      </div>

      <Lightbox
        images={activeImages}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
        variant="tall"
      />
    </section>
  );
}
