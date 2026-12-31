// =====================================================================
// OÙ EST LA COMMUNE ?
// Données : COMMUNES (communes.js) et villes (data.js, repris de « Devine la ville »)
// Le dessin des couches et des noms sur la photo est dans reseaux.js,
// la commune du jour dans jour.js, les écrans dans ecrans.js,
// et ce qui sert aux deux jeux (adresses, partage, transition...) dans commun.js
// Colonnes de COMMUNES : 0 nom, 1 code dép., 2 département, 3 région,
//                        4 population, 5 lat, 6 lon, 7 communes voisines, 8 code INSEE,
//                        9 nombre de communes portant ce nom,
//                        10 géo-repères [cours d'eau, route, parc, village]
// lat / lon : la mairie de la commune
// =====================================================================

// ---------- RÉGLAGES (faciles à modifier) ----------
// ----- Les modes de jeu -----
// nom, niveau, image, regles : ce qui est écrit sur la carte du mode (« / » = retour à la ligne)
// Si vous changez un réglage, pensez à changer la règle écrite.
// clics         : nombre de clics par commune (4, 7, 8 ou 12, voir BONUS_RAPIDITE et CLICS_REPERES)
// popMin/popMax : taille des communes tirées (popMax non compris)
// couches       : "debut" (toutes dès le départ), "progressif" (avec chaque géo-repère) ou "aucune"
// libelles      : "tous" (toutes les communes), "villes" (2 500 hab. et plus) ou "aucun"
// limites       : true = les limites de région sont tracées dès le départ
// reperes       : 4 = tous, 2 = seulement les deux plus lointains
// surbrillance  : "gratuite", "payante", "auto" (s'allume toute seule) ou "aucune"
// boussole      : "gratuite" ou "payante"
// chrono        : secondes par commune, 0 = sans
const MODES = {
  facile: {
    nom: "Itinéraire touristique", titre: "Itinéraire/touristique", niveau: "Entraînement", image: "images/mode-itineraire.svg",
    regles: ["Communes de 300 à 1 000 habitants", "5 communes de 4 minutes", "8 essais par commune", "Boussole et surbrillance incluses", "Fond de carte avec libellés"],
    clics: 8, popMin: 300, popMax: 1000, couches: "debut", libelles: "tous", limites: true, reperes: 4,
    surbrillance: "gratuite", boussole: "gratuite", chrono: 240
  },
  standard: {
    nom: "Route panoramique", titre: "Route/panoramique", niveau: "Standard", image: "images/mode-route-panoramique.svg",
    regles: ["Communes de moins de 1 000 habitants", "5 communes de 4 minutes", "8 essais par commune", "Fond de carte progressif"],
    clics: 8, popMin: 0, popMax: 1000, couches: "progressif", libelles: "villes", limites: true, reperes: 4,
    surbrillance: "payante", boussole: "payante", chrono: 240
  },
  regional: {
    nom: "Mode régional",   // comme la Route panoramique, dans une région choisie et sans chrono
    clics: 8, popMin: 0, popMax: 1000, couches: "progressif", libelles: "villes", limites: true, reperes: 4,
    surbrillance: "payante", boussole: "payante", chrono: 0
  },
  dur: {
    nom: "Voirie communale", titre: "Voirie/communale", niveau: "Joueurs avancés", image: "images/mode-voirie-communale.svg",
    regles: ["Communes de moins de 1 000 habitants", "5 communes de 3 minutes", "7 essais par commune", "Fond de carte sans libellés"],
    clics: 7, popMin: 0, popMax: 1000, couches: "progressif", libelles: "aucun", limites: false, reperes: 4,
    surbrillance: "payante", boussole: "payante", chrono: 180
  },
  tresdur: {
    nom: "Chaussée déformée", titre: "Chaussée/déformée", niveau: "Pro des ruralités", image: "images/mode-chaussee-deformee.svg",
    regles: ["Communes de moins de 300 habitants", "5 communes de 2 minutes", "4 essais et 2 géo-repères par commune", "Fond de carte sans libellés"],
    clics: 4, popMin: 0, popMax: 300, couches: "aucune", libelles: "aucun", limites: false, reperes: 2,
    surbrillance: "payante", boussole: "payante", chrono: 120
  }
};

// ----- La commune du jour (voir jour.js et calendrier.js) -----
const JOUR = {
  ...MODES.standard, nom: "Commune du jour", jour: true, chrono: 0,
  clics: Infinity                   // on cherche jusqu'à trouver
};
const PREMIER_JOUR = "2026-12-27";  // date de la commune n° 1 : à régler le jour de la mise en ligne
const HEURE_CHANGEMENT = 12;        // midi, heure de Paris
// [jusqu'à ce clic, points au maximum] ; le bonus de rapidité des 8 premiers clics s'ajoute
const PALIERS_JOUR = [[8, 1000], [10, 800], [12, 700], [15, 500], [20, 250], [25, 100], [Infinity, 50]];
const POINTS_MIN_JOUR = 50;         // une commune trouvée rapporte toujours au moins ça, même après des indices
const COUPS_DE_POUCE = { 10: "region", 15: "boussole" }; // indices offerts après ce nombre de clics ratés

// ----- Les points -----
const RAYON_EXACT_KM = 0.45;        // à moins de 450 m de la mairie : 1 000 points et panneau « Tout à Fait Exact »
const RAYON_TROUVE_KM = 1;          // jusqu'à 1 km : (quasi-)trouvée, on peut s'arrêter ou chercher l'emplacement exact
const POINTS_TROUVE = 1000;
const POINTS_QUASI = 998;           // points à 1 km
const DISTANCE_ZERO_KM = 50;        // à partir de 50 km : 0 point
const COURBE_POINTS = 4;            // plus c'est grand, plus les points baissent vite : 5 km = 711, 10 km = 444, 20 km = 141
// Bonus de rapidité si la commune est trouvée, du 1er au dernier clic
const BONUS_RAPIDITE = {
  12: [500, 450, 400, 350, 300, 250, 200, 150, 100, 60, 30, 0],
  8: [500, 400, 300, 225, 150, 100, 50, 0],
  7: [500, 350, 250, 175, 100, 50, 0],
  4: [500, 250, 100, 0]
};

// ----- Les pictogrammes -----
// Après chaque clic, on compare la distance à celle du clic précédent
const TRES_PROCHE_KM = 5;           // à moins de 5 km : « très proche », quoi qu'il arrive
const RAPPORT_PROCHE = 0.75;        // distance réduite d'au moins un quart
const RAPPORT_MOINS = 1.25;         // distance augmentée d'au moins un quart
const RAPPORT_NON = 2;              // distance au moins doublée
// (« emoji » : ce qui apparaît dans le score partagé)
const PICTOS_ESSAI = {
  tresProche: { image: "images/essai-tres-proche.svg", texte: "tout près", emoji: "🟩" },
  proche:     { image: "images/essai-proche.svg",      texte: "plus près", emoji: "🟦" },
  moyen:      { image: "images/essai-moyen.svg",       texte: "à peu près pareil", emoji: "🟨" },
  moins:      { image: "images/essai-moins.svg",       texte: "plus loin", emoji: "🟧" },
  non:        { image: "images/essai-non.svg",         texte: "beaucoup plus loin", emoji: "🟥" }
};
// Bornes posées sur la carte : verte, jaune, puis rouge
const BORNE_VERTE_KM = 10;
const BORNE_JAUNE_KM = 50;
// En fin de manche : [à partir de ce total (bonus compris), image, commentaire, emoji du partage]
const PICTOS_SCORE = [
  [1000, "images/score-1000.svg",  "A mis une vitesse", "🟩"],
  [750,  "images/score-750.svg",   "Route prioritaire", "🟦"],
  [450,  "images/score-450.svg",   "Chemin de traverse", "🟨"],
  // (\u00ad : le mot peut être coupé ici, avec un tiret, si la place manque)
  [0,    "images/score-moins.svg", "Piste gravil\u00adlonneuse", "🟥"]
];

// Communes dont le nom existe ailleurs en France (Saint-Aubin, Le Pin...) :
//   "exclure"  : elles ne sont jamais tirées
//   "preciser" : elles sont tirées, avec le département affiché à côté du nom
const HOMONYMES = "exclure";

// ----- Les géo-repères -----
// « colonne » = place du repère dans communes.js, « cout » = prix de la surbrillance quand elle est payante
// « court » = nom écrit à sa place avant son arrivée, « couche » = bouton de la couche sur la carte
const GEO_REPERES = [
  { id: "eau",     court: "Cours d'eau",  couche: "Cours d'eau",     colonne: 0, cout: 50 },
  { id: "route",   court: "Route",        couche: "Routes",          colonne: 1, cout: 50 },
  { id: "village", court: "Village",      couche: "Villages",        colonne: 3, cout: 100 },
  { id: "parc",    court: "Parc naturel", couche: "Parcs naturels",  colonne: 2, cout: 100 },
];
// Clics ratés après lesquels un repère arrive : CLICS_REPERES[nombre de clics][nombre de repères]
const CLICS_REPERES = {
  4:  { 4: [1, 2, 3, 3], 2: [1, 3] },
  7:  { 4: [2, 4, 5, 6], 2: [2, 4] },
  8:  { 4: [2, 4, 5, 6], 2: [2, 4] },
  12: { 4: [2, 4, 6, 8], 2: [2, 5] }
};
const ECHELLE_PX = 170;             // longueur maximale de l'échelle sur la carte, en pixels
const DUREE_PANNEAU_MS = 4000;      // temps d'affichage du panneau sur la carte

// ----- Les couches et les noms sur la photo -----
const ZOOM_MOYEN = 8;               // zoom 5 à 7 : vue de loin ; 8 à 10 : vue moyenne
const ZOOM_PRES = 11;               // 11 et plus : tout, avec les tracés précis
const EAU_KM_LOIN = 170;            // de loin : cours d'eau de plus de 170 km
const EAU_KM_ETIQUETTE = 170;       // vue moyenne : nom des cours d'eau de plus de 170 km
const ROUTE_KM = 40;                // de loin : routes à 2 chaussées de plus de 40 km ; vue moyenne : toutes celles de plus de 40 km
const ROUTE_KM_ETIQUETTE = 140;     // vue moyenne : nom des routes de plus de 140 km
const ZOOM_NOM_PARC = 8;
const ZOOM_NOM_VILLAGE = 8;
const ZOOM_VILLAGES = 8;            // fond avec tous les libellés : les étoiles des villages n'apparaissent qu'à partir de ce zoom
// Couches « progressives » : la dernière arrivée est bien visible, les précédentes passent en retrait
const RETRAIT_OPACITE = 0.5;
const RETRAIT_LARGEUR = 0.6;
const STYLES = {
  eau:   { trait: "#6fd0ff", lisere: "#07304a" },
  route: { trait: "#ffd23f", lisere: "#4a3500" },
  parc:  { trait: "#8dff9a" },
  village: {}
};
// [zoom à partir duquel la règle s'applique, population minimale des communes nommées]
const VILLES_PAR_ZOOM = [[5, 100000], [7, 50000], [8, 20000], [9, 10000], [10, 2500]];
const COMMUNES_PAR_ZOOM = [[5, 100000], [7, 50000], [8, 20000], [9, 10000], [10, 2500], [11, 1000], [12, 300], [13, 0]];

// Indices : coût en points, et texte affiché une fois débloqué
const INDICES = [
  { id: "population", nom: "Population", cout: 50 },
  { id: "region", nom: "Région", cout: 100 },
  { id: "voisines", nom: "Com. voisines", cout: 100 },
  { id: "departement", nom: "Département", cout: 200 },
  { id: "boussole", nom: "Boussole", cout: 200, besoinClic: true },
  { id: "ville", nom: "Ville proche", cout: 250 },
];

// ---------- ÉTAT ----------
let map, coucheJeu;
let config = {};            // réglages de la partie : un des MODES + nbManches et region
let pioche = [];
let numeroJour = 0;        // commune du jour en cours
let reprise = false;       // vrai pendant qu'on rejoue une partie du jour sauvegardée
let cible = null;          // ligne de COMMUNES
let manche = 0;
let coutIndices = 0;       // total des indices payants et surbrillances de la manche
let nbIndicesPayes = 0;
let resultats = [];        // une ligne par manche finie : { nom, points, bonus }
let clics = [];            // { lat, lon, d, signe, borne }
let reperesManche = [];    // géo-repères de la manche, dans l'ordre d'arrivée
let indicesPris = {};
let mancheTerminee = false;
let quasi = 0;              // numéro du premier essai à moins de 1 km (0 = aucun) : son bonus est acquis
let minuterie = null;       // chronomètre de la manche
let finChrono = 0;
let coucheDevant = null;    // couche bien visible, les autres sont en retrait (null = toutes pareilles)
let panneauEnCours = null; // géo-repère affiché sur la carte, pas encore rangé dessous

// Villes repères pour l'indice « ville proche » : agglos moyennes et grandes de métropole
const villesReperes = villes.filter(v =>
  (v.population === "Agglo_150" || v.population === "Agglo_30") && v.region !== "DROM"
);


// =====================================================================
// MENU
// =====================================================================
{
  const regions = [...new Set(COMMUNES.map(c => c[3]))].sort((a, b) => a.localeCompare(b, "fr"));
  for (const r of regions) {
    $("regionSelect").add(new Option(r, r));   // réglage du mode personnalisé
    $("regionMode").add(new Option(r, r));     // choix du mode régional
  }
}

// une carte par mode ; cliquer dessus lance la partie
for (const id in MODES) {
  const { titre, niveau, image, regles } = MODES[id];
  if (!titre) continue;                        // le mode régional a son propre panneau
  const carte = document.createElement("button");
  carte.className = "mode clic";
  carte.dataset.mode = id;
  carte.innerHTML = `<span class="haut"><img src="${image}" alt=""><b>${titre.replace("/", " <br>")}</b></span>
    <span class="total">Difficulté : ${niveau}</span><span class="regles">${regles.join("<br>")}</span>`;
  carte.addEventListener("click", () => lancerPartie(id));
  $("modes").appendChild(carte);
}

// choisir une région lance la partie. Avec les flèches du clavier, la liste défile : on attend que le choix soit fait
let attenteRegion = 0, delaiRegion = null;
$("regionMode").addEventListener("pointerdown", () => { attenteRegion = 0; });
$("regionMode").addEventListener("keydown", () => { attenteRegion = 1500; });
$("regionMode").addEventListener("change", () => {
  clearTimeout(delaiRegion);
  delaiRegion = setTimeout(() => { if ($("regionMode").value && !$("menu").hidden) lancerPartie("regional"); }, attenteRegion);
});
$("btnPerso").addEventListener("click", () => {
  $("perso").hidden = !$("perso").hidden;
  $("btnPerso").setAttribute("aria-expanded", !$("perso").hidden);
  if (!$("perso").hidden) $("btnPerso").scrollIntoView({ block: "start" });
});
$("btnLancerPerso").addEventListener("click", () => lancerPartie("perso"));
$("btnSuivant").addEventListener("click", () => {
  if (manche < config.nbManches) nouvelleManche();
  else montrerBilan();
});
$("btnRejouer").addEventListener("click", () => lancerPartie(config.mode));
$("btnMenu").addEventListener("click", () => versModes());
$("btnAbandon").addEventListener("click", arreter);
$("btnTerminer").addEventListener("click", terminerQuasi);
$("btnChercher").addEventListener("click", () => { $("quasi").hidden = true; map.getContainer().focus({ preventScroll: true }); });

// Le fond de carte du mode personnalisé règle les noms, les couches et les limites d'un coup
const FONDS_PERSO = {
  libelles:   { libelles: "tous",   couches: "debut",      limites: true },   // comme en Facile
  progressif: { libelles: "villes", couches: "progressif", limites: true },   // comme en Standard
  aucun:      { libelles: "aucun",  couches: "progressif", limites: false }   // comme en Dur
};

function lancerPartie(mode) {
  $("erreurMenu").textContent = "";
  if (mode === "perso") {
    const [popMin, popMax] = $("taille").value.split("-").map(Number);
    const [reperes, surbrillance] = $("reperesPerso").value.split("-");
    config = {
      nom: "Personnalisé", clics: parseInt($("nbClics").value), popMin, popMax,
      nbManches: parseInt($("nbManches").value), region: $("regionSelect").value,
      ...FONDS_PERSO[$("fond").value], reperes: parseInt(reperes), surbrillance,
      boussole: $("boussole").value, chrono: parseInt($("chrono").value)
    };
  } else {
    config = { ...MODES[mode], nbManches: 5, region: mode === "regional" ? $("regionMode").value : "" };
    if (config.region) config.nom += " · " + config.region;
  }

  config.mode = mode;

  pioche = COMMUNES.filter(c =>
    c[4] >= config.popMin && c[4] < config.popMax && (!config.region || c[3] === config.region) &&
    (HOMONYMES !== "exclure" || c[9] === 1)
  );

  if (pioche.length < config.nbManches) {
    $("erreurMenu").textContent = "Pas assez de communes pour ces réglages.";
    return;
  }

  if ($("jeu").hidden) transition(commencer);   // les panneaux passent, voir ecrans.js
  else commencer();                             // en rejouant, on est déjà sur le bon écran
}

// Affiche l'écran de jeu et lance la première manche
function commencer() {
  montrerEcran("jeu");
  if (!map) initMap();       // la carte n'est créée qu'une fois
  if (config.libelles === "tous") chargerScript("noms-communes.js", redessinerBientot);
  $("bilan").hidden = true;
  resultats = [];
  manche = 0;
  nouvelleManche();
}

// =====================================================================
// CARTE
// =====================================================================
function initMap() {
  map = L.map("map", {
    minZoom: 5,
    maxZoom: 18,
    maxBounds: [[40.5, -6.5], [52, 11]], // métropole + Corse
    maxBoundsViscosity: 0.8,
    doubleClickZoom: false               // le double-clic servirait à cliquer deux fois par erreur
  }).setView([46.6, 2.4], 6);

  // Vue aérienne SANS noms de lieux (sinon le jeu est trop facile)
  ajouterPhoto(map);   // voir commun.js

  initReseaux(); // couches et noms, voir reseaux.js
  ajouterEchelle(map);

  coucheJeu = L.layerGroup().addTo(map);
  map.on("click", e => surTelephone() ? viser(e.latlng) : cliquer(e.latlng.lat, e.latlng.lng));
  // au clavier : les flèches déplacent la carte (Leaflet s'en charge), Entrée joue au centre
  map.getContainer().setAttribute("aria-label", "Photo aérienne. Flèches pour se déplacer, plus et moins pour zoomer, Entrée pour jouer au centre.");
  map.getContainer().addEventListener("keydown", e => {
    if (e.target === map.getContainer()) $("zoneCarte").classList.add("clavier");   // montre la mire
    if (e.key !== "Enter" || e.target !== map.getContainer()) return;
    const centre = map.getCenter();
    cliquer(centre.lat, centre.lng);
  });

  // la mire ne sert qu'au clavier : elle disparaît dès qu'on reprend la souris ou le doigt
  for (const geste of ["pointermove", "pointerdown", "wheel"]) {
    $("zoneCarte").addEventListener(geste, () => $("zoneCarte").classList.remove("clavier"), { capture: true, passive: true });
  }

  // la carte est créée alors que la section était cachée : on recalcule sa taille
  setTimeout(() => map.invalidateSize(), 0);
}

// L'échelle, en bas à droite : la barre s'adapte au zoom. Un clic sur l'onglet la replie ou l'ouvre.
function ajouterEchelle(carte) {
  const echelle = L.control({ position: "bottomright" });
  echelle.onAdd = () => {
    const bloc = L.DomUtil.create("div", "echelle");
    bloc.innerHTML = `<button aria-expanded="false">Échelle</button>
      <div class="mesure"><div class="nombres"><span>0</span><span></span><span></span></div><div class="barre"></div></div>`;
    L.DomEvent.disableClickPropagation(bloc);          // toucher l'échelle ne joue pas
    const ouvrir = oui => { bloc.classList.toggle("ouverte", oui); bloc.firstChild.setAttribute("aria-expanded", oui); };
    bloc.firstChild.addEventListener("click", () => ouvrir(!bloc.classList.contains("ouverte")));
    ouvrir(!surTelephone());                           // repliée au départ sur téléphone

    const [, milieu, bout] = bloc.querySelectorAll(".nombres span");
    const mesurer = () => {
      const y = carte.getSize().y / 2;
      const metres = carte.distance(carte.containerPointToLatLng([0, y]), carte.containerPointToLatLng([ECHELLE_PX, y]));
      if (!metres) return;                             // carte encore cachée
      // le plus grand nombre rond qui tient : 1, 2, 3 ou 5, suivi de zéros
      const zeros = 10 ** Math.floor(Math.log10(metres));
      const rond = [5, 3, 2, 1].find(n => n * zeros <= metres) * zeros;
      const unite = rond >= 1000 ? 1000 : 1;
      milieu.textContent = (rond / 2 / unite).toLocaleString("fr-FR");
      bout.textContent = (rond / unite).toLocaleString("fr-FR") + (unite === 1000 ? " km" : " m");
      bloc.querySelector(".mesure").style.width = Math.round(ECHELLE_PX * rond / metres) + "px";
    };
    carte.on("moveend resize", mesurer);
    mesurer();
    return bloc;
  };
  echelle.addTo(carte);
}

// Vue de départ : la région choisie, sinon toute la France
function vueDepart() {
  map.invalidateSize({ animate: false });
  if (config.region) map.fitBounds(CADRES_REGIONS[config.region], { animate: false, padding: [10, 10] });
  else map.setView([46.6, 2.4], map.getSize().y < 580 ? 5 : 6, { animate: false });   // la France entière, même sur un petit écran
}

// =====================================================================
// MANCHE
// =====================================================================
function nouvelleManche() {
  manche++;
  coutIndices = 0;
  nbIndicesPayes = 0;
  clics = [];
  indicesPris = {};
  mancheTerminee = false;
  quasi = 0;
  $("quasi").hidden = true;

  if (config.jour) cible = communeDuJour(numeroJour);
  else {
    const i = Math.floor(Math.random() * pioche.length);
    cible = pioche.splice(i, 1)[0];
  }

  // géo-repères de la manche : les quatre dans l'ordre, ou les deux plus lointains (le plus loin d'abord)
  reperesManche = GEO_REPERES.slice();
  if (config.reperes === 2) {
    reperesManche.sort((a, b) => cible[10][b.colonne][1] - cible[10][a.colonne][1]);
    reperesManche = reperesManche.slice(0, 2);
  }
  surbrillances = {};
  couchesVisibles = {};
  coucheDevant = null;
  if (config.couches === "debut") for (const rep of GEO_REPERES) couchesVisibles[rep.id] = true;
  afficherBoutonsCouches();

  coucheJeu.clearLayers();
  oublierVisee();
  ouvrirPanneau("");
  $("finManche").hidden = true;
  $("finDuJour").hidden = true;
  $("btnSuivant").hidden = false;
  $("blocTotal").hidden = !!config.jour;    // une seule commune : pas de total
  vueDepart();
  dessinerTout();

  $("bilan").hidden = true;
  $("titreJeu").textContent = config.jour ? "La commune du jour" : "Où est donc cette commune ?";
  $("avancement").textContent = config.jour ? "N° " + numeroJour : manche + "/" + config.nbManches;
  ecrireMode($("manche"));
  // homonyme : le département est affiché, donc ces deux indices sont déjà donnés
  if (cible[9] > 1) indicesPris = { region: true, departement: true };
  $("cible").textContent = cible[9] > 1 ? cible[0] + " (" + cible[2] + ")" : cible[0];
  rangerPanneau(false);
  preparerReperes();
  $("historique").innerHTML = "";
  $("infosIndices").innerHTML = "";
  $("resultat").textContent = "";
  $("resultat").className = "";
  $("btnAbandon").hidden = false;

  afficherBoutonsIndices();
  majScores();
  // un panneau annonce la partie avant la première commune (sauf pour la commune du jour)
  if (manche === 1 && !config.jour) {
    $("blocChrono").hidden = !config.chrono;
    if (config.chrono) preparerChrono();
    annoncerPartie(MODES[config.mode] ? MODES[config.mode].nom : config.nom, reglesDuMode(), lancerChrono, () => transition(() => montrerEcran("menu")));
  } else lancerChrono();
}

function reglesDuMode() {
  if (config.regles) return config.regles;
  const regles = [pluriel(config.nbManches, "commune") + " " + texteChrono(config.chrono)];
  if (config.mode === "regional") regles.unshift("Difficulté standard");
  else regles.push(pluriel(config.clics, "essai") + " par commune");
  if (config.region) regles.unshift("Région : " + config.region);
  return regles;
}

// Le nom du mode ; pour le mode régional, une flèche mène au nom de la région
function ecrireMode(zone) {
  zone.textContent = config.jour ? "" : config.nom;
  if (config.mode !== "regional") return;
  const fleche = document.createElement("img");
  fleche.src = "images/fleche.svg";
  fleche.alt = ":";
  zone.replaceChildren(MODES.regional.nom, fleche, config.region);
}

function cliquer(lat, lon) {
  if (mancheTerminee || clics.length >= config.clics) return;
  oublierVisee();

  const d = distanceKm(lat, lon, cible[5], cible[6]);
  const precedent = clics[clics.length - 1];
  const signe = evolution(d, precedent && precedent.d);
  clics.push({ lat, lon, d, signe });
  noter("clic", lat, lon);

  // une borne avec la distance ; les précédentes rapetissent
  for (const c of clics) if (c.borne) c.borne.getElement().classList.add("ancienne");
  const couleur = d < BORNE_VERTE_KM ? "proche" : d < BORNE_JAUNE_KM ? "moyen" : "loin";
  clics[clics.length - 1].borne = poserBorne(lat, lon, `<b class="${couleur}">${formatKm(d)}</b>`, clics.length * 1000);

  // historique
  const li = document.createElement("li");
  const texte = document.createElement("span");
  texte.textContent = formatKm(d) + ".";
  if (d > RAYON_EXACT_KM && (indicesPris.boussole || config.boussole === "gratuite")) texte.textContent += " " + phraseBoussole(clics.length - 1);
  li.appendChild(texte);
  const picto = PICTOS_ESSAI[signe];
  if (picto) {
    const img = document.createElement("img");
    img.src = picto.image;
    img.alt = img.title = picto.texte;
    li.appendChild(img);
  }
  $("historique").appendChild(li);
  $("historique").scrollTop = $("historique").scrollHeight;   // la liste défile quand il y a beaucoup de clics

  if (d <= RAYON_EXACT_KM) {
    finDeManche(clics.length === 1 ? "Trouvée au premier essai !" : "Trouvée en " + clics.length + " essais !");
  } else if (clics.length >= config.clics) {
    if (d <= RAYON_TROUVE_KM && !quasi) quasi = clics.length;
    finDeManche(quasi ? messageQuasi() : "Plus d'essais.");
  } else {
    montrerGeoRepere(clics.length);
    if (config.jour) offrirIndice(COUPS_DE_POUCE[clics.length]);
    if (d <= RAYON_TROUVE_KM && !quasi) {
      quasi = clics.length;
      montrerQuasi();
    } else $("quasi").hidden = true;
    afficherBoutonsIndices(); // la boussole devient disponible après le 1er clic
  }

  majScores();
}

// ---------- sur téléphone : on pose un repère, on l'ajuste, puis « Valider » ----------
let visee = null;           // le repère posé, pas encore joué
function viser(position) {
  if (fermerPanneaux() || mancheTerminee || !$("quasi").hidden) return;   // toucher la carte ferme d'abord ce qui est ouvert
  if (visee) visee.setLatLng(position);
  else {
    const aide = manche === 1 && !clics.length ? "<span>Touchez ailleurs pour déplacer</span>" : "";
    visee = L.marker(position, { draggable: true, keyboard: false, zIndexOffset: 200000,
      icon: L.divIcon({ className: "visee", html: "<i></i>" + aide, iconSize: [44, 44] }) }).addTo(coucheJeu);
  }
  $("btnValider").disabled = false;
}
function oublierVisee() {
  if (visee) coucheJeu.removeLayer(visee);
  visee = null;
  $("btnValider").disabled = true;
}
$("btnValider").addEventListener("click", () => {
  if (!visee) return;
  const { lat, lng } = visee.getLatLng();
  cliquer(lat, lng);
});
$("btnReperes").addEventListener("click", () => rangerPanneau(false));

// ---------- (quasi-)trouvée : s'arrêter ou chercher l'emplacement exact ? ----------
// Le bonus de rapidité est acquis : continuer ne fait jamais perdre de points.
function montrerQuasi() {
  ouvrirPanneau("");
  rangerPanneau(false);
  $("quasiPoints").textContent = formatPts(pointsManche() + bonusAuClic(quasi)) + " points";
  $("quasi").hidden = false;
  if (surTelephone() && !reprise) {          // le panneau est en bas : on remonte l'endroit joué
    const p = map.latLngToContainerPoint(clics[clics.length - 1]), taille = map.getSize();
    map.panBy([p.x - taille.x / 2, p.y - taille.y * 0.35]);
  }
}
function messageQuasi() { return "Trouvée à " + formatKm(meilleureDistance()) + " près !"; }
function terminerQuasi() {
  noter("terminer");
  finDeManche(messageQuasi());
}

function meilleureDistance() { return clics.length ? Math.min(...clics.map(c => c.d)) : Infinity; }
function trouvee() { return quasi > 0 || meilleureDistance() <= RAYON_EXACT_KM; }
// l'essai qui compte pour le bonus et pour le maximum de la commune du jour
function essaiTrouve() { return quasi || clics.length; }

// Une borne plantée sur la carte : le pied du poteau est à l'endroit cliqué
function poserBorne(lat, lon, html, hauteur) {
  return L.marker([lat, lon], {
    interactive: false, keyboard: false, zIndexOffset: hauteur,
    icon: L.divIcon({ className: "borne", html: "<div>" + html + "</div>", iconSize: [0, 0] })
  }).addTo(coucheJeu);
}

function phraseBoussole(i) {
  return "La commune est plus " + direction(clics[i].lat, clics[i].lon, cible[5], cible[6]) + ".";
}

// Pictogramme d'un clic : très proche, sinon comparaison avec le clic précédent (rien au premier)
function evolution(d, avant) {
  if (d < TRES_PROCHE_KM) return "tresProche";
  if (avant === undefined) return null;
  const rapport = d / avant;
  if (rapport <= RAPPORT_PROCHE) return "proche";
  if (rapport >= RAPPORT_NON) return "non";
  if (rapport >= RAPPORT_MOINS) return "moins";
  return "moyen";
}

// Commune pas trouvée : points selon la distance, 0 à partir de 50 km
function pointsDistance(d) {
  if (d <= RAYON_EXACT_KM) return POINTS_TROUVE;
  // de 450 m à 1 km : 999, puis 998
  if (d <= RAYON_TROUVE_KM) {
    const points = POINTS_TROUVE - (POINTS_TROUVE - POINTS_QUASI) * (d - RAYON_EXACT_KM) / (RAYON_TROUVE_KM - RAYON_EXACT_KM);
    return Math.min(POINTS_TROUVE - 1, Math.round(points));   // 1 000 points seulement avec l'emplacement exact
  }
  const reste = Math.max(0, (DISTANCE_ZERO_KM - d) / (DISTANCE_ZERO_KM - RAYON_TROUVE_KM));
  return Math.round(POINTS_QUASI * reste ** COURBE_POINTS);
}

// Points de la manche, sans le bonus : le clic le plus proche, moins ce qui a été payé
function pointsManche() {
  if (!clics.length) return 0;
  if (config.jour) {        // commune du jour : seule une commune trouvée rapporte
    if (!trouvee()) return 0;
    return Math.max(POINTS_MIN_JOUR, pointsPrecision() - coutIndices);
  }
  return Math.max(0, pointsPrecision() - coutIndices);
}

// La même chose, avant de retirer les indices
function pointsPrecision() {
  const points = pointsDistance(meilleureDistance());
  if (!config.jour) return points;
  return trouvee() ? Math.max(0, maximumAuClic(essaiTrouve()) - (POINTS_TROUVE - points)) : 0;
}

// Ce qu'on peut encore gagner si on trouve au prochain clic : part de 1 500, puis baisse
function pointsEnJeu() {
  const clic = quasi || clics.length + 1;
  return Math.max(config.jour ? POINTS_MIN_JOUR : 0, maximumAuClic(clic) - coutIndices) + bonusAuClic(clic);
}

// Points au maximum, sans le bonus, si la commune est trouvée à ce clic
function maximumAuClic(clic) {
  return config.jour ? PALIERS_JOUR.find(p => clic <= p[0])[1] : POINTS_TROUVE;
}
function bonusAuClic(clic) { return BONUS_RAPIDITE[config.jour ? MODES.standard.clics : config.clics][clic - 1] || 0; }

// le joueur s'arrête avant la fin : il garde son meilleur clic
function arreter() {
  if (mancheTerminee) return;
  if (quasi) { terminerQuasi(); return; }
  // une seule partie par jour : on demande confirmation
  if (config.jour && !reprise && !$("btnAbandon").dataset.sur) {
    $("btnAbandon").dataset.sur = "oui";
    $("texteAbandon").textContent = "Vraiment ? Cliquez encore pour confirmer";
    return;
  }
  noter("arret");
  finDeManche("Vous vous arrêtez là.");
}

// ---------- chronomètre (facultatif) ----------
function lancerChrono() {
  clearInterval(minuterie);
  $("blocChrono").hidden = !config.chrono;
  if (!config.chrono) return;
  preparerChrono();
  minuterie = setInterval(majChrono, 250);
}

function preparerChrono() {
  clearInterval(minuterie);
  $("blocChrono").hidden = false;
  finChrono = Date.now() + config.chrono * 1000;
  majChrono();
}

function majChrono() {
  const s = Math.max(0, Math.ceil((finChrono - Date.now()) / 1000));
  $("chronoTexte").textContent = surTelephone() ? chronoCourt(s) : Math.floor(s / 60) + "\u00a0min\u00a0" + String(s % 60).padStart(2, "0");
  $("blocChrono").classList.toggle("urgent", s <= SECONDES_URGENTES);
  if (s === 0 && !mancheTerminee) finDeManche(quasi ? messageQuasi() : "Temps écoulé.");
}

function finDeManche(message) {
  clearInterval(minuterie);
  oublierVisee();
  fermerPanneaux();
  $("quasi").hidden = true;
  const gagne = trouvee();
  const points = pointsManche();
  const bonus = gagne ? bonusAuClic(essaiTrouve()) : 0;
  if (clics.length && !gagne) message += " Votre essai le plus proche : " + formatKm(meilleureDistance()) + ".";
  rangerPanneau(false);
  mancheTerminee = true;
  resultats.push({ nom: cible[0] + " (" + cible[1] + ")", points, bonus });

  $("resultat").textContent = message + " " + cible[2] + " (" + cible[1] + "), " + cible[3] + ".";
  const auClavier = document.activeElement === $("btnAbandon");
  $("btnAbandon").hidden = true;
  montrerScoreManche(points, bonus);
  if (config.jour) montrerFinDuJour();
  else if (auClavier) $("btnSuivant").focus();

  // on montre où était la commune
  const vraie = [cible[5], cible[6]];
  if (clics.length && clics[clics.length - 1].d <= RAYON_EXACT_KM) coucheJeu.removeLayer(clics[clics.length - 1].borne);   // elle serait au même endroit
  poserBorne(vraie[0], vraie[1], '<span class="panonceau">C\'est</span><b class="ici">Ici</b>', 100000);

  // le bloc du score occupe la gauche de la carte : on cadre sur la place qui reste
  const bloc = $("finManche");
  const gauche = getComputedStyle(bloc).position === "absolute" ? bloc.offsetLeft + bloc.offsetWidth : 0;
  const marges = { paddingTopLeft: [gauche + 60, 130], paddingBottomRight: [70, 40], maxZoom: quasi ? 14 : 12 };
  if (surTelephone()) {                      // le score est en bas : on cadre au-dessus
    const carte = $("map").getBoundingClientRect(), cache = carte.bottom - bloc.getBoundingClientRect().top;
    marges.paddingTopLeft = [50, 100];
    marges.paddingBottomRight = [50, Math.max(20, Math.min(cache + 15, carte.height - 150))];
  }
  const dernier = clics[clics.length - 1];
  if (dernier) L.polyline([[dernier.lat, dernier.lon], vraie], { color: "#fff", dashArray: "6 6", weight: 2 }).addTo(coucheJeu);
  map.fitBounds(dernier ? [[dernier.lat, dernier.lon], vraie] : [vraie, vraie], marges);

  afficherBoutonsIndices();
  majFiches();
  majScores();
}

// ---------- écrans de fin ----------
// Le score de la manche reste affiché jusqu'au clic sur « Passer » (ou « Bilan » à la dernière)
function montrerScoreManche(points, bonus) {
  const precision = pointsPrecision();
  $("finTitre").textContent = config.jour ? "Votre score" : "Score commune " + manche;
  $("finPrecision").textContent = formatPts(precision);
  $("finIndices").textContent = "−" + formatPts(precision - points);
  $("ligneIndices").hidden = precision === points;
  $("finBonus").textContent = formatPts(bonus);

  const total = points + bonus;
  const [, image, commentaire] = PICTOS_SCORE.find(p => total >= p[0]);
  $("finPicto").src = image;
  $("finCommentaire").textContent = commentaire;
  $("victoire").hidden = meilleureDistance() > RAYON_EXACT_KM;
  $("victoirePoints").textContent = precision === POINTS_TROUVE ? formatPts(precision) + " points" : "";
  $("texteSuivant").textContent = manche < config.nbManches ? (surTelephone() ? "Commune suivante" : "Passer") : "Bilan";
  $("finManche").hidden = false;
  animerNombre($("finTotal"), total);
}

function montrerBilan() {
  $("finManche").hidden = true;
  ecrireMode($("bilanMode"));
  $("bilanLignes").innerHTML = "";
  for (const r of resultats) {
    const li = document.createElement("li"), nom = document.createElement("span"), pts = document.createElement("b");
    nom.textContent = r.nom;
    pts.textContent = formatPts(r.points + r.bonus) + " pts";
    li.append(nom, pts);
    $("bilanLignes").appendChild(li);
  }
  $("bilanTotal").textContent = formatPts(totalPartie());
  $("bilan").hidden = false;
  remplirPartage($("partageBilan"), texteBilan());
  $("btnRejouer").focus();
}

function totalPartie() { return resultats.reduce((t, r) => t + r.points + r.bonus, 0); }

function majScores() {
  const fini = resultats[manche - 1];
  $("titreManche").textContent = (mancheTerminee ? fini.points + fini.bonus : pointsEnJeu()) > 1
    ? (mancheTerminee ? "points gagnés" : "points en jeu") : (mancheTerminee ? "point gagné" : "point en jeu");
  $("scoreManche").textContent = formatPts(mancheTerminee ? fini.points + fini.bonus : pointsEnJeu());
  $("scoreTotal").textContent = formatPts(totalPartie());
  delete $("btnAbandon").dataset.sur;
  $("texteAbandon").textContent = quasi ? "Terminer avec " + formatPts(pointsManche() + bonusAuClic(quasi)) + " points"
    : config.jour || !clics.length ? "Aucun point, réponse affichée"
    : "Vous gardez " + formatPts(pointsManche()) + (pointsManche() > 1 ? " points" : " point");
  const reste = config.clics - clics.length;
  $("clicsRestants").textContent = config.jour ? (clics.length ? pluriel(clics.length, "essai") + ", sans limite" : "Essais sans limite")
    : mancheTerminee ? pluriel(clics.length, "essai") : pluriel(reste, "essai") + (reste > 1 ? " restants" : " restant");
  // sur téléphone : l'essai en cours sous le chrono, et le nombre de géo-repères arrivés
  $("essaisTelephone").textContent = config.jour ? (mancheTerminee ? pluriel(clics.length, "essai") : "Essai " + (clics.length + 1))
    : mancheTerminee ? "Total : " + formatPts(totalPartie()) : "Essai " + (clics.length + 1) + " sur " + config.clics;
  const arrives = $("reperes").querySelectorAll(".repere").length;
  $("pastille").textContent = arrives;
  $("pastille").hidden = !arrives;
}

// =====================================================================
// INDICES
// =====================================================================
function afficherBoutonsIndices() {
  const zone = $("indices");
  zone.innerHTML = "";

  for (const ind of INDICES) {
    if (ind.id === "region" && config.region) continue;                   // la région est déjà connue
    if (ind.id === "boussole" && config.boussole === "gratuite") continue; // déjà incluse
    const pris = indicesPris[ind.id];
    if (mancheTerminee && (!pris || config.jour)) continue;               // à la fin, on ne garde que les réponses

    // une fois pris, l'indice n'est plus un bouton : la réponse remplace le prix
    const tuile = document.createElement(pris ? "div" : "button");
    tuile.className = "indice" + (pris ? " pris" : " clic");
    tuile.dataset.indice = ind.id;
    const nom = document.createElement("b"), detail = document.createElement("span");
    nom.textContent = ind.nom;
    detail.textContent = pris ? reponseIndice(ind.id) + (pris === "offert" ? " (offert)" : "")
      : pasDeVoisine(ind) ? "Aucune" : ind.besoinClic && !clics.length ? "Après 1 essai" : "−" + ind.cout + " pts";
    tuile.append(nom, detail);

    if (pris) tuile.tabIndex = -1;
    else {
      tuile.disabled = pasDeVoisine(ind) || (ind.besoinClic && clics.length === 0);
      tuile.addEventListener("click", () => prendreIndice(ind));
    }
    zone.appendChild(tuile);
  }
  $("titreIndices").hidden = !zone.children.length;
}

// îles, et quelques communes sans contour connu : pas d'indice « voisines » à vendre
function pasDeVoisine(ind) {
  return ind.id === "voisines" && cible[7].length === 0;
}

function prendreIndice(ind) {
  if (mancheTerminee || indicesPris[ind.id]) return;
  indicesPris[ind.id] = true;
  coutIndices += ind.cout;
  nbIndicesPayes++;
  noter("indice", ind.id);
  ecrireIndice(ind.id, "");

  // la direction s'ajoute aussi à la ligne du dernier essai
  if (ind.id === "boussole") $("historique").lastChild.firstChild.textContent += " " + phraseBoussole(clics.length - 1);

  afficherBoutonsIndices();
  if (!reprise) document.querySelector(`[data-indice=${ind.id}]`).focus({ preventScroll: true });
  majScores();
}

// Lu à voix haute par les lecteurs d'écran (la réponse visible est dans la case de l'indice)
function ecrireIndice(id, prefixe) {
  const li = document.createElement("li");
  li.textContent = prefixe + INDICES.find(i => i.id === id).nom + " : " + reponseIndice(id);
  $("infosIndices").appendChild(li);
}

// Coup de pouce de la commune du jour : l'indice est donné, sauf si le joueur l'avait déjà payé
function offrirIndice(id) {
  if (!id || indicesPris[id]) return;
  indicesPris[id] = "offert";
  if (id === "boussole") $("historique").lastChild.firstChild.textContent += " " + phraseBoussole(clics.length - 1);
  ecrireIndice(id, "Coup de pouce offert. ");
}

function reponseIndice(id) {
  const [nom, dep, depNom, region, pop, lat, lon, voisines] = cible;

  if (id === "population") return pop.toLocaleString("fr-FR") + " hab.";
  if (id === "region") return region;
  if (id === "departement") return depNom + " (" + dep + ")";
  if (id === "boussole") return "Activée";
  if (id === "voisines") return voisines.slice(0, 3).join(", ");

  if (id === "ville") {
    // la plus proche à vol d'oiseau parmi les agglos de plus de 30 000 hab. de data.js
    let proche = null, dMin = Infinity;
    for (const v of villesReperes) {
      const d = distanceKm(lat, lon, v.lat, v.lon);
      if (d < dMin) { dMin = d; proche = v; }
    }
    // volontairement sans direction : avec la distance, c'est déjà un indice fort
    return "À " + formatKm(dMin) + " de " + proche.nom;
  }

  return "";
}

// =====================================================================
// GÉO-REPÈRES (un panneau sur la carte, qui se range ensuite dessous)
// =====================================================================
function montrerGeoRepere(numeroClic) {
  // aucun, un, ou parfois deux géo-repères prévus après ce clic
  CLICS_REPERES[config.jour ? MODES.standard.clics : config.clics][config.reperes].forEach((n, i) => { if (n === numeroClic) presenterRepere(reperesManche[i]); });
}

// Les places vides sous la carte, remplies au fil des essais
function preparerReperes() {
  $("reperes").innerHTML = "";
  const essais = CLICS_REPERES[config.jour ? MODES.standard.clics : config.clics][config.reperes];
  reperesManche.forEach((rep, i) => {
    const place = document.createElement("div");
    place.className = "place";
    // avec 2 géo-repères, on ne dit pas d'avance lesquels
    place.append(config.reperes === 2 ? "Géo-repère" : rep.court, " ", document.createElement("br"), "après l'essai " + essais[i]);
    $("reperes").appendChild(place);
  });
}

function presenterRepere(rep) {
  // sa couche s'affiche aussi, par-dessus les précédentes qui passent en retrait
  if (config.couches === "progressif") mettreDevant(rep.id);
  rangerPanneau(false);       // si le joueur clique vite, le panneau précédent se range aussitôt

  // la fiche prend tout de suite sa place sous la carte, mais reste invisible
  const fiche = creerFiche(rep, false);
  ajouterSurbrillance(fiche, rep);
  fiche.classList.add("en-attente");
  $("reperes").querySelector(".place").replaceWith(fiche);

  // le même contenu s'affiche en grand sur la carte
  const panneau = creerFiche(rep, true);
  panneau.classList.add("panneau");
  panneau.title = "Cliquez pour ranger";
  panneau.addEventListener("click", () => rangerPanneau(true));
  $("zoneCarte").appendChild(panneau);

  const minuteur = setTimeout(() => rangerPanneau(true), DUREE_PANNEAU_MS);
  panneauEnCours = { panneau, fiche, minuteur };
}

// Affiche une couche au premier plan ; les autres restent, plus discrètes
function mettreDevant(type) {
  couchesVisibles[type] = true;
  coucheDevant = type;
  afficherBoutonsCouches();
  majFiches();
  dessinerTout();
}

// La fiche d'un géo-repère, comme un panneau : complète sur la carte, courte en dessous
function creerFiche(rep, complete) {
  const { genre, intitule, image, nom, distance } = decrireRepere(rep);
  const div = document.createElement("div");
  div.className = "repere " + genre;
  div.innerHTML = `<div class="carte"><span class="picto"><img src="images/${image}.svg" alt=""></span>
    <div><span class="intitule"></span><b></b><span class="distance"></span></div></div>`;
  div.querySelector(".intitule").textContent = intitule;
  if (!complete) div.querySelector(".intitule").classList.add("lecture");
  div.querySelector("b").textContent = nom;
  div.querySelector(".distance").textContent = distance;
  return div;
}

// ---------- surbrillance de l'objet cité ----------
function nomRepere(rep) { return NOMS_REPERES[rep.id][cible[10][rep.colonne][0]]; }

function ajouterSurbrillance(fiche, rep) {
  const zone = document.createElement("div");
  zone.className = "actions";
  const btn = document.createElement("button"), centrer = document.createElement("button");
  centrer.textContent = "Centrer";
  zone.append(btn, centrer);
  fiche.prepend(zone);
  let payee = false;

  const estGratuite = () => payee || config.surbrillance !== "payante" || mancheTerminee;
  fiche.maj = () => {
    zone.hidden = config.surbrillance === "aucune" && !mancheTerminee;
    fiche.classList.toggle("devant", coucheDevant === rep.id);
    const active = !!surbrillances[rep.id];
    btn.textContent = active ? "Éteindre" : "Surbrillance" + (estGratuite() ? "" : ", −" + rep.cout + " pts");
    centrer.hidden = !active;
    fiche.classList.toggle("active", active);
  };
  btn.addEventListener("click", () => {
    if (surbrillances[rep.id]) delete surbrillances[rep.id];
    else {
      if (!estGratuite()) { coutIndices += rep.cout; nbIndicesPayes++; noter("surbrillance", rep.id); majScores(); }
      payee = true;
      surbrillances[rep.id] = nomRepere(rep);
    }
    fiche.maj();
    dessinerSurbrillances();
  });
  centrer.addEventListener("click", () => { ouvrirPanneau(""); centrerSur(rep.id, nomRepere(rep)); });
  // cliquer n'importe où sur la fiche : sa couche repasse devant, et s'allume si c'est gratuit
  const gratuite = config.surbrillance === "gratuite" || config.surbrillance === "auto";
  if (gratuite || config.couches === "progressif") {
    fiche.classList.add("cliquable");
    fiche.addEventListener("click", e => {
      if (e.target.closest("button")) return;
      if (config.couches === "progressif") mettreDevant(rep.id);
      if (gratuite) btn.click();
    });
  }
  fiche.allumer = () => btn.click();   // utilisé en reprenant la partie du jour
  fiche.dataset.type = rep.id;
  fiche.maj();
  if (config.surbrillance === "auto") btn.click();
}

// après la fin de la manche, la surbrillance devient gratuite pour tous
function majFiches() {
  for (const fiche of $("reperes").children) if (fiche.maj) fiche.maj();
}

function rangerPanneau(anime) {
  if (!panneauEnCours) return;
  const { panneau, fiche, minuteur } = panneauEnCours;
  panneauEnCours = null;
  clearTimeout(minuteur);

  const finir = () => { panneau.remove(); fiche.classList.remove("en-attente"); };
  if (!anime || matchMedia("(prefers-reduced-motion: reduce)").matches) { finir(); return; }

  // le panneau glisse de sa position sur la carte jusqu'à celle de la fiche
  // (sur téléphone, jusqu'au bouton « Géo-repères »)
  const arrivee = fiche.offsetParent ? fiche : $("btnReperes");
  const a = panneau.getBoundingClientRect(), b = arrivee.getBoundingClientRect();
  panneau.style.transformOrigin = "0 0";
  panneau.animate([
    { transform: "none" },
    { transform: `translate(${b.left - a.left}px, ${b.top - a.top}px) scale(${b.width / a.width}, ${b.height / a.height})` }
  ], { duration: 500, easing: "ease-in-out" }).onfinish = finir;
}

// Ce qui est écrit sur la fiche : genre (couleur du panneau), intitulé, image, nom et distance
function decrireRepere(rep) {
  const metres = cible[10][rep.colonne][1];
  const nom = nomRepere(rep);
  const distance = "à " + formatRepere(metres);

  if (rep.id === "eau") return { genre: "eau", intitule: "Cours d'eau le plus proche", image: "eau", nom, distance };

  if (rep.id === "route") {
    if (nom[0] === "A") return { genre: "autoroute", intitule: "Autoroute la plus proche", image: "autoroute", nom, distance };
    const intitule = nom[0] === "T" ? "Route territoriale la plus proche" : "Nationale la plus proche";
    return { genre: "nationale", intitule, image: "voiture", nom, distance };
  }
  if (rep.id === "village") {
    return { genre: "village", intitule: "« Plus beau village de France » le plus proche", image: "village", nom,
      distance: nom === cible[0] ? "c'est la commune cherchée !" : distance };
  }
  return { genre: "parc", intitule: "Parc naturel le plus proche", image: "parc", nom, distance: metres === 0 ? "commune du parc" : distance };
}

// kilomètres entiers, sauf sous 2 km : arrondi à 0,1 km
function formatRepere(metres) {
  if (metres < 50) return "moins de 100\u00a0m";
  if (metres < 1950) return (metres / 1000).toFixed(1).replace(".", ",") + "\u00a0km";
  return Math.round(metres / 1000) + "\u00a0km";
}

// =====================================================================
// OUTILS GÉO
// =====================================================================
function distanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371, rad = Math.PI / 180;
  const dLat = (lat2 - lat1) * rad, dLon = (lon2 - lon1) * rad;
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

// direction pour aller du point 1 au point 2 (« au nord-est », etc.)
function direction(lat1, lon1, lat2, lon2) {
  const rad = Math.PI / 180;
  const y = Math.sin((lon2 - lon1) * rad) * Math.cos(lat2 * rad);
  const x = Math.cos(lat1 * rad) * Math.sin(lat2 * rad) -
    Math.sin(lat1 * rad) * Math.cos(lat2 * rad) * Math.cos((lon2 - lon1) * rad);
  const cap = (Math.atan2(y, x) / rad + 360) % 360;
  const noms = ["au nord", "au nord-est", "à l'est", "au sud-est", "au sud", "au sud-ouest", "à l'ouest", "au nord-ouest"];
  return noms[Math.round(cap / 45) % 8];
}

function formatKm(d) {
  if (d < 0.995) return Math.round(d * 100) * 10 + " m";
  return d < 10 ? d.toFixed(1).replace(".", ",") + " km" : Math.round(d) + " km";
}
