/**
 * Informations pratiques Blossom Caen (source de verite unique).
 * Reprises de SECTION.md. Textes affiches sans tiret cadratin.
 */
export const site = {
  name: "Blossom",
  tagline: "Resto • Salon de thé • Bar convivial",
  address: "9 rue Gémare, 14000 Caen",
  addressShort: "9 rue Gémare, Caen",

  phoneDisplay: "02 31 85 30 30",
  phoneHref: "tel:+33231853030",

  instagramHandle: "@blossom_caen",
  instagramUrl: "https://www.instagram.com/blossom_caen",

  hours: [
    { days: "Mardi au Jeudi", time: "10h – 18h" },
    { days: "Vendredi et Samedi", time: "10h – 23h" },
  ] as const,

  google: {
    rating: "4,8",
    reviewsCount: 39,
    url: "https://www.google.com/maps/search/?api=1&query=Blossom%20Caen%209%20rue%20G%C3%A9mare",
    embedUrl:
      "https://www.google.com/maps?q=9%20rue%20G%C3%A9mare%2014000%20Caen&output=embed",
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
