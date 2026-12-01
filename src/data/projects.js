// Data-driven project list — the /projets/ index page renders this array,
// so adding a future project means adding one entry here (plus its own
// dedicated page under /projets/<slug>/), never rewriting the index page.

import { AMAZON_GB_NOEL_FR_URL, AMAZON_BOOK_URL, AMAZON_GUIDE_URL, AMAZON_OVERTHINKING_FR_URL, ONDINE } from '../config/site.js';

export const projects = [
  {
    slug: 'gribouille-et-biscuit-noel',
    title: 'Gribouille & Biscuit',
    tome: "Le Noël le plus fou de l'atelier : histoire, coloriages et jeux, dès 4 ans",
    author: 'KOLA Idées',
    status: 'published',
    label: 'Jeunesse',
    summary:
      "Un livre de Noël pour les 4-8 ans : une histoire drôle et tendre illustrée en couleur, 16 grands coloriages et 10 jeux.",
    href: '/projets/gribouille-et-biscuit-noel/',
    cover: '/covers/gribouille-et-biscuit-noel.jpg',
    amazonUrl: AMAZON_GB_NOEL_FR_URL,
  },
  {
    slug: 'arrete-de-trop-penser',
    title: 'Arrête de trop penser',
    tome: '21 jours pour calmer ton mental et lâcher prise',
    author: 'Cyril Mukendi',
    status: 'published',
    summary:
      "Un chapitre court et un exercice concret par jour pour arrêter de ruminer, ne plus tout prendre à cœur et retrouver des nuits calmes.",
    href: '/projets/arrete-de-trop-penser/',
    cover: '/covers/arrete-de-trop-penser.jpg',
    amazonUrl: AMAZON_OVERTHINKING_FR_URL,
  },
  {
    slug: 'oser-la-demence-artistique',
    title: 'Oser la démence artistique',
    tome: 'Tome I — Le Manifeste',
    author: 'Cyril Mukendi',
    status: 'published', // 'published' | 'upcoming'
    summary:
      "Un manifeste incisif, drôle et pragmatique pour déconstruire la censure intérieure et créer sans demander la permission.",
    href: '/projets/oser-la-demence-artistique/',
    cover: '/covers/oser-la-demence-artistique.jpg',
    amazonUrl: AMAZON_BOOK_URL,
  },
  {
    slug: 'visibilite-et-monetisation-reseaux-sociaux',
    title: 'Visibilité & monétisation sur les réseaux sociaux',
    tome: 'Guide pratique — Europe & Afrique francophone',
    author: 'Cyril Mukendi',
    status: 'published',
    summary:
      "De 0 à 10 000 abonnés : une méthode claire, palier par palier, pour devenir visible et commencer à gagner de l'argent sur TikTok, Instagram, Facebook et YouTube Shorts.",
    href: '/projets/visibilite-et-monetisation-reseaux-sociaux/',
    cover: '/covers/guide-visibilite-monetisation.jpg',
    amazonUrl: AMAZON_GUIDE_URL,
  },
  {
    slug: 'l-ete-de-l-ondine',
    title: "L'Été de L'Ondine",
    tome: "Les Saisons de l'île, tome 1. Une romance de Léa Marlowe",
    author: 'Léa Marlowe',
    status: 'published',
    label: 'Plume invitée',
    summary:
      "Sur une île bretonne, Maëlle tient l'auberge familiale. Un été, Julien, charpentier de marine, arrive au chantier du port.",
    href: ONDINE.frKindle,
    external: true,
    cover: '/covers/l-ete-de-l-ondine.jpg',
    amazonUrl: ONDINE.frKindle,
  },
];
