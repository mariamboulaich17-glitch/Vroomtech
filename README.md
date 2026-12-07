# VroomTech — Prototype Web

**Slogan :** *Unleash the Horsepower*  
**Mention importante :** *Prototype : données et prix fictifs.* Aucun paiement réel, aucune clé d'API ni envoi serveur n'est intégré.

Plateforme web marocaine de pièces automobiles dédiée :
- aux véhicules rares ou difficiles à sourcer (ex. Dodge, Alfa Romeo) ;
- aux passionnés de préparation auto (performance et style) ;
- aux entreprises de préparation haut de gamme.

---

## Prérequis & Lancement du projet

1. Installer les dépendances :
   ```bash
   npm install
   ```
2. Lancer le serveur de développement :
   ```bash
   npm run dev
   ```
3. Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur.
4. Compiler pour la production :
   ```bash
   npm run build
   npm run start
   ```

---

## Architecture technique

- **Framework :** Next.js (App Router) + TypeScript + Tailwind CSS
- **Typographie :** `Montserrat` (normale et italique) via `next/font/google`
- **Données fictives :** `src/data/catalog.json` (7 catégories, 6 marques, 12 produits fictifs, 3 dossiers de suivi fictifs)
- **Panier global :** `src/context/CartContext.tsx` via React Context + persistance dans `localStorage`
- **Images :** optimisées avec `next/image` dans `public/images/` (logo fourni + visuels studio)
- **Accessibilité :** contraste sombre/clair élevé, `:focus-visible`, labels explicites, navigation clavier, cibles tactiles ≥ 44 px, respect de `prefers-reduced-motion`

## Pages disponibles

- `/` — Accueil (Hero, recherche rapide Marque/Modèle/Motorisation/Pièce, 5 services, aperçu catalogue, section « Pour qui ? »)
- `/catalogue` — Catalogue des 12 pièces fictives avec filtres, tri et recherche
- `/catalogue/[slug]` — Fiche produit (galerie, compatibilités, avertissement compatibilité, option reprise)
- `/panier` — Panier `localStorage`, mode d'installation et simulation de validation sans paiement
- `/demande` — Formulaire de demande de pièce rare (VIN 17 caractères facultatif, validation locale, aucun envoi réseau)
- `/suivi` — Suivi démonstratif sur 5 statuts fictifs (`Reçue`, `Recherche en cours`, `Proposition envoyée`, `Livraison`, `Installation`)
- `/preparation` — Page préparation auto avec encart « Bientôt : exploration 3D de la voiture »

## Préparation pour l'arabe (RTL)

Le code est actuellement en français uniquement, mais la structure est déjà préparée pour ajouter l'arabe (`ar`) ultérieurement :
- `src/i18n/config.ts` définit les locales (`'fr' | 'ar'`) et `getDirection(locale)` (`'ltr' | 'rtl'`).
- `src/i18n/fr.ts` centralise les libellés statiques afin de permettre l'ajout d'un fichier `src/i18n/ar.ts`.
- `src/app/layout.tsx` applique dynamiquement `lang` et `dir` sur `<html>`.
- Les styles Tailwind privilégient les propriétés logiques (`ps-`, `pe-`, `ms-`, `me-`, `start-`, `text-start`).
