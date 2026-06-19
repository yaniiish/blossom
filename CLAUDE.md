# CLAUDE.md — BLOSSOM CAEN

## Contexte
Site vitrine **one-page** pour Blossom, lieu hybride resto / salon de thé / bar convivial à Caen (9 rue Gémare). Le site est une **démo de pré-vente** : il doit être beau et strictement fidèle à la charte « rétro-botanique 70s » du client, et afficher les infos pratiques (horaires, adresse, carte, avis, contact).

## Objectif
Convaincre le client par une première proposition aboutie, visuellement alignée sur sa DA, pour déclencher la vente du site définitif.

## Stack technique
- **Next.js** (App Router, TypeScript)
- **Tailwind CSS** (tokens de design dans `tailwind.config.ts` + variables CSS dans `globals.css`)
- Bibliothèque d'animation via le **taste-skill** : https://github.com/leonxlnx/taste-skill (référence pour le motion et le design — l'installer et le consulter avant d'implémenter les animations)
- **Playwright + Chromium** installés pour vérifier le rendu (screenshots responsive) avant chaque validation

## Arborescence attendue

blossom-caen/
├── public/
│   └── images/              # toutes les images du client (voir ASSETS.md)
├── src/
│   ├── app/
│   │   ├── layout.tsx       # fonts, metadata, <html lang="fr">
│   │   ├── page.tsx         # assemble les sections dans l'ordre
│   │   └── globals.css      # variables CSS + base Tailwind
│   ├── components/
│   │   ├── layout/          # Navbar, Footer
│   │   ├── sections/        # Hero, Reviews, About, Menu, Gallery, Contact
│   │   └── ui/              # Button, Card, Carousel, Lightbox, ReviewSlider…
│   └── data/                # reviews.ts, menu.ts, gallery.ts (sources de vérité)
├── CLAUDE.md  DESIGN.md  SECTION.md  SEO.md  ASSETS.md
└── tailwind.config.ts

## Conventions de code
- TypeScript partout, composants **fonctionnels + hooks**.
- 1 composant par fichier, nommage **PascalCase** (`ReviewSlider.tsx`).
- Classes **Tailwind** uniquement ; pas de styles inline sauf valeurs dynamiques.
- Couleurs/typos/espacements **toujours via les tokens** (config Tailwind / variables CSS), jamais de hex en dur dans le JSX.
- Contenus dynamiques (avis, cartes, galeries) **pilotés par les fichiers `src/data/`** : ajouter une image/avis = éditer un tableau, pas le composant.

## Design
Se référer à **DESIGN.md**, qui fait autorité sur la palette, la typo, les composants, le motion, le responsive et l'accessibilité.

## SEO
Se référer à **SEO.md**.

## Workflow Git (strict)
- Toujours travailler sur une **branche dédiée** (`feat/<section>`, ex. `feat/hero`), **jamais directement sur `main`**.
- Merge sur `main` **uniquement après ma validation explicite**.
- Commits au format **Conventional Commits** : `type(scope): description`
  - ex. `feat(reviews): carrousel d'avis auto-rotatif avec flèches`
  - types : `feat`, `fix`, `style`, `refactor`, `docs`, `chore`

## Règles de rédaction du contenu du site (impératives)
- **Ne jamais** utiliser le tiret cadratin (—) dans les phrases affichées sur le site.
- **Ne jamais** commencer une phrase en écriture classique pour la terminer en italique.

## Ordre de lecture au démarrage
1. CLAUDE.md → 2. DESIGN.md → 3. SECTION.md → 4. ASSETS.md → 5. SEO.md