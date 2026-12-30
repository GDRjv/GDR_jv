// =====================================================================
// COUCHES ET LIBELLÉS POSÉS SUR LA PHOTO
// Cours d'eau, routes, parcs et villages (couches QGIS), et noms des communes.
// Les réglages (zooms, longueurs, couleurs) sont en haut de jeu.js.
//
// Trois précisions de tracé, chargées seulement quand il le faut :
//   traces/loin.js (500 m), traces/moyen.js (100 m), traces/eau-12.js etc. (tracé d'origine)
// =====================================================================

let coucheLimites, coucheReseaux, coucheSurbrillance, coucheVilles;
let couchesVisibles = {};      // { eau: true, route: false... }
let surbrillances = {};        // { eau: "la Loue (affluent du Doubs)"... }

const niveaux = {};            // niveaux.moyen.eau["la Loue..."] = lignes compactées
const traces = {};             // tracés précis déjà chargés : traces["eau/la Loue..."]
const decodees = {};           // lignes déjà converties en coordonnées
const scriptsDemandes = {};

// ---------- chargement à la demande ----------
// On ajoute une balise <script> : ça marche aussi quand le jeu est ouvert sans serveur.
function chargerScript(fichier, ensuite) {
  if (scriptsDemandes[fichier]) return;
  scriptsDemandes[fichier] = true;
  const s = document.createElement("script");
  s.src = fichier;
  if (ensuite) s.onload = ensuite;
  s.onerror = () => { scriptsDemandes[fichier] = false; };   // on pourra réessayer
  document.head.appendChild(s);
}

// ces deux fonctions sont appelées par les fichiers du dossier « traces »
function recevoirNiveau(nom, contenu) { niveaux[nom] = contenu; redessinerBientot(); }
function recevoirTrace(type, nom, lignes) { traces[type + "/" + nom] = lignes; redessinerBientot(); }

let attenteDessin = null;
function redessinerBientot() {
  clearTimeout(attenteDessin);
  attenteDessin = setTimeout(() => { if (map) dessinerTout(); }, 60);
}

// ---------- décodage (format « polyline » de Google, 5 décimales) ----------
function decoder(texte) {
  const points = [];
  let i = 0, lat = 0, lon = 0;
  const lire = () => {
    let resultat = 0, decalage = 0, b;
    do { b = texte.charCodeAt(i++) - 63; resultat |= (b & 31) << decalage; decalage += 5; } while (b >= 32);
    return resultat & 1 ? ~(resultat >> 1) : resultat >> 1;
  };
  while (i < texte.length) { lat += lire(); lon += lire(); points.push([lat / 1e5, lon / 1e5]); }
  return points;
}

// Lignes d'un objet, à la précision adaptée au zoom. En attendant un fichier, on prend moins précis.
function lignesDe(type, nom, zoom) {
  let source = "loin", brut = niveaux.loin && niveaux.loin[type][nom];
  if (zoom >= ZOOM_MOYEN) {
    if (niveaux.moyen) { source = "moyen"; brut = niveaux.moyen[type][nom]; }
    else chargerScript("traces/moyen.js");
  }
  if (zoom >= ZOOM_PRES) {
    const cle = type + "/" + nom;
    if (traces[cle]) { source = "pres"; brut = traces[cle]; }
    else chargerScript("traces/" + type + "-" + OBJETS[type][nom].n + ".js");
  }
  if (!brut) return null;
  const cle = source + "/" + type + "/" + nom;
  if (!decodees[cle]) {
    decodees[cle] = brut.map(t => {
      const points = decoder(t);
      return { points, cadre: L.latLngBounds(points) };
    });
  }
  return decodees[cle];
}

// ---------- mise en place ----------
function initReseaux() {
  // ordre de bas en haut : photo, réseaux, surbrillance, noms, puis les clics du joueur
  map.createPane("limites").style.zIndex = 320;
  map.createPane("reseaux").style.zIndex = 330;
  map.createPane("surbrillance").style.zIndex = 340;
  map.createPane("villes").style.zIndex = 350;
  for (const p of ["limites", "reseaux", "surbrillance", "villes"]) map.getPane(p).style.pointerEvents = "none";

  coucheLimites = L.layerGroup().addTo(map);
  coucheReseaux = L.layerGroup().addTo(map);
  coucheSurbrillance = L.layerGroup().addTo(map);
  coucheVilles = L.layerGroup().addTo(map);
  coucheLimites.trait = L.canvas({ pane: "limites", padding: 0.2 });
  coucheReseaux.trait = L.canvas({ pane: "reseaux", padding: 0.2 });
  coucheSurbrillance.trait = L.canvas({ pane: "surbrillance", padding: 0.2 });

  map.on("moveend", dessinerTout);
}

function dessinerTout() {
  $("couches").classList.toggle("loin", config.libelles === "tous" && map.getZoom() < ZOOM_VILLAGES);
  dessinerLimites();
  dessinerReseaux();
  dessinerSurbrillances();
  ecrireLibelles();
}

// ---------- limites de région (traces/regions.js, puis regions-pres.js en zoomant) ----------
function recevoirLimitesPrecises(contenu) { LIMITES_REGIONS.pres = contenu; redessinerBientot(); }

function dessinerLimites() {
  coucheLimites.clearLayers();
  if (!config.limites) return;
  const zoom = map.getZoom(), vue = map.getBounds().pad(0.2);
  let niveau = zoom >= ZOOM_MOYEN ? "moyen" : "loin";
  if (zoom >= ZOOM_PRES) {
    if (LIMITES_REGIONS.pres) niveau = "pres";
    else chargerScript("traces/regions-pres.js");
  }
  LIMITES_REGIONS[niveau].forEach(([a, b, textes], n) => {
    const cle = "limite/" + niveau + "/" + n;
    if (!decodees[cle]) decodees[cle] = textes.map(t => {
      const points = decoder(t);
      return { points, cadre: L.latLngBounds(points) };
    });
    const lignes = decodees[cle].filter(l => vue.intersects(l.cadre)).map(l => l.points);
    if (!lignes.length) return;
    // en jouant dans une région, son contour est plus marqué que les autres limites
    const choisie = config.region && (a === config.region || b === config.region);
    const commun = { renderer: coucheLimites.trait, interactive: false };
    const largeur = choisie || a === "France" ? 3 : 1.5;   // « France » = frontières terrestres
    L.polyline(lignes, { ...commun, color: "#000", weight: largeur + 2, opacity: 0.35 }).addTo(coucheLimites);
    L.polyline(lignes, { ...commun, color: "#fff", weight: largeur, opacity: 0.9, dashArray: "10 5 2 5" }).addTo(coucheLimites);
  });
}

// ---------- quels objets, à quel zoom ? ----------
function objetVisible(type, objet, zoom) {
  if (type === "eau") return zoom >= ZOOM_MOYEN || objet.km > EAU_KM_LOIN;
  if (type === "route") {
    if (zoom >= ZOOM_PRES) return true;
    return objet.km > ROUTE_KM && (zoom >= ZOOM_MOYEN || objet.ch === 2);
  }
  if (type === "village" && config.libelles === "tous") return zoom >= ZOOM_VILLAGES;
  return true; // parcs, et villages des autres fonds : toujours
}

function etiquetteVisible(type, objet, zoom) {
  if (type === "parc") return zoom >= ZOOM_NOM_PARC;
  if (type === "village") return zoom >= ZOOM_NOM_VILLAGE;
  if (zoom >= ZOOM_PRES) return true;
  return zoom >= ZOOM_MOYEN && objet.km > (type === "eau" ? EAU_KM_ETIQUETTE : ROUTE_KM_ETIQUETTE);
}

// lignes de l'objet qui passent dans la zone affichée
function lignesVisibles(type, nom, zoom, vue) {
  // de près : on regarde d'abord avec le tracé simplifié, pour ne charger que les objets de la zone affichée
  if (zoom >= ZOOM_PRES) {
    const simple = lignesDe(type, nom, ZOOM_MOYEN);
    if (!simple || !simple.some(l => vue.pad(0.1).intersects(l.cadre))) return [];
  }
  const lignes = lignesDe(type, nom, zoom);
  return lignes ? lignes.filter(l => vue.intersects(l.cadre)) : [];
}

// une couche est en retrait quand une autre est au premier plan
function enRetrait(type) { return !!coucheDevant && couchesVisibles[coucheDevant] && type !== coucheDevant; }

// ---------- dessin ----------
function dessinerReseaux() {
  coucheReseaux.clearLayers();
  const zoom = map.getZoom(), vue = map.getBounds().pad(0.2);
  // la couche au premier plan est dessinée en dernier
  const ordre = ["parc", "eau", "route", "village"].sort((a, b) => (a === coucheDevant) - (b === coucheDevant));
  for (const type of ordre) {
    if (!couchesVisibles[type]) continue;
    for (const nom in OBJETS[type]) {
      if (objetVisible(type, OBJETS[type][nom], zoom)) tracer(type, nom, zoom, vue, coucheReseaux, false);
    }
  }
}

function dessinerSurbrillances() {
  coucheSurbrillance.clearLayers();
  const zoom = map.getZoom(), vue = map.getBounds().pad(0.2);
  for (const type in surbrillances) tracer(type, surbrillances[type], zoom, vue, coucheSurbrillance, true);
}

function tracer(type, nom, zoom, vue, couche, fort) {
  const style = STYLES[type];
  const retrait = !fort && enRetrait(type);

  if (type === "village") {
    const c = OBJETS.village[nom].c;
    if (!vue.contains(c)) return;
    L.marker(c, {
      pane: "surbrillance", interactive: false, keyboard: false,
      icon: L.divIcon({ className: fort ? "etoile forte" : zoom < ZOOM_MOYEN || retrait ? "etoile petite" : "etoile", html: "★", iconSize: [0, 0] })
    }).addTo(couche);
    return;
  }

  const lignes = lignesVisibles(type, nom, zoom, vue).map(l => l.points);
  if (!lignes.length) return;
  const commun = { renderer: couche.trait, interactive: false, smoothFactor: zoom >= ZOOM_PRES ? 0.5 : 1 };
  const largeur = (zoom < ZOOM_MOYEN ? 1.5 : zoom < ZOOM_PRES ? 2 : 3) * (retrait ? RETRAIT_LARGEUR : 1);
  // de très près, le trait devient transparent pour laisser voir la vraie rivière ou la vraie route
  const opacite = (zoom >= 14 ? 0.55 : 0.95) * (retrait ? RETRAIT_OPACITE : 1);

  if (fort) L.polyline(lignes, { ...commun, color: "#fff", weight: largeur + 7, opacity: 0.75 }).addTo(couche);

  if (type === "parc") {
    L.polygon(lignes, {
      ...commun, color: style.trait, weight: fort ? largeur + 2 : largeur, opacity: opacite, dashArray: fort ? null : "7 6",
      fillColor: style.trait, fillOpacity: zoom >= ZOOM_PRES ? 0 : fort ? 0.25 : retrait ? 0.04 : 0.1
    }).addTo(couche);
    return;
  }
  // un liseré foncé, puis la couleur : le trait ressort sur les champs comme sur la forêt
  L.polyline(lignes, { ...commun, color: style.lisere, weight: largeur + (fort ? 4 : 2), opacity: opacite * 0.8 }).addTo(couche);
  L.polyline(lignes, { ...commun, color: style.trait, weight: largeur + (fort ? 2 : 0), opacity: opacite }).addTo(couche);
}

// ---------- libellés ----------
// Un seul système pour tous les noms, afin que deux étiquettes ne se chevauchent jamais.
function ecrireLibelles() {
  coucheVilles.clearLayers();
  if (config.libelles === "aucun") return;

  const zoom = map.getZoom(), vue = map.getBounds();
  const taille = map.getSize();
  // rectangles déjà occupés, en pixels : au départ, les boutons de zoom et ceux des couches
  const places = [{ g: 0, d: 50, h: 0, b: 80 }];
  const boutons = $("couches");
  if (boutons.children.length) places.push({ g: taille.x - boutons.offsetWidth - 16, d: taille.x, h: 0, b: boutons.offsetHeight + 16 });

  const poser = (position, texte, classe, centre) => {
    const p = map.latLngToContainerPoint(position);
    const largeur = texte.length * 8 + 14;
    const gauche = centre ? p.x - largeur / 2 : p.x - 6;
    const cadre = { g: gauche, d: gauche + largeur + (centre ? 0 : 8), h: p.y - 11, b: p.y + 11 };
    if (places.some(q => cadre.g < q.d && cadre.d > q.g && cadre.h < q.b && cadre.b > q.h)) return false;
    places.push(cadre);
    const span = document.createElement("span");
    span.textContent = texte;
    L.marker(position, {
      pane: "villes", interactive: false, keyboard: false,
      icon: L.divIcon({ className: classe, html: span, iconSize: [0, 0] })
    }).addTo(coucheVilles);
    return true;
  };

  const seuils = config.libelles === "tous" ? COMMUNES_PAR_ZOOM : VILLES_PAR_ZOOM;
  let popMin = Infinity;
  for (const [z, pop] of seuils) if (zoom >= z) popMin = pop;

  const communes = (liste, min, max) => {
    for (const [nom, pop, lat, lon, village] of liste) {
      if (pop < min) break;                              // liste triée par population décroissante
      if (pop >= max || !vue.contains([lat, lon])) continue;
      // un « plus beau village » porte déjà son nom à côté de son étoile
      if (village && couchesVisibles.village && zoom >= ZOOM_NOM_VILLAGE) continue;
      poser([lat, lon], nom, "ville", false);
    }
  };

  // 1. les grandes villes, 2. les objets des couches (les plus longs d'abord), 3. les autres communes
  communes(NOMS_VILLES, Math.max(popMin, 20000), Infinity);
  // la couche au premier plan écrit ses noms avant les autres
  const ordre = ["village", "parc", "route", "eau"].sort((a, b) => (b === coucheDevant) - (a === coucheDevant));
  for (const type of ordre) {
    if (!couchesVisibles[type]) continue;
    const noms = Object.keys(OBJETS[type]).filter(n =>
      objetVisible(type, OBJETS[type][n], zoom) && etiquetteVisible(type, OBJETS[type][n], zoom));
    noms.sort((a, b) => (OBJETS[type][b].km || 0) - (OBJETS[type][a].km || 0));
    for (const nom of noms) {
      // on essaie plusieurs endroits le long de l'objet, jusqu'à en trouver un de libre
      placesEtiquette(type, nom, zoom, vue, taille).some(p => poser(p, nom, "libelle " + type + (enRetrait(type) ? " retrait" : ""), type !== "village"));
    }
  }
  if (popMin < 20000) communes(NOMS_VILLES, popMin, 20000);
  if (popMin < 2500 && typeof NOMS_COMMUNES !== "undefined") communes(NOMS_COMMUNES, popMin, Infinity);
}

// Où écrire le nom ? Au milieu, au quart ou aux trois quarts des plus longues portions visibles.
function placesEtiquette(type, nom, zoom, vue, taille) {
  const centre = OBJETS[type][nom].c;
  if (type === "village") return vue.contains(centre) ? [centre] : [];

  const ecran = L.bounds([30, 20], [taille.x - 30, taille.y - 20]);
  const portions = [];
  for (const ligne of lignesVisibles(type, nom, zoom, vue)) {
    const morceaux = [];
    let total = 0;
    for (let i = 1; i < ligne.points.length; i++) {
      const a = map.latLngToContainerPoint(ligne.points[i - 1]), b = map.latLngToContainerPoint(ligne.points[i]);
      const coupe = L.LineUtil.clipSegment(a, b, ecran, false, false);
      if (!coupe) continue;
      const d = coupe[0].distanceTo(coupe[1]);
      morceaux.push([coupe, d]);
      total += d;
    }
    if (total > 25) portions.push({ morceaux, total });  // en pixels : trop court, on n'écrit rien
  }
  portions.sort((a, b) => b.total - a.total);

  const positions = centre && vue.contains(centre) ? [centre] : [];
  for (const { morceaux, total } of portions.slice(0, 4)) {
    for (const part of [0.5, 0.25, 0.75]) {
      let reste = total * part;
      for (const [[a, b], d] of morceaux) {
        if (reste <= d) {
          const t = d ? reste / d : 0;
          positions.push(map.containerPointToLatLng([a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t]));
          break;
        }
        reste -= d;
      }
    }
  }
  return positions;
}

// recentre la carte sur un objet mis en surbrillance
function centrerSur(type, nom) {
  if (type === "village") { map.setView(OBJETS.village[nom].c, 11); return; }
  const lignes = lignesDe(type, nom, 5);
  if (!lignes) return;
  const cadre = L.latLngBounds([]);
  for (const l of lignes) cadre.extend(l.cadre);
  map.fitBounds(cadre.pad(0.1));
}

// ---------- boutons des couches, en haut à droite de la carte ----------
// Ils servent aussi de légende : même dessin que sur la carte.
function afficherBoutonsCouches() {
  const zone = $("couches");
  zone.innerHTML = "";
  $("btnCouches").hidden = !Object.keys(couchesVisibles).length;
  for (const type in couchesVisibles) {
    const rep = GEO_REPERES.find(r => r.id === type);
    const btn = document.createElement("button");
    btn.className = "couche clic";
    btn.innerHTML = `<i class="${type}"></i><span>${rep.couche}</span>`;
    if (STYLES[type].lisere) btn.firstChild.style.background = STYLES[type].trait;
    btn.title = couchesVisibles[type] ? "Masquer cette couche" : "Afficher cette couche";
    btn.setAttribute("aria-pressed", couchesVisibles[type]);
    btn.addEventListener("click", () => {
      couchesVisibles[type] = !couchesVisibles[type];
      if (couchesVisibles[type] && config.couches === "progressif") coucheDevant = type;
      afficherBoutonsCouches();
      zone.querySelector(`.couche i.${type}`).parentNode.focus();   // le bouton vient d'être refait
      majFiches();
      dessinerTout();
    });
    zone.appendChild(btn);
  }
}
