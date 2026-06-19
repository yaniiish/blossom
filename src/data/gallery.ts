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
  { src: "/images/gallery/sale/sale-1.png", alt: "Assiette salée gourmande servie chez Blossom", category: "sale" },
  { src: "/images/gallery/sale/sale-2.png", alt: "Planche de charcuterie et fromages faite maison chez Blossom", category: "sale" },
  { src: "/images/gallery/sale/sale-3.png", alt: "Plat salé fait maison de Blossom", category: "sale" },
  { src: "/images/gallery/sale/sale-4.png", alt: "Entrée salée à partager chez Blossom", category: "sale" },
  { src: "/images/gallery/sale/sale-5.png", alt: "Plat du midi fait maison de Blossom", category: "sale" },
  { src: "/images/gallery/sale/sale-6.png", alt: "Assiette salée généreuse de Blossom", category: "sale" },
  { src: "/images/gallery/sale/sale-7.png", alt: "Spécialité salée maison servie chez Blossom", category: "sale" },
  { src: "/images/gallery/sale/sale-8.png", alt: "Plat salé soigné de Blossom", category: "sale" },

  // Sucre
  { src: "/images/gallery/sucre/sucre-1.png", alt: "Dessert maison de Blossom", category: "sucre" },
  { src: "/images/gallery/sucre/sucre-2.png", alt: "Pâtisserie maison servie chez Blossom", category: "sucre" },
  { src: "/images/gallery/sucre/sucre-3.webp", alt: "Gourmandise sucrée du salon de thé Blossom", category: "sucre" },
  { src: "/images/gallery/sucre/sucre-4.webp", alt: "Part de cake citron accompagnée d'un café chez Blossom", category: "sucre" },
  { src: "/images/gallery/sucre/sucre-5.webp", alt: "Dessert maison gourmand de Blossom", category: "sucre" },
  { src: "/images/gallery/sucre/sucre-6.webp", alt: "Pâtisserie du jour de Blossom", category: "sucre" },

  // Boissons
  { src: "/images/gallery/boissons/boissons-1.webp", alt: "Boisson servie chez Blossom", category: "boissons" },
];
