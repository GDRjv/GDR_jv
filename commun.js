// =====================================================================
// CE QUI SERT AUX DEUX JEUX : adresses, partage, transition, fenêtres
// Ce fichier est chargé avant celui de chaque jeu.
// =====================================================================

// ---------- RÉGLAGES (faciles à modifier) ----------
// ----- Le partage -----
const ADRESSE_DU_JEU = "";          // à remplir à la mise en ligne, avec « / » à la fin ; vide = l'adresse de la page

// ----- Les liens du site -----
const ADRESSE_CONTACT = "";         // formulaire ou « mailto:... » ; vide = le lien n'apparaît pas
const DUREE_TRANSITION_MS = 1500;   // passage des panneaux entre deux écrans ; 0 = sans animation
const SECONDES_URGENTES = 5;        // le fond du chrono passe au rouge
const SECONDES_ANNONCE = 5;         // décompte avant une partie ; 0 = départ immédiat

// ----- La photo aérienne -----
const PHOTO_ADRESSE = "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=ORTHOIMAGERY.ORTHOPHOTOS&STYLE=normal&FORMAT=image/jpeg&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}";
const PHOTO_MENTION = "Photo aérienne : IGN, BD ORTHO";
const ZOOM_PARTOUT = 12;            // au-delà, l'IGN ne photographie plus le large ni les pays voisins

// ---------- outils ----------
const $ = id => document.getElementById(id);
function pluriel(n, mot) { return n + " " + mot + (n > 1 ? "s" : ""); }
// « de 4 minutes », « de 40 secondes » ou « sans chrono »
function texteChrono(s) {
  if (!s) return "sans chrono";
  return "de " + (s % 60 ? pluriel(s, "seconde") : pluriel(s / 60, "minute"));
}
function formatPts(n) {
  return n.toLocaleString("fr-FR");
}

// Le total monte jusqu'à sa valeur
let animation = 0;
function animerNombre(element, total) {
  const numero = ++animation, debut = performance.now();
  const sansAnimation = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const etape = maintenant => {
    if (numero !== animation) return;              // une autre manche a commencé
    const t = sansAnimation ? 1 : Math.max(0, Math.min(1, (maintenant - debut) / 800));
    element.textContent = formatPts(Math.round(total * t));
    if (t < 1) requestAnimationFrame(etape);
  };
  etape(debut);
}

// ---------- la photo aérienne ----------
// Au large et à l'étranger, la photo précise est blanche ou absente.
// On rend ce blanc transparent, et l'image du zoom 12, agrandie, apparaît dessous.
function ajouterPhoto(carte) {
  L.tileLayer(PHOTO_ADRESSE, { minZoom: ZOOM_PARTOUT + 1, maxNativeZoom: ZOOM_PARTOUT, maxZoom: 19, zIndex: 1 }).addTo(carte);
  new PhotoPrecise(PHOTO_ADRESSE, { attribution: PHOTO_MENTION, maxZoom: 19, zIndex: 2 }).addTo(carte);
  // sur téléphone, la carte change de taille avec le clavier ou les barres du navigateur
  new ResizeObserver(() => { if (carte.getContainer().offsetHeight) carte.invalidateSize({ animate: false }); }).observe(carte.getContainer());
}

const PhotoPrecise = L.TileLayer.extend({
  createTile(coords, fini) {
    const tuile = document.createElement("canvas"), image = new Image();
    tuile.width = tuile.height = 256;
    tuile.complete = true;                     // Leaflet garde ainsi l'ancienne image pendant un zoom
    image.crossOrigin = "anonymous";           // nécessaire pour lire les pixels
    image.onload = () => {
      const dessin = tuile.getContext("2d", { willReadFrequently: true });
      dessin.drawImage(image, 0, 0);
      if (coords.z > ZOOM_PARTOUT) enleverBlanc(dessin);
      fini(null, tuile);
    };
    image.onerror = () => fini(null, tuile);   // pas d'image ici : la tuile reste transparente
    image.src = this.getTileUrl(coords);
    return tuile;
  }
});

// Efface le blanc qui touche le bord de l'image (un toit blanc au milieu ne change pas)
function enleverBlanc(dessin) {
  const T = 256, zone = dessin.getImageData(0, 0, T, T), px = zone.data;
  const blanc = i => px[i * 4 + 3] > 0 && px[i * 4] > 253 && px[i * 4 + 1] > 253 && px[i * 4 + 2] > 253;
  const aVoir = [], efface = [];
  const voir = i => { if (blanc(i)) { px[i * 4 + 3] = 0; aVoir.push(i); efface.push(i); } };
  for (let k = 0; k < T; k++) { voir(k); voir((T - 1) * T + k); voir(k * T); voir(k * T + T - 1); }
  while (aVoir.length) {
    const i = aVoir.pop(), x = i % T;
    if (x > 0) voir(i - 1);
    if (x < T - 1) voir(i + 1);
    if (i >= T) voir(i - T);
    if (i < T * (T - 1)) voir(i + T);
  }
  if (efface.length < T * T * 0.004) return;    // trop petit : sans doute un toit, on ne touche à rien
  // on déborde un peu, pour enlever aussi le liseré clair
  for (const i of efface) {
    const x = i % T, y = (i - x) / T;
    if (x > 0 && x < T - 1 && y > 0 && y < T - 1 && !px[i * 4 - 1] && !px[i * 4 + 7] && !px[(i - T) * 4 + 3] && !px[(i + T) * 4 + 3]) continue;
    for (let b = Math.max(0, y - 12); b <= Math.min(T - 1, y + 12); b++) {
      for (let a = Math.max(0, x - 12); a <= Math.min(T - 1, x + 12); a++) {
        const k = (b * T + a) * 4, proche = Math.abs(a - x) <= 3 && Math.abs(b - y) <= 3;
        if (proche || Math.min(px[k], px[k + 1], px[k + 2]) > 215) px[k + 3] = 0;
      }
    }
  }
  dessin.putImageData(zone, 0, 0);
}

// ---------- la transition ----------
// Les panneaux du logo arrivent de gauche, de droite et d'en haut, l'écran change derrière eux, puis ils repartent.
let enTransition = false;
let apresTransition = null;        // ce qui attend la fin des panneaux
function transition(changer) {
  if (enTransition) return;
  if (!DUREE_TRANSITION_MS || matchMedia("(prefers-reduced-motion: reduce)").matches) { changer(); return; }

  const dernier = glisserPanneaux(dehors => [
    { transform: dehors, easing: "cubic-bezier(.2,.8,.3,1)" },
    { transform: "none", offset: 0.32 },
    { transform: "none", offset: 0.62, easing: "cubic-bezier(.6,0,.9,.4)" },
    { transform: dehors }
  ], DUREE_TRANSITION_MS);
  setTimeout(changer, DUREE_TRANSITION_MS * 0.45);
  dernier.onfinish = finTransition;
}

function glisserPanneaux(etapes, duration) {
  enTransition = true;
  $("transition").hidden = false;
  const glisser = (id, dehors) => $(id).animate(etapes(dehors), { duration, fill: "forwards" });
  glisser("panneauGauche", "translateX(-110vw)");
  glisser("panneauLe", "translateY(-110vh)");
  return glisser("panneauDroite", "translateX(110vw)");
}
function finTransition() {
  $("transition").hidden = true;
  enTransition = false;
  if (apresTransition) { const suite = apresTransition; apresTransition = null; suite(); }
}

// D'un jeu à l'autre, on change de page : les panneaux se ferment sur la première et s'ouvrent sur la seconde.
function allerVers(adresse) {
  if (enTransition) return;
  const changer = () => { location.href = adresse; };
  if (!DUREE_TRANSITION_MS || matchMedia("(prefers-reduced-motion: reduce)").matches) { changer(); return; }
  glisserPanneaux(dehors => [{ transform: dehors, easing: "cubic-bezier(.2,.8,.3,1)" }, { transform: "none" }], DUREE_TRANSITION_MS * 0.32).onfinish = () => {
    try { sessionStorage.setItem("transition", "1"); } catch (e) { /* tant pis pour l'animation */ }
    changer();
  };
}
// La page qui arrive montre déjà les panneaux (petit script en haut du HTML) : il reste à les écarter
if (!$("transition").hidden) {
  glisserPanneaux(dehors => [{ transform: "none", offset: 0.3, easing: "cubic-bezier(.6,0,.9,.4)" }, { transform: dehors }], DUREE_TRANSITION_MS * 0.5).onfinish = finTransition;
}
// retour avec le bouton « Précédent » du navigateur : la page revient telle qu'on l'a quittée
addEventListener("pageshow", e => { if (e.persisted) finTransition(); });

// ---------- quitter une partie en cours ----------
// Une partie classique n'est pas sauvegardée : on demande avant de la quitter.
// partieEnCours() est écrite dans chaque jeu.
let apresQuitter = null;
function demander(suite) {
  if (!partieEnCours()) { suite(); return; }
  apresQuitter = suite;
  $("quitter").showModal();
}
$("btnQuitter").addEventListener("click", () => { $("quitter").close(); apresQuitter(); });

// les liens vers l'autre jeu (attribut data-page dans le HTML)
for (const lien of document.querySelectorAll("[data-page]")) lien.addEventListener("click", e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;     // ouvrir dans un nouvel onglet reste possible
  e.preventDefault();
  demander(() => allerVers(lien.href));
});

// ---------- annonce d'une partie ----------
// « Partie lancée dans 5... » ; « Commencer » n'attend pas la fin, « Sortie » (ou la touche Échap) annule.
function annoncerPartie(nom, regles, commencer, annuler) {
  if (!SECONDES_ANNONCE) { commencer(); return; }
  document.body.classList.add("annonce");      // le nom et la photo restent cachés pendant le décompte
  if (enTransition) { apresTransition = () => annoncerPartie(nom, regles, commencer, annuler); return; }
  const fenetre = $("annonce");
  let reste = SECONDES_ANNONCE;
  $("annonceMode").textContent = nom;
  $("annonceRegles").innerHTML = regles.join("<br>");
  $("annonceReste").textContent = reste;
  fenetre.returnValue = "";
  fenetre.showModal();
  const decompte = setInterval(() => {
    reste--;
    $("annonceReste").textContent = reste;
    if (reste <= 0) fenetre.close("partie");
  }, 1000);
  fenetre.onclose = () => {
    clearInterval(decompte);
    document.body.classList.remove("annonce");
    if (fenetre.returnValue === "partie") commencer();
    else annuler();
  };
}
$("annonceSortie").addEventListener("click", () => $("annonce").close("sortie"));
$("annonceCommencer").addEventListener("click", () => $("annonce").close("partie"));

// ---------- le pied de page ----------
if (ADRESSE_CONTACT) { $("lienContact").href = ADRESSE_CONTACT; $("lienContact").hidden = false; }
for (const btn of document.querySelectorAll("[data-ouvre]")) btn.addEventListener("click", () => $(btn.dataset.ouvre).showModal());
for (const btn of document.querySelectorAll("[data-ferme]")) btn.addEventListener("click", () => btn.closest("dialog").close());
// cliquer à côté de la fenêtre la ferme aussi (sauf l'annonce)
for (const d of document.querySelectorAll("dialog.bloc")) d.addEventListener("click", e => { if (e.target === d) d.close(); });

// ---------- partage ----------
function adresseDuJeu() {
  // la page de l'autre jeu garde son nom au bout de l'adresse
  if (ADRESSE_DU_JEU) return ADRESSE_DU_JEU + (location.pathname.endsWith("deviner-la-ville.html") ? "deviner-la-ville.html" : "");
  return location.protocol.startsWith("http") ? location.origin + location.pathname : "";
}

function remplirPartage(zone, texte) {
  const lien = adresseDuJeu(), complet = texte + (lien ? "\n" + lien : ""), e = encodeURIComponent;
  const titre = texte.split("\n")[0];
  zone.innerHTML = "";
  const intro = document.createElement("h3");
  intro.textContent = "Partagez votre score de géo-retrouve-devine-tout !";
  const boutons = document.createElement("div");
  boutons.className = "boutonsPartage";

  const etat = document.createElement("p");
  etat.setAttribute("role", "status");

  const ajouter = (element, image, nom) => {
    const img = document.createElement("img");
    img.src = "images/partage-" + image + ".svg";
    img.alt = nom;
    element.title = nom;
    element.appendChild(img);
    boutons.appendChild(element);
  };
  const sites = [
    // Telegram veut une adresse : sans elle, le texte prend sa place
    ["telegram", "Telegram", lien ? "https://t.me/share/url?url=" + e(lien) + "&text=" + e(texte) : "https://t.me/share/url?url=" + e(texte)],
    ["whatsapp", "WhatsApp", "https://wa.me/?text=" + e(complet)],
    ["reddit", "Reddit", "https://www.reddit.com/submit?selftext=true&title=" + e(titre) + "&text=" + e(complet.replace(/\n/g, "\n\n"))],
    ["bluesky", "Bluesky", "https://bsky.app/intent/compose?text=" + e(complet)]
  ];
  for (const [image, nom, adresse] of sites) {
    const a = document.createElement("a");
    a.href = adresse;
    a.target = "_blank";
    a.rel = "noopener";
    ajouter(a, image, nom);
  }
  const copier = document.createElement("button");
  ajouter(copier, "copier", "Copier le score");
  copier.addEventListener("click", async () => {
    etat.textContent = await copierTexte(complet) ? "Copié !" : "La copie n'a pas marché.";
    setTimeout(() => { etat.textContent = ""; }, 3000);
  });
  zone.append(intro, boutons, etat);
}

async function copierTexte(texte) {
  try { await navigator.clipboard.writeText(texte); return true; } catch (e) { /* on essaie l'ancienne méthode */ }
  const zone = document.createElement("textarea");
  zone.value = texte;
  zone.style.position = "fixed";
  document.body.appendChild(zone);
  zone.select();
  const ok = document.execCommand("copy");
  zone.remove();
  return ok;
}
