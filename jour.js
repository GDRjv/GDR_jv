// =====================================================================
// LA COMMUNE DU JOUR
// Les réglages (JOUR, PALIERS_JOUR, COUPS_DE_POUCE...) sont en haut de jeu.js.
// Pas besoin de serveur : le numéro du jour se calcule avec la date, et calendrier.js donne la commune.
// =====================================================================

const CLE_SAUVEGARDE = "ou-est-la-commune-jour";
let journal = null;            // partie du jour : { numero, actions: [["clic", lat, lon], ["indice", "region"]...], fin }

// ---------- quel jour sommes-nous, à l'heure de Paris ? ----------
// Midi à Paris reste midi à Paris, en été comme en hiver et depuis n'importe quel pays.
function heureDeParis(date) {
  const p = {};
  const format = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Paris", hourCycle: "h23",
    year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric"
  });
  for (const { type, value } of format.formatToParts(date)) p[type] = Number(value);
  return p;
}

// 1 pour le premier jour, 2 pour le lendemain à partir de midi, etc.
function numeroDuJour(date = new Date()) {
  const p = heureDeParis(date);
  const jours = (Date.UTC(p.year, p.month - 1, p.day) - Date.parse(PREMIER_JOUR)) / 86400000;
  return Math.max(1, jours + (p.hour >= HEURE_CHANGEMENT ? 1 : 0));
}

function communeDuJour(numero) {
  const code = CALENDRIER[(numero - 1) % CALENDRIER.length];
  return COMMUNES.find(c => c[8] === code);
}

// « 5 h 12 » avant la prochaine commune
function attenteProchaine() {
  const p = heureDeParis(new Date());
  const minutes = (HEURE_CHANGEMENT * 60 - p.hour * 60 - p.minute + 1440) % 1440 || 1440;
  return Math.floor(minutes / 60) + "\u00a0h\u00a0" + String(minutes % 60).padStart(2, "0");
}

// ---------- sauvegarde dans le navigateur ----------
// On note chaque action ; en revenant sur la page, on les rejoue dans le même ordre.
function lireJournal() {
  try { return JSON.parse(localStorage.getItem(CLE_SAUVEGARDE)); } catch (e) { return null; }
}
function ecrireJournal() {
  try { localStorage.setItem(CLE_SAUVEGARDE, JSON.stringify(journal)); } catch (e) { /* navigation privée : tant pis */ }
}
function noter(...action) {
  if (!config.jour || reprise) return;
  journal.actions.push(action);
  ecrireJournal();
}

function lancerJour() {
  numeroJour = numeroDuJour();
  config = { ...JOUR, nbManches: 1, region: "" };
  const sauvegarde = lireJournal();
  journal = sauvegarde && sauvegarde.numero === numeroJour ? sauvegarde : { numero: numeroJour, actions: [] };
  commencer();

  reprise = true;
  for (const [type, a, b] of journal.actions) {
    if (type === "clic") cliquer(a, b);
    if (type === "indice") prendreIndice(INDICES.find(i => i.id === a));
    if (type === "surbrillance") [...$("reperes").children].find(f => f.dataset.type === a).allumer();
    if (type === "arret") arreter();
    if (type === "terminer") terminerQuasi();
  }
  rangerPanneau(false);
  reprise = false;
}

// ---------- fin de la partie du jour ----------
function montrerFinDuJour() {
  $("btnSuivant").hidden = true;
  $("finDuJour").hidden = false;
  majAttente();
  remplirPartage($("partageJour"), texteJour());
  if (!reprise) {
    const { points, bonus } = resultats[0];
    journal.fin = { trouvee: trouvee(), clics: clics.length, points: points + bonus };
    ecrireJournal();
  }
}

// Le temps qui reste avant la prochaine commune ; à midi, un bouton la propose
function majAttente() {
  if (!config.jour || !mancheTerminee) return;
  const nouvelle = numeroDuJour() !== numeroJour;
  $("prochaineCommune").textContent = nouvelle ? "La nouvelle commune est arrivée !" : "Prochaine commune dans " + attenteProchaine() + ".";
  $("btnNouveauJour").hidden = !nouvelle;
}
setInterval(majAttente, 20000);
$("btnNouveauJour").addEventListener("click", lancerJour);
$("btnAutresModes").addEventListener("click", () => versModes());

// =====================================================================
// CE QUI EST PARTAGÉ (les boutons sont dans commun.js)
// =====================================================================
// Un emoji par clic, sans jamais donner le nom ni la position de la commune
function texteJour() {
  const gagne = trouvee();
  const signes = clics.map((c, i) => gagne && i === clics.length - 1 ? "📍" : c.signe ? PICTOS_ESSAI[c.signe].emoji : "⬜");
  const lignes = [];
  for (let i = 0; i < Math.min(signes.length, 50); i += 10) lignes.push(signes.slice(i, i + 10).join(""));
  if (signes.length > 50) lignes.push("…");
  const total = resultats[0].points + resultats[0].bonus;
  const phrase = gagne ? "Trouvée en " + pluriel(clics.length, "essai") + ", " + formatPts(total) + " points"
    : clics.length ? "Pas trouvée, au plus près à " + formatKm(meilleureDistance()) : "Pas trouvée";
  return ["Où est la commune ? n° " + numeroJour, phrase + (nbIndicesPayes ? " (" + pluriel(nbIndicesPayes, "indice") + ")" : ""), ...lignes].join("\n");
}

function texteBilan() {
  const signes = resultats.map(r => PICTOS_SCORE.find(p => r.points + r.bonus >= p[0])[3]).join("");
  return ["Où est la commune ? " + config.nom,
    formatPts(totalPartie()) + " points en " + pluriel(resultats.length, "commune"), signes].join("\n");
}
