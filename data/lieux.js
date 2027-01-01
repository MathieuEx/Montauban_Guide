// Lieux à voir, dans l'ordre de la balade proposée.
// creneau : "avant" (à faire avant 13h), "ouvert" (visitable de 12h à 15h30), "tard" (à partir de 15h), "verifier"
window.LIEUX = [
  {
    id: "marche-producteurs", nom: "Marché du samedi matin", lat: 44.01686, lon: 1.35668,
    adresse: "Allées de l'Empereur",
    texte: "Le grand rendez-vous de la semaine : près de 190 producteurs, vignerons et fromagers sous les arbres, à quelques minutes de la place Nationale. Passez-y en premier, les étals se replient vers midi.",
    horaires: "Samedi, de 7h à 12h environ", tarif: "Gratuit", duree: "30 min", creneau: "avant", badge: "Avant 12h"
  },
  {
    id: "maison-du-crieur", nom: "Maison du Crieur", lat: 44.01811, lon: 1.35385,
    adresse: "2 rue Gillaque, angle de la place Nationale",
    texte: "C'est ici, selon la tradition, que le crieur public annonçait le prix des marchandises. L'immeuble garde une tourelle du XVe siècle et accueille des expositions. Chaque samedi à 11h44, clin d'œil à la fondation de la ville en 1144, le crieur fait son annonce.",
    horaires: "Du mardi au samedi, de 11h à 18h", tarif: "Gratuit", duree: "20 min", creneau: "ouvert", badge: "Ouvert de 12h à 15h30",
    tel: "05 63 20 50 36"
  },
  {
    id: "place-nationale", nom: "Place Nationale", lat: 44.0176, lon: 1.3542,
    adresse: "Place Nationale",
    texte: "Le cœur de la ville depuis 1144. Ses doubles arcades de brique rose ont été rebâties au XVIIe siècle après deux incendies. Levez les yeux : un cadran solaire fut ajouté pour la visite de Napoléon en 1808.",
    horaires: "Accessible à toute heure", tarif: "Gratuit", duree: "20 min", creneau: "ouvert", badge: "Ouvert de 12h à 15h30"
  },
  {
    id: "marche-couvert", nom: "Marché couvert", lat: 44.01789, lon: 1.35463,
    adresse: "11 place Nationale",
    texte: "Bouchers, fromagers, boulangers et traiteurs, directement sous les arcades : pratique pour composer un pique-nique avant la fermeture.",
    horaires: "Samedi, de 8h à 13h", tarif: "Gratuit", duree: "15 min", creneau: "avant", badge: "Avant 13h"
  },
  {
    id: "saint-jacques", nom: "Église Saint-Jacques", lat: 44.01753, lon: 1.353,
    adresse: "Place Victor-Hugo, rue de la République",
    texte: "Avant d'entrer, cherchez à la base du clocher les impacts de boulets : ils datent du siège de Montauban par Louis XIII, en 1621.",
    horaires: "Extérieur visible à toute heure", tarif: "Gratuit", duree: "15 min", creneau: "ouvert", badge: "Lieu de la cérémonie", ceremonie: true
  },
  {
    id: "musee-ingres", nom: "Musée Ingres Bourdelle", lat: 44.01689, lon: 1.35165,
    adresse: "19 rue de l'Hôtel de Ville",
    texte: "L'ancien palais épiscopal réunit les deux enfants du pays : le peintre Ingres et le sculpteur Bourdelle. La meilleure option au frais, ou à l'abri s'il pleut. Son salon de thé « Chez Madeleine » est accessible sans billet.",
    horaires: "Samedi, de 10h à 19h", tarif: "10 €, réduit 5 €, gratuit avant 18 ans", duree: "1h à 1h30", creneau: "ouvert", badge: "Ouvert de 12h à 15h30",
    tel: "05 63 22 12 91", site: "https://museeingresbourdelle.com"
  },
  {
    id: "pont-vieux", nom: "Pont Vieux", lat: 44.017, lon: 1.3495,
    adresse: "Entre le musée et Villebourbon",
    texte: "Construit en brique au début du XIVe siècle, il enjambe le Tarn. Traversez-le jusqu'à l'autre rive : c'est de là que la ville rose se photographie le mieux.",
    horaires: "Accessible à toute heure", tarif: "Gratuit", duree: "20 min", creneau: "ouvert", badge: "Ouvert de 12h à 15h30"
  },
  {
    id: "jardin-des-plantes", nom: "Jardin des Plantes", lat: 44.01378, lon: 1.35329,
    adresse: "Au bord du Tescou",
    texte: "Trois hectares d'arbres et de pelouses, au calme le long de la rivière. L'endroit idéal pour s'asseoir, ou laisser courir les enfants.",
    horaires: "Horaires à vérifier selon la saison", tarif: "Gratuit", duree: "30 min", creneau: "verifier", badge: "Horaires à vérifier"
  },
  {
    id: "cathedrale", nom: "Cathédrale Notre-Dame-de-l'Assomption", lat: 44.01537, lon: 1.35547,
    adresse: "Place Franklin-Roosevelt",
    texte: "Une cathédrale de pierre blanche au milieu de la ville rose, achevée en 1739. À l'intérieur, dans le bras nord du transept, « Le Vœu de Louis XIII » peint par Ingres en 1824.",
    horaires: "Samedi, de 15h à 19h (à titre indicatif)", tarif: "Gratuit", duree: "20 min", creneau: "tard", badge: "À partir de 15h"
  }
];

// Gare : repère fixe, affiché sur la carte des deux onglets.
window.GARE = {
  nom: "Gare de Montauban-Ville-Bourbon", lat: 44.0143, lon: 1.3415,
  info: "Comptez 15 à 20 min à pied jusqu'au centre et à l'église Saint-Jacques."
};
