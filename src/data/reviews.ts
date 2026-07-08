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
    text: "Très belle découverte au cœur de Caen. Ambiance chaleureuse et végétale, personnel adorable. Parfait pour un goûter entre amies ou un déjeuner au calme. La carte est gourmande et faite maison.",
    author: "Élodie Renard",
  },
  {
    rating: 5,
    text: "Cuisine faite maison, excellente et à prix raisonnable. Un cadre cosy et lumineux, idéal pour souffler en journée comme en soirée. On y revient sans hésiter.",
    author: "Julien Mercier",
  },
  {
    rating: 5,
    text: "Une adresse au top pour une pause déjeuner ou un goûter. Desserts délicieux, service attentionné, on se sent tout de suite bien. L'un des meilleurs salons de thé du centre-ville.",
    author: "Sophie L.",
  },
];
