/**
 * Galerie filtrable par onglets (SECTION.md §5), clic = lightbox.
 * Ajouter une photo = ajouter une entree dans le tableau de sa categorie.
 */
export type GalleryCategoryId = "sale" | "sucre" | "boissons";

export interface GalleryImage {
  src: string;
  alt: string;
  category: GalleryCategoryId;
}

export const galleryCategories: { id: GalleryCategoryId; label: string }[] = [
  { id: "sale", label: "Salé" },
  { id: "sucre", label: "Sucré" },
  { id: "boissons", label: "Boissons" },
];

export const gallery: GalleryImage[] = [
  // Sale
  { src: "/images/gallery/sale/sale-1.jpg", alt: "Bol gourmand et coloré servi chez Fougère", category: "sale" },
  { src: "/images/gallery/sale/sale-2.jpg", alt: "Assiette salée dressée avec soin chez Fougère", category: "sale" },
  { src: "/images/gallery/sale/sale-3.jpg", alt: "Plat généreux fait maison de Fougère", category: "sale" },
  { src: "/images/gallery/sale/sale-4.jpg", alt: "Brunch salé à partager chez Fougère", category: "sale" },

  // Sucre
  { src: "/images/gallery/sucre/sucre-1.jpg", alt: "Verrines et douceurs maison de Fougère", category: "sucre" },
  { src: "/images/gallery/sucre/sucre-2.jpg", alt: "Dessert gourmand du salon de thé Fougère", category: "sucre" },
  { src: "/images/gallery/sucre/sucre-3.jpg", alt: "Gâteau maison servi chez Fougère", category: "sucre" },

  // Boissons
  { src: "/images/gallery/boissons/boissons-1.jpg", alt: "Cafés et boissons chaudes servis chez Fougère", category: "boissons" },
  { src: "/images/gallery/boissons/boissons-2.jpg", alt: "Cocktails colorés du bar de Fougère", category: "boissons" },
];
