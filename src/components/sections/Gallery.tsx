"use client";

import { useMemo, useState } from "react";
import { gallery, galleryCategories, type GalleryCategoryId } from "@/data/gallery";
import { Card } from "@/components/ui/Card";
import { Lightbox } from "@/components/ui/Lightbox";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { HoverTitle } from "@/components/ui/HoverTitle";

export function Gallery() {
  const [category, setCategory] = useState<GalleryCategoryId>("sale");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const images = useMemo(
    () => gallery.filter((image) => image.category === category),
    [category],
  );

  const selectCategory = (next: GalleryCategoryId) => {
    setCategory(next);
    setOpenIndex(null);
  };

  return (
    <section id="galerie" className="bg-cream py-16 sm:py-24">
      <div className="container-blossom">
        <Reveal>
          <div className="text-center">
            <HoverTitle as="h2">Galerie</HoverTitle>
            <p className="mx-auto mt-4 max-w-2xl font-body text-ink-soft">
              Un aperçu de nos assiettes salées, de nos douceurs maison et de nos boissons.
            </p>
          </div>
        </Reveal>

        {/* Onglets */}
        <div
          role="group"
          aria-label="Filtrer la galerie par catégorie"
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          {galleryCategories.map((cat) => {
            const isActive = cat.id === category;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => selectCategory(cat.id)}
                className={`rounded-pill px-6 py-2.5 font-body font-medium transition-all duration-200 ease-smooth focus-visible:outline-2 focus-visible:outline-pine focus-visible:outline-offset-2 ${
                  isActive
                    ? "bg-pine text-cream shadow-card"
                    : "bg-off-white text-ink-soft hover:bg-sand/40 hover:text-pine"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Grille (re-montee a chaque onglet pour rejouer l'animation) */}
        <RevealGroup
          key={category}
          stagger={0.06}
          className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
        >
          {images.map((image, index) => (
            <Card
              key={image.src}
              src={image.src}
              alt={image.alt}
              aspect="aspect-square"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="reveal"
              onClick={() => setOpenIndex(index)}
            />
          ))}
        </RevealGroup>
      </div>

      <Lightbox
        images={images}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
      />
    </section>
  );
}
