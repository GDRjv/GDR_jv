// =====================================================================
// PASSER D'UN ÉCRAN À L'AUTRE
// Deux écrans : le jeu (la commune du jour au départ) et le choix du mode.
// La transition et les fenêtres, communes aux deux jeux, sont dans commun.js.
// =====================================================================

function montrerEcran(nom) {
  $("menu").hidden = nom !== "menu";
  $("jeu").hidden = nom !== "jeu";
  $("versModes").classList.toggle("ici", nom === "menu");
  document.body.classList.toggle("partie", nom === "jeu");   // sur téléphone, le jeu remplit l'écran
  ouvrirPanneau("");
  scrollTo(0, 0);
}

// ---------- les liens de l'en-tête ----------
// voir demander() dans commun.js
function partieEnCours() { return !config.jour && !$("jeu").hidden && $("bilan").hidden; }

function versModes() {
  if (!$("menu").hidden) return;
  demander(() => transition(() => { clearInterval(minuterie); rangerPanneau(false); montrerEcran("menu"); }));
}
function versJour() {
  if (config.jour && !$("jeu").hidden) { scrollTo(0, 0); return; }
  demander(() => transition(lancerJour));
}
$("versModes").addEventListener("click", versModes);
$("versJour").addEventListener("click", versJour);

// ---------- départ : la commune du jour ----------
lancerJour();
// en venant de « Deviner la ville », on arrive sur le choix du mode (index.html#modes)
if (location.hash === "#modes") {
  montrerEcran("menu");
  history.replaceState(null, "", location.pathname);
}
