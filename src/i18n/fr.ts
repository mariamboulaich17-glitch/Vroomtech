/**
 * Dictionnaire de textes en français pour VroomTech.
 * Centraliser les libellés ici facilite l'ajout ultérieur d'un fichier ar.ts.
 */
export const frDictionary = {
  brand: {
    name: 'VroomTech',
    slogan: 'Unleash the Horsepower',
    prototypeNotice: 'Prototype : données et prix fictifs',
    instagramHandle: '@vroom__tech',
    hashtag: '#VROOMTech',
  },
  nav: {
    home: 'Accueil',
    catalog: 'Catalogue',
    request: 'Demander une pièce',
    tracking: 'Suivi',
    tuning: 'Préparation auto',
    cart: 'Panier',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
  },
  hero: {
    eyebrow: 'Plateforme marocaine · Pièces rares, compatibilité & installation',
    title: 'Pièces auto & services',
    subtitle:
      'Commandez dans notre catalogue ou confiez-nous la recherche d’une pièce introuvable. Vérification de compatibilité (VIN), livraison au Maroc, installation et reprise de votre ancienne pièce.',
    ctaCatalog: 'Voir le catalogue',
    ctaRequest: 'Demander une pièce',
  },
  search: {
    title: 'Recherche rapide par véhicule',
    brandLabel: 'Marque',
    brandPlaceholder: 'Toutes les marques',
    modelLabel: 'Modèle',
    modelPlaceholder: 'Tous les modèles',
    engineLabel: 'Motorisation',
    enginePlaceholder: 'Toutes les motorisations',
    queryLabel: 'Nom de pièce ou référence',
    queryPlaceholder: 'Ex. : étrier, amortisseur, optique...',
    submit: 'Rechercher',
  },
  services: {
    sectionTitle: 'Nos 5 services',
    sectionSubtitle:
      'De l’identification de la référence exacte jusqu’au montage et à la valorisation de votre pièce usagée.',
    items: [
      {
        id: 'rare',
        title: 'Pièces rares et spécialisées',
        description:
          'Accès à des références difficiles à trouver au Maroc pour véhicules particuliers, importés ou modèles rares (ex. Dodge, Alfa Romeo).',
      },
      {
        id: 'vin',
        title: 'Compatibilité VIN et références',
        description:
          'Contrôle rigoureux selon la marque, le modèle, la motorisation, la série et le numéro de châssis (VIN à 17 caractères).',
      },
      {
        id: 'delivery',
        title: 'Livraison au Maroc',
        description:
          'Organisation de l’acheminement vers votre ville au Maroc avec suivi de l’état de votre commande ou demande.',
      },
      {
        id: 'install',
        title: 'Installation avec partenaires',
        description:
          'Montage par un mécanicien qualifié, à domicile lorsque l’intervention le permet, ou dans un garage partenaire.',
      },
      {
        id: 'tradein',
        title: 'Reprise des pièces usagées',
        description:
          'Les anciennes pièces valorisables peuvent être reprises contre une réduction pour favoriser le réemploi ou le recyclage.',
      },
    ],
  },
  audiences: {
    sectionTitle: 'Pour qui ?',
    sectionSubtitle:
      'Une plateforme pensée aussi bien pour les conducteurs exigeants que pour les professionnels de la préparation.',
    items: [
      {
        id: 'rare-seekers',
        tag: 'Particuliers & passionnés',
        title: 'Pièces difficiles à trouver',
        description:
          'Vous possédez un modèle rare ou importé et peinez à trouver la bonne référence ? Déposez une demande détaillée avec ou sans VIN.',
      },
      {
        id: 'enthusiasts',
        tag: 'Performance & style',
        title: 'Passionnés de préparation auto',
        description:
          'Freinage renforcé, suspension réglable, jantes forgées, échappement ou aérodynamique : sélectionnez des composants adaptés à votre projet.',
      },
      {
        id: 'workshops',
        tag: 'B2B & ateliers',
        title: 'Entreprises de préparation haut de gamme',
        description:
          'Centralisez l’approvisionnement de pièces spécifiques, la validation technique des références et le recyclage des pièces remplacées.',
      },
    ],
  },
  installation: {
    sans_installation: {
      label: 'Sans installation',
      description: 'Livraison de la pièce uniquement, prête à être posée par vos soins.',
    },
    domicile: {
      label: 'À domicile (si possible)',
      description:
        'Intervention d’un mécanicien qualifié sur place lorsque l’opération ne nécessite pas de pont élévateur.',
    },
    garage_partenaire: {
      label: 'Garage partenaire',
      description:
        'Prise en charge dans un atelier équipé pour les montages complexes, géométrie ou calibration.',
    },
  },
  footer: {
    tagline:
      'Plateforme marocaine de pièces automobiles rares, vérification de compatibilité, installation et reprise éco-responsable.',
    navigationTitle: 'Navigation',
    socialTitle: 'Réseaux sociaux',
    legalNote: 'Prototype de démonstration — aucune transaction réelle ni envoi serveur.',
  },
} as const;

export type Dictionary = typeof frDictionary;
