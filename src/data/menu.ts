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
      { src: "/images/menu/carte-plats.png", alt: "Carte des plats de Fougère, bientôt disponible" },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    images: [
      { src: "/images/menu/carte-boissons.png", alt: "Carte des boissons de Fougère, bientôt disponible" },
    ],
  },
];
