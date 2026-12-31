// =====================================================================
// DEVINER LA VILLE
// Les villes sont dans data.js, les noms acceptés en plus dans alias.js,
// et ce qui sert aux deux jeux (chrono rouge, annonce, partage...) dans commun.js
// =====================================================================

// ---------- RÉGLAGES DE DIFFICULTÉ (faciles à modifier) ----------
// Catégories : Agglo_150 (grandes villes), Agglo_30 (intermédiaires), Agglo_15 (bourgs et petites villes), PB (banlieue)
const MODES = {
  express: { nom: "Express grandes villes", categories: ["Agglo_150"], mode: "qcm", chrono: 20, nbManches: 5,
    regles: ["Grandes villes", "5 villes de 20 secondes", "4 choix (QCM)"] },
  pro: { nom: "Pro des agglos", categories: ["Agglo_150", "Agglo_30"], mode: "classique", chrono: 60, nbManches: 5,
    regles: ["Villes grandes et moyennes", "5 villes de 1 minute", "Réponses ouvertes"] },
  etapes: { nom: "Le tour de France des villes et villages étapes", categories: ["Agglo_30", "Agglo_15"], mode: "qcm", chrono: 40, nbManches: 5,
    regles: ["Villes moyennes et petites", "5 villes de 40 secondes", "4 choix (QCM)"] }
};

const POINTS_DEPART = 1000;
const MALUS = [100, 150, 200];      // réponses ouvertes : 1re, 2e et 3e erreur ; la 4e termine la ville
const MALUS_QCM = 500;              // QCM : 1re erreur ; la 2e termine la ville
const PART_INDICE = 0.2;            // région, département : part des points en jeu
const PART_ZOOM = 0.1;              // chaque nouveau niveau de zoom
const PART_PAUSE = 0.1;             // la pause, une fois par ville
const NIVEAUX_ZOOM = [12, 14, 15];  // on commence au niveau du milieu
const NIVEAUX_ZOOM_BANLIEUE = [12, 15, 16];
const SECONDES_SUITE = 5;           // décompte avant la ville suivante ; un clic sur la flèche passe tout de suite
const DUREE_MILLE_POINTS_MS = 2800; // le panneau « 1 000 points » traverse l'écran

// Un emoji par ville dans le score partagé
const EMOJIS = [[1000, "🟩"], [750, "🟦"], [450, "🟨"], [1, "🟥"], [0, "⬛"]];

// ---------- la partie ----------
let config = {};
let map;
let villesRestantes = [];
let villeActuelle;
let manche = 1;
let resultats = [];                 // { nom, points } pour chaque ville jouée

// ---------- la ville en cours ----------
let score = 0;
let essais = 0;
let mancheTerminee = true;
let indicesPris = {};               // indices déjà achetés (on ne paie qu'une fois)
let zoomLevels = NIVEAUX_ZOOM;
let zoomIndex = 1;
let niveauxVus = [];
let finChrono = 0, tempsRestant = 0, minuterie = null;
let decompteSuite = null;

const regionsVoisines = {
  "Auvergne-Rhône-Alpes": ["Bourgogne-Franche-Comté", "Provence-Alpes-Côte d'Azur", "Nouvelle Aquitaine"],
  "Hauts-de-France": ["Grand Est", "Normandie", "Île-de-France"],
  "Grand Est": ["Hauts-de-France", "Bourgogne-Franche-Comté"],
  "Normandie": ["Bretagne", "Pays de la Loire", "Hauts-de-France"],
  "Bretagne": ["Pays de la Loire", "Normandie", "Centre-Val de Loire"],
  "Pays de la Loire": ["Centre-Val de Loire", "Bretagne", "Nouvelle Aquitaine"],
  "Nouvelle Aquitaine": ["Centre-Val de Loire", "Pays de la Loire", "Auvergne-Rhône-Alpes"],
  "Occitanie": ["Nouvelle Aquitaine", "Provence-Alpes-Côte d'Azur", "Auvergne-Rhône-Alpes"],
  "Provence-Alpes-Côte d'Azur": ["Occitanie", "Auvergne-Rhône-Alpes", "Corse"],
  "Corse": ["Provence-Alpes-Côte d'Azur", "Occitanie", "Auvergne-Rhône-Alpes"],
  "Centre-Val de Loire": ["Pays de la Loire", "Nouvelle Aquitaine", "Auvergne-Rhône-Alpes"],
  "Bourgogne-Franche-Comté": ["Grand Est", "Auvergne-Rhône-Alpes"],
  "Île-de-France": ["Centre-Val de Loire", "Hauts-de-France", "Normandie", "Grand Est", "Bourgogne-Franche-Comté"]
};

const NOMS_REGIONS = { "Nouvelle Aquitaine": "Nouvelle-Aquitaine", "DROM": "Outre-Mer" };
function nomRegion(region) { return NOMS_REGIONS[region] || region; }

const DEPARTEMENTS = {
  "01": "Ain", "02": "Aisne", "03": "Allier", "04": "Alpes-de-Haute-Provence", "05": "Hautes-Alpes", "06": "Alpes-Maritimes",
  "07": "Ardèche", "08": "Ardennes", "09": "Ariège", "10": "Aube", "11": "Aude", "12": "Aveyron",
  "13": "Bouches-du-Rhône", "14": "Calvados", "15": "Cantal", "16": "Charente", "17": "Charente-Maritime", "18": "Cher",
  "19": "Corrèze", "21": "Côte-d'Or", "22": "Côtes-d'Armor", "23": "Creuse", "24": "Dordogne", "25": "Doubs",
  "26": "Drôme", "27": "Eure", "28": "Eure-et-Loir", "29": "Finistère", "2A": "Corse-du-Sud", "2B": "Haute-Corse",
  "30": "Gard", "31": "Haute-Garonne", "32": "Gers", "33": "Gironde", "34": "Hérault", "35": "Ille-et-Vilaine",
  "36": "Indre", "37": "Indre-et-Loire", "38": "Isère", "39": "Jura", "40": "Landes", "41": "Loir-et-Cher",
  "42": "Loire", "43": "Haute-Loire", "44": "Loire-Atlantique", "45": "Loiret", "46": "Lot", "47": "Lot-et-Garonne",
  "48": "Lozère", "49": "Maine-et-Loire", "50": "Manche", "51": "Marne", "52": "Haute-Marne", "53": "Mayenne",
  "54": "Meurthe-et-Moselle", "55": "Meuse", "56": "Morbihan", "57": "Moselle", "58": "Nièvre", "59": "Nord",
  "60": "Oise", "61": "Orne", "62": "Pas-de-Calais", "63": "Puy-de-Dôme", "64": "Pyrénées-Atlantiques", "65": "Hautes-Pyrénées",
  "66": "Pyrénées-Orientales", "67": "Bas-Rhin", "68": "Haut-Rhin", "69": "Rhône", "70": "Haute-Saône", "71": "Saône-et-Loire",
  "72": "Sarthe", "73": "Savoie", "74": "Haute-Savoie", "75": "Paris", "76": "Seine-Maritime", "77": "Seine-et-Marne",
  "78": "Yvelines", "79": "Deux-Sèvres", "80": "Somme", "81": "Tarn", "82": "Tarn-et-Garonne", "83": "Var",
  "84": "Vaucluse", "85": "Vendée", "86": "Vienne", "87": "Haute-Vienne", "88": "Vosges", "89": "Yonne",
  "90": "Territoire de Belfort", "91": "Essonne", "92": "Hauts-de-Seine", "93": "Seine-Saint-Denis", "94": "Val-de-Marne", "95": "Val-d'Oise",
  "971": "Guadeloupe", "972": "Martinique", "973": "Guyane", "974": "La Réunion", "976": "Mayotte"
};
// Le statut écrit avec la réponse, pour l'outre-mer
const STATUTS = {
  "971": "département et région d'Outre-Mer", "972": "collectivité territoriale d'Outre-Mer", "973": "collectivité territoriale d'Outre-Mer",
  "974": "département et région d'Outre-Mer", "976": "département et région d'Outre-Mer"
};
// « Rhône (69), Auvergne-Rhône-Alpes » ou « Guyane, collectivité territoriale d'Outre-Mer »
function situer(ville) {
  const code = ville.departement, nom = DEPARTEMENTS[code];
  return STATUTS[code] ? nom + ", " + STATUTS[code] : nom + " (" + code + "), " + nomRegion(ville.region);
}

// =====================================================================
// CHOIX DU MODE
// =====================================================================
for (const btn of document.querySelectorAll("[data-mode]")) {
  btn.querySelector(".regles").innerHTML = MODES[btn.dataset.mode].regles.join("<br>");
  btn.addEventListener("click", () => lancerPartie(btn.dataset.mode));
}

$("btnPerso").addEventListener("click", () => {
  $("perso").hidden = !$("perso").hidden;
  $("btnPerso").setAttribute("aria-expanded", !$("perso").hidden);
  if (!$("perso").hidden) $("btnPerso").scrollIntoView({ block: "start" });
});

const CASES = { b1: "Agglo_150", a1: "Agglo_30", b2: "PB", a2: "Agglo_15" };

function lireReglages() {
  return {
    nom: "Personnalisé",
    categories: Object.keys(CASES).filter(id => $(id).checked).map(id => CASES[id]),
    mode: document.querySelector('input[name="mode"]:checked').value,
    chrono: parseInt($("selectChrono").value),
    nbManches: parseInt($("nbManches").value),
    region: $("regionSelect").value
  };
}

// La Corse, qui a peu de villes, se joue avec Provence-Alpes-Côte d'Azur
function regionsJouees(region) {
  return region === "Provence-Alpes-Côte d'Azur" ? [region, "Corse"] : [region];
}
function choisirVilles(c) {
  return villes.filter(v => c.categories.includes(v.population) && (!c.region || regionsJouees(c.region).includes(v.region)));
}

// Les nombres de villes impossibles sont grisés, et on dit pourquoi
function majNbVilles() {
  const c = lireReglages(), dispo = choisirVilles(c).length, choix = $("nbManches");
  for (const o of choix.options) o.disabled = Number(o.value) > dispo;
  const possibles = [...choix.options].filter(o => !o.disabled);
  if (choix.selectedOptions[0].disabled && possibles.length) choix.value = possibles[possibles.length - 1].value;

  // le panneau « Seulement 6 villes dans votre sélection »
  const peu = c.categories.length > 0 && possibles.length < choix.options.length;
  $("peuDeVilles").hidden = !peu;
  if (!peu) return;
  $("titrePeuDeVilles").textContent = (dispo ? "Seulement " + pluriel(dispo, "ville") : "Aucune ville") + " dans votre sélection";
  const toutCoche = choisirVilles({ ...c, categories: Object.values(CASES) }).length === dispo;   // rien à gagner avec les autres cases
  $("textePeuDeVilles").textContent = toutCoche
    ? "Vous pouvez choisir une autre région pour augmenter le nombre de villes en jeu."
    : "Vous pouvez sélectionner d'autres catégories d'agglomération pour augmenter le nombre de villes en jeu.";
}
$("perso").addEventListener("change", e => {
  // une région seule a peu de grandes villes : on ajoute les villes intermédiaires
  if (e.target === $("regionSelect") && e.target.value) $("b1").checked = $("a1").checked = true;
  majNbVilles();
});
$("btnLancerPerso").addEventListener("click", () => lancerPartie("perso"));
majNbVilles();

function refuser(titre, texte) {
  $("titreRefus").textContent = titre;
  $("texteRefus").textContent = texte;
  $("refus").showModal();
}

function montrerEcran(nom) {
  $("menu").hidden = nom !== "menu";
  $("jeu").hidden = nom !== "jeu";
  $("versModes").classList.toggle("ici", nom === "menu");
  document.body.classList.toggle("partie", nom === "jeu");   // sur téléphone, le jeu remplit l'écran
  ouvrirPanneau("");
  scrollTo(0, 0);
}
function partieEnCours() { return !$("jeu").hidden && $("bilan").hidden; }
function versModes() {
  if (!$("menu").hidden) { scrollTo(0, 0); return; }
  demander(() => transition(quitterPartie));
}
function quitterPartie() {
  clearInterval(minuterie);
  clearInterval(decompteSuite);
  mancheTerminee = true;
  montrerEcran("menu");
}
$("versModes").addEventListener("click", versModes);

// =====================================================================
// LANCER PARTIE
// =====================================================================
function lancerPartie(mode) {
  const c = mode === "perso" ? lireReglages() : { ...MODES[mode], region: "" };
  c.id = mode;
  if (!c.categories.length) { refuser("Choisir au moins une catégorie", "Cochez au moins une taille de villes pour lancer la partie."); return; }

  villesRestantes = choisirVilles(c);
  if (villesRestantes.length < c.nbManches) {
    refuser("Pas assez de villes", "Il faut au moins " + c.nbManches + " villes. Ajoutez une taille de villes, ou changez de région.");
    return;
  }
  config = c;
  if ($("jeu").hidden) transition(nouvellePartie);   // les panneaux passent, voir commun.js
  else nouvellePartie();                             // en rejouant, on est déjà sur le bon écran
}

function nouvellePartie() {
  montrerEcran("jeu");
  initMap();
  manche = 1;
  resultats = [];
  $("bilan").hidden = true;
  $("nomMode").textContent = config.nom + (config.region ? ", " + nomRegion(config.region) : "");
  nouvelleVille();
}

function initMap() {
  if (map) { map.invalidateSize(); return; }
  // la vue est fixe : on ne change de zoom qu'avec les boutons, qui coûtent des points
  map = L.map("map", {
    zoomControl: false, dragging: false, scrollWheelZoom: false, doubleClickZoom: false,
    touchZoom: false, boxZoom: false, keyboard: false
  });
  ajouterPhoto(map);   // voir commun.js
}

// =====================================================================
// VILLE
// =====================================================================
function nouvelleVille() {
  clearInterval(decompteSuite);
  score = POINTS_DEPART;
  essais = 0;
  mancheTerminee = false;
  indicesPris = {};
  $("answer").value = "";
  $("erreurs").innerHTML = "";
  $("annonces").textContent = "";
  $("finVille").hidden = true;
  $("btnAbandon").hidden = false;

  const index = Math.floor(Math.random() * villesRestantes.length);
  villeActuelle = villesRestantes.splice(index, 1)[0];

  zoomLevels = villeActuelle.population === "PB" ? NIVEAUX_ZOOM_BANLIEUE : NIVEAUX_ZOOM;
  zoomIndex = 1;
  niveauxVus = [zoomLevels[zoomIndex]];
  map.setView([villeActuelle.lat, villeActuelle.lon], zoomLevels[zoomIndex], { animate: false });

  const qcm = config.mode === "qcm";
  $("inputZone").hidden = qcm;
  $("qcmOptions").hidden = !qcm;
  if (qcm) afficherQCM();

  $("avancement").textContent = manche + "/" + config.nbManches;
  majScores();
  afficherEssais();
  afficherIndices();

  // un panneau annonce la partie avant la première ville
  if (manche === 1) {
    $("blocChrono").hidden = !config.chrono;
    if (config.chrono) preparerChrono();
    annoncerPartie(config.nom, reglesDuMode(), commencerVille, () => transition(quitterPartie));
  } else commencerVille();
}
function commencerVille() {
  lancerChrono();
  if (config.mode === "classique") ecrireReponse();
}
// Le curseur va dans la réponse ; sur téléphone, non : le clavier cacherait la photo
function ecrireReponse() { if (!surTelephone()) $("answer").focus({ preventScroll: true }); }
function reglesDuMode() {
  if (config.regles) return config.regles;
  const regles = [pluriel(config.nbManches, "ville") + " " + texteChrono(config.chrono), config.mode === "qcm" ? "4 choix (QCM)" : "Réponses ouvertes"];
  if (config.region) regles.unshift("Région : " + nomRegion(config.region));
  return regles;
}

// =====================================================================
// RÉPONSES OUVERTES
// =====================================================================
function normaliser(t) {
  return t.toLowerCase()
    .normalize("NFD")
    .replace(/œ/g, "oe")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/-/g, " ")
    .replace(/['’]/g, "")
    .replace(/\bst\b/g, "saint")
    .replace(/\bste\b/g, "sainte")
    .replace(/\s+/g, " ")
    .trim();
}

// =====================
// VALIDATION AVANCÉE
// =====================
function estBonneReponse(input, ville) {
  let inputNorm = normaliser(input);
  let nomNorm = normaliser(ville.nom);

  if (inputNorm === nomNorm) return true;

  let aliases = aliasVilles[ville.nom] || [];

  for (let a of aliases) {
    if (inputNorm === normaliser(a)) return true;
  }

  return false;
}

function verifier() {
  if (mancheTerminee) return;
  const reponse = $("answer").value.trim();
  if (!reponse) return;                       // un champ vide ne coûte rien
  if (estBonneReponse(reponse, villeActuelle)) { finDeManche(true); return; }

  essais++;
  ajouterErreur(reponse);
  $("answer").value = "";
  if (essais > MALUS.length) { finDeManche(false, "Plus d'essais"); return; }

  score = Math.max(0, score - MALUS[essais - 1]);
  $("inputZone").classList.remove("rate");
  void $("inputZone").offsetWidth;            // relance la petite secousse
  $("inputZone").classList.add("rate");
  apresErreur(reponse);
}
$("inputZone").addEventListener("submit", e => { e.preventDefault(); verifier(); });

function apresErreur(reponse) {
  majScores();
  afficherEssais();
  afficherIndices();
  $("annonces").textContent = "Ce n'est pas " + reponse + ". " + $("essais").textContent + ".";
}

// La mauvaise réponse reste affichée, en panneau de sortie de ville
function ajouterErreur(nom) {
  const li = document.createElement("li"), plaque = document.createElement("span");
  plaque.className = "plaque barre";
  plaque.textContent = nom;
  li.appendChild(plaque);
  $("erreurs").appendChild(li);
}

function afficherEssais() {
  const reste = (config.mode === "qcm" ? 2 : MALUS.length + 1) - essais;
  $("essais").textContent = mancheTerminee ? pluriel(Math.max(1, essais), "essai") : pluriel(reste, "essai") + (reste > 1 ? " restants" : " restant");
  $("numeroEssai").firstElementChild.hidden = essais === 0;
  $("numeroEssai").lastElementChild.textContent = essais === 0 ? "Premier essai" : "Essai n° " + (essais + 1);
  $("essaisTelephone").textContent = mancheTerminee ? "Total : " + formatPts(totalPartie()) : "Essai " + (essais + 1) + " sur " + (essais + reste);
  $("barre").hidden = mancheTerminee;
}

// =====================================================================
// QCM
// =====================================================================
function afficherQCM() {
  const zone = $("qcmOptions");
  zone.innerHTML = "";
  for (const nom of genererQCM(villeActuelle)) {
    const btn = document.createElement("button");
    btn.className = "plaque";
    btn.textContent = nom;
    btn.addEventListener("click", () => choisirQCM(nom, btn));
    zone.appendChild(btn);
  }
}

function choisirQCM(reponse, btn) {
  if (mancheTerminee) return;
  if (reponse === villeActuelle.nom) { finDeManche(true); return; }

  essais++;
  ajouterErreur(reponse);
  if (essais >= 2) { finDeManche(false, "Mauvaise réponse"); return; }

  score = Math.max(0, score - MALUS_QCM);
  btn.disabled = true;                        // on ne peut pas recliquer la même mauvaise réponse
  btn.classList.add("barre");
  apresErreur(reponse);
}

// Quatre noms : le bon et trois villes qui lui ressemblent (même région ou région voisine, taille proche)
const TRES_GRANDES = [50, 42, 41, 34], GRANDES = [33, 32, 31];
function genererQCM(bonne) {
  const tranche = parseInt(bonne.tranche_detaillee);
  const autres = villes.filter(v => v.nom !== bonne.nom);
  const ecart = v => Math.abs(parseInt(v.tranche_detaillee) - tranche);
  const voisins = regionsVoisines[bonne.region] || [];
  const metropole = autres.filter(v => v.region !== "DROM" && v.population !== "PB");
  let essaisDeTirage;

  if (config.region) {
    // une seule région : les mauvaises réponses en viennent aussi, sinon elles seraient trop faciles à écarter
    const ici = autres.filter(v => regionsJouees(config.region).includes(v.region));
    const memeType = ici.filter(v => (v.population === "PB") === (bonne.population === "PB"));
    essaisDeTirage = [memeType.filter(v => ecart(v) <= 1), memeType.filter(v => ecart(v) <= 2), memeType, ici];

  } else if (bonne.region === "DROM") {
    essaisDeTirage = [autres.filter(v => v.region === "DROM")];

  } else if (bonne.population === "PB") {
    essaisDeTirage = [autres.filter(v => v.population === "PB")];

  } else if ([...TRES_GRANDES, ...GRANDES].includes(tranche)) {
    const groupe = TRES_GRANDES.includes(tranche) ? TRES_GRANDES : GRANDES;
    const semblables = metropole.filter(v => groupe.includes(parseInt(v.tranche_detaillee)));
    essaisDeTirage = [semblables.filter(v => v.region === bonne.region), semblables.filter(v => voisins.includes(v.region)), semblables];

  } else {
    // une fois sur deux, les mauvaises réponses viennent d'une région voisine
    const regionCible = Math.random() < 0.5 || !voisins.length ? bonne.region : voisins[Math.floor(Math.random() * voisins.length)];
    const alentours = metropole.filter(v => v.region === bonne.region || voisins.includes(v.region));
    essaisDeTirage = [metropole.filter(v => v.region === regionCible && ecart(v) <= 1), alentours.filter(v => ecart(v) <= 2), alentours];
  }

  const candidats = [...new Set((essaisDeTirage.find(l => l.length >= 3) || metropole).map(v => v.nom))];
  return melanger([bonne.nom, ...melanger(candidats).slice(0, 3)]);
}

function melanger(liste) {
  for (let i = liste.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [liste[i], liste[j]] = [liste[j], liste[i]];
  }
  return liste;
}

// =====================================================================
// INDICES : région, département, zoom et pause
// =====================================================================
function coutPart(part) { return score - Math.round(score * (1 - part)); }

function afficherIndices() {
  const zone = $("indices");
  zone.innerHTML = "";
  const tuile = (id, nom, detail, action, { pris = false, bloque = false } = {}) => {
    if (mancheTerminee) return null;                    // à la fin, la réponse dit tout
    const t = document.createElement(pris ? "div" : "button");
    t.className = "indice" + (pris ? " pris" : " clic");
    t.dataset.indice = id;
    const texte = document.createElement("span"), b = document.createElement("b");
    b.textContent = nom;
    texte.append(b, detail);
    t.appendChild(texte);
    if (!pris) { t.disabled = bloque; t.addEventListener("click", action); }
    zone.appendChild(t);
    return t;
  };
  const prix = part => "−" + coutPart(part) + " pts";

  // en QCM, la région et le département donneraient presque la réponse
  if (config.mode === "classique") {
    if (!config.region) tuile("region", "Région", indicesPris.region ? nomRegion(villeActuelle.region) : prix(PART_INDICE), () => prendreIndice("region"), { pris: indicesPris.region });
    tuile("departement", "Département", indicesPris.departement ? DEPARTEMENTS[villeActuelle.departement] : prix(PART_INDICE), () => prendreIndice("departement"), { pris: indicesPris.departement });
  }

  for (const [id, nom, pas] of [["zoomPlus", "Zoom avant", 1], ["zoomMoins", "Zoom arrière", -1]]) {
    const niveau = zoomLevels[zoomIndex + pas];
    tuile(id, nom, !niveau ? "Au maximum" : niveauxVus.includes(niveau) ? "Déjà payé" : prix(PART_ZOOM), () => appliquerZoom(zoomIndex + pas, id), { bloque: !niveau });
  }

  if (config.chrono) {
    const t = tuile("pause", "Pause", indicesPris.pause ? "Déjà prise pour cette ville" : prix(PART_PAUSE), mettreEnPause, { bloque: indicesPris.pause });
    if (t) {
      t.classList.add("pause");
      const img = document.createElement("img");
      img.src = "images/pause.svg";
      img.alt = "";
      t.prepend(img);
    }
  }
  $("titreIndices").hidden = !zone.children.length;
}

function prendreIndice(type) {
  if (mancheTerminee || indicesPris[type]) return;
  indicesPris[type] = true;
  score -= coutPart(PART_INDICE);
  majScores();
  afficherIndices();
  $("annonces").textContent = type === "region" ? "Région : " + nomRegion(villeActuelle.region) : "Département : " + DEPARTEMENTS[villeActuelle.departement];
  ecrireReponse();
}

function appliquerZoom(nouvelIndex, id) {
  if (mancheTerminee || !zoomLevels[nouvelIndex]) return;
  zoomIndex = nouvelIndex;
  const niveau = zoomLevels[zoomIndex];
  map.setView([villeActuelle.lat, villeActuelle.lon], niveau);
  ouvrirPanneau("");                 // sur téléphone, on dégage la photo
  // on ne paie que les nouveaux niveaux
  if (!niveauxVus.includes(niveau)) {
    niveauxVus.push(niveau);
    score -= coutPart(PART_ZOOM);
    majScores();
  }
  afficherIndices();
  const btn = document.querySelector(`[data-indice=${id}]`);
  if (!btn.disabled && !surTelephone()) btn.focus({ preventScroll: true });
}

function mettreEnPause() {
  if (mancheTerminee || indicesPris.pause) return;
  indicesPris.pause = true;
  score -= coutPart(PART_PAUSE);
  clearInterval(minuterie);
  tempsRestant = Math.max(0, finChrono - Date.now());
  document.body.classList.add("en-pause");
  majScores();
  afficherIndices();
  ouvrirPanneau("");
  $("pause").showModal();
}
$("btnReprendre").addEventListener("click", () => $("pause").close());
$("pause").addEventListener("close", () => {
  document.body.classList.remove("en-pause");
  if (mancheTerminee) return;
  finChrono = Date.now() + tempsRestant;
  minuterie = setInterval(majChrono, 200);
  if (config.mode === "classique") ecrireReponse();
});

// =====================================================================
// CHRONO
// =====================================================================
function preparerChrono() {
  clearInterval(minuterie);
  $("blocChrono").hidden = !config.chrono;
  finChrono = Date.now() + config.chrono * 1000;
  if (config.chrono) majChrono();
}
function lancerChrono() {
  preparerChrono();
  if (config.chrono) minuterie = setInterval(majChrono, 200);
}
function majChrono() {
  const s = Math.max(0, Math.ceil((finChrono - Date.now()) / 1000));
  $("chronoTexte").textContent = surTelephone() ? chronoCourt(s) : s >= 60 ? Math.floor(s / 60) + " min " + String(s % 60).padStart(2, "0") : s + " s";
  $("blocChrono").classList.toggle("urgent", s <= SECONDES_URGENTES);
  if (s <= 0 && !mancheTerminee) finDeManche(false, "Temps écoulé");
}

// =====================================================================
// FIN D'UNE VILLE
// =====================================================================
function abandon() { if (!mancheTerminee) finDeManche(false, "Vous vous arrêtez là"); }
$("btnAbandon").addEventListener("click", abandon);

function finDeManche(gagne, message) {
  clearInterval(minuterie);
  ouvrirPanneau("");
  mancheTerminee = true;
  if (gagne) essais++;
  else score = 0;
  resultats.push({ nom: villeActuelle.nom + " (" + villeActuelle.departement + ")", points: score });

  if (gagne && config.chrono) {
    const secondes = Math.max(1, config.chrono - Math.floor(Math.max(0, finChrono - Date.now()) / 1000));
    message = "Trouvée en " + pluriel(secondes, "seconde");
  }
  $("inputZone").hidden = $("qcmOptions").hidden = true;
  $("btnAbandon").hidden = true;
  $("finVerdict").textContent = gagne ? "Exact" : "En fait";
  $("finVerdict").className = "panonceau " + (gagne ? "exact" : "enfait");
  $("finNom").textContent = villeActuelle.nom;
  $("finTitre").textContent = message || "Bonne réponse !";
  $("finDetail").textContent = situer(villeActuelle);
  $("texteSuivant").textContent = manche < config.nbManches ? "Ville suivante" : "Bilan";
  $("finVille").hidden = false;
  $("annonces").textContent = $("finVerdict").textContent + " : " + villeActuelle.nom + ". " + $("finTitre").textContent + ". " + formatPts(score) + " points.";
  majScores();
  afficherEssais();
  afficherIndices();
  if (score === POINTS_DEPART) feterMillePoints();

  // la flèche décompte, puis passe à la suite toute seule
  let reste = SECONDES_SUITE;
  $("resteSuivant").textContent = reste;
  decompteSuite = setInterval(() => {
    if (document.querySelector("dialog[open]")) return;   // une fenêtre est ouverte : on attend
    $("resteSuivant").textContent = --reste;
    if (reste <= 0) villeSuivante();
  }, 1000);
  $("btnSuivant").focus({ preventScroll: true });
}

function villeSuivante() {
  clearInterval(decompteSuite);
  if (!mancheTerminee || !$("bilan").hidden) return;
  if (manche < config.nbManches) { manche++; nouvelleVille(); }
  else montrerBilan();
}
$("btnSuivant").addEventListener("click", villeSuivante);

// 1 000 points ! Le panneau arrive en roulant, freine, se dandine, puis repart
function feterMillePoints() {
  const panneau = $("millePoints");
  panneau.getAnimations().forEach(a => a.cancel());
  panneau.hidden = false;
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const etapes = calme ? [{ opacity: 1 }, { opacity: 1 }] : [
    { transform: "translateX(-75vw) rotate(-400deg)", easing: "cubic-bezier(.1,.7,.4,1)" },
    { transform: "translateX(0) rotate(14deg) scale(1.1)", offset: 0.32 },
    { transform: "rotate(-12deg) scale(1.15)", offset: 0.42 },
    { transform: "rotate(10deg) scale(1.15)", offset: 0.51 },
    { transform: "rotate(-7deg) scale(1.1)", offset: 0.6 },
    { transform: "translateX(-5vw) rotate(-14deg)", offset: 0.72, easing: "cubic-bezier(.6,0,1,.6)" },
    { transform: "translateX(75vw) rotate(380deg)" }
  ];
  panneau.animate(etapes, { duration: DUREE_MILLE_POINTS_MS }).onfinish = () => { panneau.hidden = true; };
}

// =====================================================================
// SCORES ET BILAN
// =====================================================================
function totalPartie() { return resultats.reduce((t, r) => t + r.points, 0); }

function majScores() {
  $("score").textContent = formatPts(score);
  $("titreScore").textContent = (score > 1 ? "points " : "point ") + (mancheTerminee ? "gagné" + (score > 1 ? "s" : "") : "en jeu");
  $("scoreTotal").textContent = formatPts(totalPartie());
}

function montrerBilan() {
  $("bilanMode").textContent = $("nomMode").textContent;
  $("bilanLignes").innerHTML = "";
  for (const r of resultats) {
    const li = document.createElement("li"), nom = document.createElement("span"), pts = document.createElement("b");
    nom.textContent = r.nom;
    pts.textContent = formatPts(r.points) + " pts";
    li.append(nom, pts);
    $("bilanLignes").appendChild(li);
  }
  $("bilan").hidden = false;
  animerNombre($("bilanTotal"), totalPartie());
  remplirPartage($("partageBilan"), texteBilan());
  $("btnRejouer").focus({ preventScroll: true });
}

function texteBilan() {
  return "Quelle est donc cette ville ? " + $("nomMode").textContent
    + "\n" + formatPts(totalPartie()) + " points en " + pluriel(resultats.length, "ville")
    + "\n" + resultats.map(r => EMOJIS.find(e => r.points >= e[0])[1]).join("");
}
$("btnRejouer").addEventListener("click", () => lancerPartie(config.id));
$("btnMenu").addEventListener("click", versModes);

montrerEcran("menu");
