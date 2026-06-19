/**
 * Cartes (menus) presentees en carrousels, clic = lightbox (SECTION.md §4).
 * Ajouter une carte = ajouter une entree, ne pas toucher au composant.
 */
export interface MenuImage {
  src: string;
  alt: string;
}

export interface MenuFamily {
  id: "food" | "drinks";
  label: string;
  images: MenuImage[];
}

export const menu: MenuFamily[] = [
  {
    id: "food",
    label: "Food",
    images: [
      { src: "/images/menu/food-1.webp", alt: "Carte des plats faits maison de Blossom, page 1" },
      { src: "/images/menu/food-2.webp", alt: "Carte des plats faits maison de Blossom, page 2" },
      { src: "/images/menu/food-3.webp", alt: "Carte des plats faits maison de Blossom, page 3" },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    images: [
      { src: "/images/menu/drinks-1.png", alt: "Carte des boissons de Blossom, page 1" },
      { src: "/images/menu/drinks-2.png", alt: "Carte des boissons de Blossom, page 2" },
      { src: "/images/menu/drinks-3.png", alt: "Carte des boissons de Blossom, page 3" },
      { src: "/images/menu/drinks-4.png", alt: "Carte des boissons de Blossom, page 4" },
      { src: "/images/menu/drinks-5.png", alt: "Carte des boissons de Blossom, page 5" },
    ],
  },
];
