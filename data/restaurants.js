// Restaurants. Pour en ajouter un, copiez un bloc { ... }, et changez son id.
// prix     : nombre utilisé pour le tri et les filtres (plat ou formule d'appel, en euros). null = inconnu.
// prixInfo : ce qui est affiché.
// fin      : heure de fin du service de midi le samedi, en décimal (14.5 = 14h30). null = à vérifier.
// Les notes et le mot des mariés sont dans data/notes.js
window.RESTAURANTS = [
  {
    id: "nonno-gallo", nom: "Nonno Gallo", cuisine: "Italien, options sans gluten", lat: 44.01828, lon: 1.35404,
    adresse: "10 rue d'Élie", tel: "05 82 81 86 41", site: "https://www.nonnogallo.fr/",
    texte: "Pinsa romana, pâtes, tiramisu et un vrai espresso, à deux pas de la place Nationale.",
    prix: 9.9, prixInfo: "Plat du jour 9,90 €", horaires: "Samedi midi, de 12h à 14h", fin: 14, coupDeCoeur: true
  },
  {
    id: "atelier-oscar", nom: "L'Atelier d'Oscar", cuisine: "Burgers, pizzas, salades", lat: 44.01904, lon: 1.35634,
    adresse: "28 rue du Fort", tel: "05 63 31 82 39", site: "https://www.latelierdoscar.com/",
    texte: "Burgers et pizzas artisanaux, préparés maison et servis vite : pratique avec des enfants.",
    prix: 9.9, prixInfo: "Burger dès 9,90 €", horaires: "Samedi, de 10h30 à 22h en continu", fin: 22
  },
  {
    id: "namasthe", nom: "Namasthé", cuisine: "Végétarien, salon de thé", lat: 44.01722, lon: 1.35311,
    adresse: "56 rue de la République", tel: "05 63 66 37 71", site: "https://www.namasthe-restaurant-vegetarien.com/",
    texte: "Cuisine végétarienne à midi, puis salon de thé jusqu'en fin d'après-midi.",
    prix: 10.5, prixInfo: "Plat autour de 10,50 €", horaires: "Samedi, de 12h à 14h30, puis salon de thé (à confirmer)", fin: 14.5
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
    prix: 12.5, prixInfo: "Plats de 7 à 12,50 € (tarif ancien)", horaires: "Samedi midi, dès 12h, jusque vers 14h30", fin: 14.5
  },
  {
    id: "arcadia", nom: "Crêperie Arcadia", cuisine: "Crêpes et galettes", lat: 44.01834, lon: 1.35594,
    adresse: "13 place Prax-Paris",
    texte: "Galettes et crêpes, tout près du marché du samedi.",
    prix: 15, prixInfo: "Environ 15 à 20 € par personne", horaires: "Samedi midi, de 12h à 14h (à confirmer)", fin: 14
  },
  {
    id: "maison-seguier", nom: "Maison Seguier", cuisine: "Focaccias, glaces, aperitivo", lat: 44.01646, lon: 1.35517,
    adresse: "47 rue de la Résistance", tel: "05 63 22 11 57", site: "https://www.maisonseguier.com/",
    texte: "Des focaccias généreuses à midi, des glaces artisanales l'après-midi, puis l'aperitivo à l'italienne.",
    prix: 10, prixInfo: "À partir de 10 €", horaires: "Samedi, de 9h30 à 22h en continu", fin: 22
  },
  {
    id: "le-refuge", nom: "Le Refuge", cuisine: "Spécialités de montagne, crêperie", lat: 44.01897, lon: 1.35396,
    adresse: "31 rue de la Comédie", tel: "05 63 91 58 06", site: "http://www.lerefuge82.fr/",
    texte: "Tartiflettes, raclettes et fondues, mais aussi des galettes. Le service de midi est court : réservez et arrivez à l'heure.",
    prix: 10, prixInfo: "Galette 10 €, tartiflette 18 €", horaires: "Samedi midi, de 12h à 13h", fin: 13
  },
  {
    id: "le-chalet", nom: "Le Chalet", cuisine: "Crêperie", lat: 44.01694, lon: 1.35509,
    adresse: "12 rue Jules-Michelet", site: "https://www.instagram.com/lechalet82000/",
    texte: "Une crêperie en plein centre, qui propose aussi des crêpes à emporter.",
    prix: null, prixInfo: "Prix à compléter", horaires: "Samedi, de 10h à 14h, puis de 16h à 19h", fin: 14
  },
  {
    id: "circonstances", nom: "Circonstances", cuisine: "Bistrot moderne", lat: 44.01712, lon: 1.35367,
    adresse: "50 rue de la République", tel: "05 64 72 32 05", site: "https://www.circonstances-montauban.fr/",
    texte: "Cuisine française contemporaine, tournée vers les produits locaux.",
    prix: 15, prixInfo: "Plats d'environ 15 à 25 €", horaires: "Samedi midi, de 12h à 14h", fin: 14
  },
  {
    id: "le-gabriel", nom: "Le Gabriel", cuisine: "Brasserie française", lat: 44.01581, lon: 1.3564,
    adresse: "1 allée de l'Empereur", tel: "05 63 63 06 21", site: "https://legabriel-montauban.fr/",
    texte: "Grande brasserie ouverte en continu, sans réservation : utile si vous déjeunez tard.",
    prix: 19, prixInfo: "Plats de 19 à 29 €", horaires: "Samedi, de 7h à 2h en continu", fin: 24
  },
  {
    id: "l-occitan", nom: "L'Occitan", cuisine: "Brasserie, bistronomie", lat: 44.01854, lon: 1.35706,
    adresse: "14 place Prax-Paris", tel: "06 86 15 32 88", site: "https://www.occi-montauban.fr/",
    texte: "Cuisine bistronomique aux accents du Sud-Ouest, avec des assiettes à partager le week-end.",
    prix: 19, prixInfo: "Menus de 19 à 42 €", horaires: "Samedi midi, dès 12h, cuisine jusqu'à 14h au moins", fin: 14
  },
  {
    id: "le-miroir", nom: "Brasserie Le Miroir", cuisine: "Terroir du Sud-Ouest", lat: 44.01779, lon: 1.35391,
    adresse: "4 place Nationale", tel: "05 63 20 20 90", site: "http://www.brasserie-le-miroir-restaurant-montauban.com/",
    texte: "Cuisine maison et produits du terroir, directement sur la place Nationale.",
    prix: 20, prixInfo: "Menu autour de 20 €", horaires: "Samedi midi, de 12h à 14h", fin: 14
  },
  {
    id: "nord-au-sud", nom: "Du Nord au Sud", cuisine: "Brasserie, cuisine du marché", lat: 44.01676, lon: 1.354,
    adresse: "38 rue de la République", tel: "05 63 20 62 69", site: "https://du-nord-au-sud-restaurant-montauban.fr/",
    texte: "Une ardoise écrite chaque jour, du poisson frais, des frites maison et un menu enfant.",
    prix: 20, prixInfo: "Environ 20 à 30 € par personne", horaires: "Samedi midi, de 12h à 15h", fin: 15
  },
  {
    id: "les-5-bouchons", nom: "Les 5 Bouchons", cuisine: "Cuisine du marché", lat: 44.01746, lon: 1.354,
    adresse: "24 place Nationale", tel: "05 63 93 65 64", site: "https://www.les-5-bouchons-restaurant-montauban.fr/",
    texte: "Sous les arcades, un menu qui change avec le marché. Cité par Michelin et Gault & Millau. 22 couverts en salle : réservez et arrivez tôt.",
    prix: 23, prixInfo: "Menus du midi 23 et 27 €", horaires: "Samedi midi, de 12h à 13h ou 13h30", fin: 13
  },
  {
    id: "antoine", nom: "Antoine", cuisine: "Restaurant omnivore", lat: 44.01836, lon: 1.35478,
    adresse: "10 rue d'Auriol", tel: "05 63 03 03 91", site: "https://antoine-omnivore.fr/",
    texte: "Cuisine bistronomique de saison, Bib Gourmand Michelin 2025. Gardez une place pour le dessert à la noisette.",
    prix: 25, prixInfo: "Menu du midi autour de 25 €", horaires: "Samedi midi, de 12h à 14h", fin: 14
  },
  {
    id: "perpete", nom: "Perpète", cuisine: "Cuisine créative et locale", lat: 44.01682, lon: 1.35439,
    adresse: "12 rue du Greffe", tel: "05 63 20 27 87", site: "https://www.perpete-restaurant.fr/",
    texte: "Produits locaux et saveurs surprenantes. Peu de tables : la réservation est conseillée.",
    prix: 25, prixInfo: "Menu du midi autour de 25 €", horaires: "Samedi midi, de 12h à 14h", fin: 14
  },
  {
    id: "o-thes-dolympe", nom: "Ô thés d'Olympe", cuisine: "Salon de thé, pâtisserie maison", lat: 44.01797, lon: 1.35563,
    adresse: "9 rue de la Résistance", tel: "05 63 93 19 94",
    texte: "Cuisine végétarienne, pâtisseries maison et jeux de société : parfait pour un dessert ou un thé avant de repartir.",
    prix: null, prixInfo: "Prix à compléter", horaires: "Samedi, de 10h à 18h", fin: 18
  }
];
