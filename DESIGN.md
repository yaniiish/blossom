# DESIGN.md — BLOSSOM CAEN

## 1. Vue d'ensemble
One-page vitrine pour un lieu resto / salon de thé / bar. La page doit respirer la convivialité et le fait-maison, dans un registre **rétro-botanique vintage années 70** : doux, organique, chaleureux. Référence directe : le logo (fleurs stylisées sur fond crème, wordmark serif vert) et la devanture (sarcelle profond + lettrage doré).

## 2. Direction créative
- **Parti pris** : florale vintage 70s, formes organiques, beaucoup d'air, aucune froideur « corporate ».
- **Ambiance** : feutrée, cosy, gourmande. Le crème domine, les couleurs vives ponctuent.
- **Motifs** : fleurs stylisées du logo réutilisées en éléments décoratifs (séparateurs de sections, coins, fond du hero) à très faible densité, jamais agressives.
- **Références** : logo Blossom (fleurs terracotta/vert/saumon, cœurs moutarde), devanture sarcelle + doré.

## 3. Système visuel

### Palette (codes hex relevés sur le logo + la devanture) (background du header fourni dans "img")
| Rôle | Nom | Hex |
|---|---|---|
| Fond principal | Crème / écru | `#F5EFE0` |
| Fond alternatif (cards, formulaire) | Blanc cassé | `#FBF7EE` |
| Brand primaire / titres | Vert sapin | `#1E5631` |
| Accent / CTA | Terracotta | `#D94E1F` |
| Accent CTA (hover, contraste AA) | Terracotta profond | `#B83E16` |
| Accent doux | Rose saumon | `#D38A6E` |
| Highlight / cœurs de fleurs | Jaune moutarde | `#E3A92A` |
| Sarcelle (contact, footer, devanture) | Bleu canard | `#0F7A7A` |
| Détails / lettrage | Doré | `#C2A14E` |
| Texte principal | Brun chaud foncé | `#2B2118` |
| Texte secondaire | Brun moyen | `#5E5446` |
| Bordures / séparateurs | Beige sable | `#D6CBB3` |

**Contrastes vérifiés :** texte `#2B2118` sur crème ≈ 12:1 (AAA) ; vert sapin sur crème ≈ 6.5:1 (AA) ; texte blanc/crème sur terracotta `#D94E1F` ≈ 3.6:1 → **réservé au texte ≥16px bold** (boutons) ; au repos préférer le hover `#B83E16` (≈ 4.6:1) si besoin AA strict sur petit texte.

### Typographie *(suggestions à valider)*
- **Titres / display** : **Fraunces** (serif vintage à fort contraste, axes optiques — colle au wordmark du logo). Poids 500–600.
- **Corps** : **Mulish** (sans chaleureux et lisible). Poids 400 / 500 / 700.
- Chargées via `next/font/google`.

| Élément | Police | Taille | Poids | Interlignage |
|---|---|---|---|---|
| Hero « BLOSSOM » (H1) | Fraunces | `clamp(3.5rem, 10vw, 7rem)` | 600 | 0.95 |
| H2 titres de section | Fraunces | `clamp(2rem, 5vw, 3rem)` | 600 | 1.1 |
| H3 sous-titres | Fraunces | `1.5rem` | 500 | 1.2 |
| Sous-titre hero | Mulish | `clamp(1.05rem, 2vw, 1.25rem)` | 500 | 1.4 |
| Corps | Mulish | `1rem` | 400 | 1.6 |
| Petit / meta (note Google, légendes) | Mulish | `0.875rem` | 400 | 1.5 |

### Espacements
Échelle 4px : `4, 8, 12, 16, 24, 32, 48, 64, 96, 128`.
Padding vertical des sections : **96px desktop / 64px tablette / 48px mobile**.

### Grille
Conteneur `max-width: 1200px`, gutters `24px`, centré. 12 colonnes desktop, 1 colonne mobile. Approche **mobile-first**.

## 4. Composants UI

### Boutons
- **Primaire (CTA)** : fond `#D94E1F`, texte `#FFF8EF` 16px/700, radius `9999px` (pill), padding `14px 28px`.
  - *hover* : fond `#B83E16`, `translateY(-2px)`, ombre `0 6px 16px rgba(43,33,24,.18)`.
  - *focus-visible* : outline 2px `#1E5631`, offset 2px. *active* : `translateY(0)`.
- **Secondaire** : fond transparent, bordure 1.5px `#1E5631`, texte `#1E5631`. *hover* : fond `#1E5631`/8%.
- **Lien nav** : texte `#1E5631`. *hover* : couleur `#D94E1F` + soulignement animé (largeur 0→100%).

### Cartes (menus, galerie)
- Radius `16px`, fond `#FBF7EE`, ombre `0 2px 10px rgba(43,33,24,.08)`, `overflow:hidden`.
- *hover* : `scale(1.02)`, ombre renforcée. Clic → ouverture en **lightbox** plein écran.

### Formulaire (contact)
- Champs : fond `#FBF7EE`, bordure 1px `#D6CBB3`, radius `10px`, padding `12px 14px`.
- *focus* : bordure `#1E5631` + ring `0 0 0 3px rgba(30,86,49,.15)`.
- Labels `0.875rem` `#5E5446`. Messages d'erreur en terracotta `#B83E16`.

### Navigation (navbar sticky)
- `position: sticky; top:0`, hauteur `72px`, fond crème avec léger flou/transparence au scroll (`backdrop-blur`, fond `#F5EFE0`/85%), ombre douce après scroll.
- Logo à gauche, liens à droite (Accueil, Qui sommes-nous, La carte, Galerie, Contact).
- Mobile : menu burger → panneau plein écran crème, liens centrés Fraunces.

## 5. Motion et interactions
*(implémentation : suivre le taste-skill ; valeurs ci-dessous = repères)*
- **Easing** standard : `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Micro-interactions** (hover boutons/cards) : `200ms`.
- **Entrées au scroll** : fade + `translateY(24px→0)`, `500ms`, stagger `80ms` entre éléments d'une même grille.
- **Carrousels** (cartes, galerie) : slide `500ms` ; flèches + swipe tactile.
- **Avis** : auto-rotation `6s`, **pause au hover/focus**, flèches précédent/suivant, transition crossfade `500ms`.
- **CTA « Voir la carte »** : flèche vers le bas avec léger rebond `1.5s` en boucle douce, scroll smooth vers la section Carte.
- **`prefers-reduced-motion`** : désactiver auto-rotation et transforms, ne garder que des fondus instantanés ou nuls.

## 6. Responsive
Breakpoints Tailwind : `sm 640` · `md 768` · `lg 1024` · `xl 1280`.
- **Mobile (<768)** : 1 colonne, navbar burger, hero info en pile, carrousels 1 carte visible, galerie 1–2 colonnes.
- **Tablette (768–1024)** : 2 colonnes, carrousels 2 cartes.
- **Desktop (≥1024)** : grille complète, carrousels 3 cartes, hero sur 2 zones (infos / devanture).

## 7. Accessibilité
- Contrastes : voir tableau §3 (respecter AA min sur le texte courant).
- **Navigation clavier** complète : nav, carrousels (flèches focusables), lightbox (Tab piégé, `Esc` ferme), formulaire.
- **ARIA** : carrousels `role="region"` + `aria-roledescription="carrousel"`, boutons fléchés `aria-label` explicites, slides `aria-hidden` hors écran. Lightbox `role="dialog"` `aria-modal="true"`.
- **Focus** visible partout (`:focus-visible`, jamais supprimé).
- **Alt** descriptifs sur toutes les images (voir ASSETS.md).
- `<html lang="fr">`, hiérarchie de titres correcte (un seul H1).