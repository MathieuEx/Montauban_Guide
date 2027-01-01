// Restaurants. Pour en ajouter un, copiez un bloc { ... }, et changez son id.
// prix     : nombre utilisé pour le tri et les filtres (plat ou formule d'appel, en euros). null = inconnu.
// prixInfo : ce qui est affiché.
// fin      : heure de fin du service de midi le samedi, en décimal (14.5 = 14h30). null = à vérifier.
// Les notes et le mot des mariés sont dans data/notes.js
window.RESTAURANTS = [
  {
    id: "nonno-gallo", nom: "Nonno Gallo", cuisine: "Italien, options sans gluten", lat: 44.01832, lon: 1.35394,
    adresse: "10 rue d'Élie", tel: "05 82 81 86 41", site: "https://www.nonnogallo.fr/",
    texte: "Pinsa romana, pâtes, tiramisu et un vrai espresso, à deux pas de la place Nationale.",
    prix: 9.9, prixInfo: "Plat du jour 9,90 €", horaires: "Samedi midi, de 11h45 à 14h", fin: 14, coupDeCoeur: true
  },
  {
    id: "atelier-oscar", nom: "L'Atelier d'Oscar", cuisine: "Burgers, pizzas, salades", lat: 44.01904, lon: 1.35634,
    adresse: "28 rue du Fort", tel: "05 63 31 82 39", site: "https://www.latelierdoscar.com/",
    texte: "Burgers et pizzas artisanaux, servis vite : pratique avec des enfants.",
    prix: 9.9, prixInfo: "Burger dès 9,90 €", horaires: "Samedi midi, de 11h à 14h", fin: 14
  },
  {
    id: "namasthe", nom: "Namasthé", cuisine: "Végétarien, salon de thé", lat: 44.01722, lon: 1.35311,
    adresse: "56 rue de la République", tel: "05 63 66 37 71", site: "https://www.namasthe-restaurant-vegetarien.com/",
    texte: "Cuisine végétarienne à midi, puis salon de thé jusqu'en fin d'après-midi.",
    prix: 10.5, prixInfo: "Plat autour de 10,50 €", horaires: "Samedi, de 12h à 14h30, puis salon de thé", fin: 14.5
  },
  {
    id: "olla", nom: "Olla", cuisine: "Bowls gourmets", lat: 44.01653, lon: 1.35528,
    adresse: "45 rue de la Résistance", tel: "05 63 25 40 19", site: "https://www.olla-pokebowls.com/",
    texte: "Des bowls frais et copieux, sur place ou à emporter au Jardin des Plantes.",
    prix: 10.9, prixInfo: "Bowl dès 10,90 €, formule 12,90 €", horaires: "Samedi midi, de 11h à 15h", fin: 15
  },
  {
    id: "chez-van", nom: "Chez Van", cuisine: "Vietnamien", lat: 44.01609, lon: 1.35394,
    adresse: "4 rue du Docteur-Lacaze", tel: "05 63 20 67 13",
    texte: "Une petite table vietnamienne proche de la place Nationale.",
    prix: 12.5, prixInfo: "Plats de 7 à 12,50 € (tarif ancien)", horaires: "Samedi midi, de 12h à 14h30", fin: 14.5
  },
  {
    id: "arcadia", nom: "Crêperie Arcadia", cuisine: "Crêpes et galettes", lat: 44.01856, lon: 1.35595,
    adresse: "13 place Prax-Paris",
    texte: "Galettes et crêpes, tout près du marché du samedi.",
    prix: 15, prixInfo: "Environ 15 à 20 € par personne", horaires: "Samedi midi, de 12h à 14h (à confirmer)", fin: 14
  },
  {
    id: "le-gabriel", nom: "Le Gabriel", cuisine: "Brasserie française", lat: 44.01581, lon: 1.3564,
    adresse: "1 allée de l'Empereur", tel: "05 63 63 06 21", site: "https://legabriel-montauban.fr/",
    texte: "Grande brasserie ouverte en continu, sans réservation : utile si vous déjeunez tard.",
    prix: 19, prixInfo: "Plats de 19 à 29 €", horaires: "Tous les jours dès 7h, en continu", fin: 24
  },
  {
    id: "l-occitan", nom: "L'Occitan", cuisine: "Brasserie, bistronomie", lat: 44.01854, lon: 1.35706,
    adresse: "14 place Prax-Paris", tel: "06 86 15 32 88", site: "https://www.occi-montauban.fr/",
    texte: "Cuisine bistronomique aux accents du Sud-Ouest, avec des assiettes à partager le week-end.",
    prix: 19, prixInfo: "Menus de 19 à 42 €", horaires: "Samedi midi, de 12h à 14h", fin: 14
  },
  {
    id: "le-miroir", nom: "Brasserie Le Miroir", cuisine: "Terroir du Sud-Ouest", lat: 44.01782, lon: 1.35381,
    adresse: "4 place Nationale", tel: "05 63 20 20 90", site: "http://www.brasserie-le-miroir-restaurant-montauban.com/",
    texte: "Cuisine maison et produits du terroir, directement sur la place Nationale.",
    prix: 20, prixInfo: "Menu autour de 20 €", horaires: "Samedi midi, de 12h à 14h", fin: 14
  },
  {
    id: "bistro-bourdelle", nom: "Bistro Bourdelle", cuisine: "Bistrot français", lat: 44.01574, lon: 1.35504,
    adresse: "12 rue Notre-Dame (hôtel Mercure)", tel: "05 63 63 17 23", site: "https://mercuremontauban.fr/bistro/",
    texte: "Le bistrot de l'hôtel Mercure, face à la cathédrale.",
    prix: 21, prixInfo: "Plats de 21 à 27 €", horaires: "Service du samedi midi à confirmer", fin: null
  },
  {
    id: "les-5-bouchons", nom: "Les 5 Bouchons", cuisine: "Cuisine du marché", lat: 44.01746, lon: 1.354,
    adresse: "24 place Nationale", tel: "05 63 93 65 64", site: "https://www.les-5-bouchons-restaurant-montauban.fr/",
    texte: "Sous les arcades, un menu qui change avec le marché. Cité par Gault & Millau. Arrivez tôt.",
    prix: 23, prixInfo: "Menus du midi 23 et 27 €", horaires: "Samedi midi, de 12h à 13h", fin: 13
  },
  {
    id: "antoine", nom: "Antoine", cuisine: "Restaurant omnivore", lat: 44.01807, lon: 1.35471,
    adresse: "10 rue d'Auriol", tel: "05 63 03 03 91", site: "https://antoine-omnivore.fr/",
    texte: "Une table créative repérée par le Fooding, pour un vrai déjeuner gastronomique.",
    prix: 25, prixInfo: "Menu du midi autour de 25 €", horaires: "Samedi midi, de 12h à 14h", fin: 14
  },
  {
    id: "perpete", nom: "Perpète", cuisine: "Cuisine créative et locale", lat: 44.01682, lon: 1.35439,
    adresse: "12 rue du Greffe", site: "https://www.perpete-restaurant.fr/",
    texte: "Produits locaux et saveurs surprenantes. Peu de tables : la réservation est conseillée.",
    prix: 25, prixInfo: "Menu du midi autour de 25 €", horaires: "Samedi midi, de 12h à 14h", fin: 14
  },
  {
    id: "o-thes-dolympe", nom: "Ô thés d'Olympe", cuisine: "Salon de thé, pâtisserie maison", lat: 44.01797, lon: 1.35563,
    adresse: "9 rue de la Résistance", tel: "05 63 93 19 94",
    texte: "Quiches, salades et pâtisseries maison : parfait pour un dessert ou un thé avant de repartir.",
    prix: null, prixInfo: "Prix à compléter", horaires: "Samedi, ouvert l'après-midi jusqu'à 18h", fin: 18
  }
];
