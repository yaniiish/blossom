/**
 * Avis Google affiches dans le carrousel (SECTION.md).
 * Ajouter un avis = ajouter une entree ici, ne pas toucher au composant.
 */
export interface Review {
  rating: number;
  text: string;
  author: string;
}

export const reviews: Review[] = [
  {
    rating: 5,
    text: "Découverte, très belle surprise ! Ambiance chaleureuse, personnel très agréable. Parfait pour le goûter entre copines, ou solo avec un bouquin ! La carte est gourmande.",
    author: "Megane Saint Martin",
  },
  {
    rating: 5,
    text: "Une belle découverte. Cuisine faite maison, excellente et à un prix raisonnable. Une terrasse au calme et au soleil.",
    author: "Anne-Laure Marie",
  },
  {
    rating: 5,
    text: "Pour une pause goûter ou un déjeuner, une adresse au top, au calme dans le centre-ville. Plats et desserts délicieux, très bien cuisinés, prix raisonnables. L'un des meilleurs salons de thé en rapport qualité/prix.",
    author: "Sophie Bl.",
  },
];
