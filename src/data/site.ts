/**
 * Informations pratiques Fougère Caen (source de verite unique).
 * Etablissement fictif (demo portfolio). Textes affiches sans tiret cadratin.
 */
export const site = {
  name: "Fougère",
  tagline: "Resto • Salon de thé • Bar convivial",
  address: "24 rue Écuyère, 14000 Caen",
  addressShort: "24 rue Écuyère, Caen",

  phoneDisplay: "02 31 84 90 12",
  phoneHref: "tel:+33231849012",

  instagramHandle: "@fougere.caen",
  instagramUrl: "https://www.instagram.com",

  hours: [
    { days: "Mardi au Jeudi", time: "10h – 18h" },
    { days: "Vendredi et Samedi", time: "10h – 23h" },
  ] as const,

  google: {
    rating: "4,9",
    reviewsCount: 47,
    url: "https://www.google.com/maps/search/?api=1&query=Rue%20%C3%89cuy%C3%A8re%20Caen",
    embedUrl:
      "https://www.google.com/maps?q=24%20rue%20%C3%89cuy%C3%A8re%2014000%20Caen&output=embed",
  },

  author: {
    label: "yan-dev",
    url: "https://yan-dev.fr",
  },
} as const;

/** Liens de navigation (ancres) partages par la navbar et le footer. */
export const navLinks = [
  { href: "#accueil", label: "Accueil" },
  { href: "#qui-sommes-nous", label: "Qui sommes-nous" },
  { href: "#la-carte", label: "La carte" },
  { href: "#galerie", label: "Galerie" },
  { href: "#contact", label: "Contact" },
] as const;
