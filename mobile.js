// =====================================================================
// LA VERSION TÉLÉPHONE, pour les deux jeux (téléphone tenu debout)
// La mise en page est dans mobile.css. Chargé juste après commun.js.
// =====================================================================

// ---------- RÉGLAGE ----------
const LARGEUR_TELEPHONE = 620;      // en pixels ; à changer aussi dans mobile.css (deux fois)

const telephone = matchMedia("(max-width: " + LARGEUR_TELEPHONE + "px)");
function surTelephone() { return telephone.matches; }

// Le chrono en court (« 1:05 »), pour laisser la place au nom
function chronoCourt(s) { return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }

// ---------- les panneaux qui montent du bas : « indices » et « reperes » ----------
// Un seul à la fois ; "" ferme celui qui est ouvert.
function ouvrirPanneau(nom) {
  document.body.dataset.panneau = nom;
  if (nom) document.querySelector(nom === "reperes" ? "#blocReperes" : "aside").scrollTop = 0;
  $("menuTelephone").hidden = true;
  $("btnMenuTelephone").setAttribute("aria-expanded", false);
}
for (const btn of document.querySelectorAll("button[data-panneau]")) btn.addEventListener("click", () => ouvrirPanneau(btn.dataset.panneau));

// Ferme ce qui est ouvert ; répond vrai s'il y avait quelque chose à fermer
function fermerPanneaux() {
  const ouvert = !!document.body.dataset.panneau || !$("menuTelephone").hidden || !!document.querySelector("#couches.ouvert");
  ouvrirPanneau("");
  montrerCouches(false);
  return ouvert;
}

// ---------- les couches, derrière un seul bouton (« Retrouver la commune ») ----------
function montrerCouches(oui) {
  if (!$("btnCouches")) return;
  $("couches").classList.toggle("ouvert", oui);
  $("btnCouches").setAttribute("aria-expanded", oui);
}
if ($("btnCouches")) $("btnCouches").addEventListener("click", () => montrerCouches(!$("couches").classList.contains("ouvert")));

// ---------- le menu en haut à droite ----------
// Chaque ligne appuie, à votre place, sur le bouton de l'en-tête ou du pied de page.
{
  const [commune, ville] = document.querySelectorAll(".tete .agglo");
  const lignes = [["La commune du jour", document.querySelector(".logo")], ["Retrouver la commune", commune], ["Deviner la ville", ville]];
  for (const lien of document.querySelectorAll("footer .cartouche")) if (!lien.hidden) lignes.push([lien.textContent, lien]);
  for (const [texte, original] of lignes) {
    const btn = document.createElement("button");
    btn.className = original.classList.contains("cartouche") ? "cartouche" : "plaque";
    btn.textContent = texte;
    btn.addEventListener("click", () => { ouvrirPanneau(""); original.click(); });
    $("menuTelephone").appendChild(btn);
  }
}
$("btnMenuTelephone").addEventListener("click", () => {
  const ouvrir = $("menuTelephone").hidden;
  ouvrirPanneau("");
  $("menuTelephone").hidden = !ouvrir;
  $("btnMenuTelephone").setAttribute("aria-expanded", ouvrir);
});
addEventListener("keydown", e => { if (e.key === "Escape") fermerPanneaux(); });

// ---------- la fin d'une commune ----------
// Sur ordinateur, la réponse et le partage sont dans la colonne de droite. Sur téléphone, on les met avec le score.
function placerFin() {
  if (!$("finManche")) return;
  if (surTelephone()) { $("finManche").prepend($("resultat")); $("finManche").append($("finDuJour")); }
  else $("btnAbandon").before($("resultat"), $("finDuJour"));
}
telephone.addEventListener("change", placerFin);
placerFin();

// ---------- le clavier du téléphone ----------
// Il réduit la place : le jeu prend la hauteur qui reste, et la photo reste visible.
function mesurerEcran() {
  const vue = window.visualViewport;
  if (!vue || vue.scale > 1.01) return;       // page agrandie avec les doigts : on ne touche à rien
  document.documentElement.style.setProperty("--ecran", Math.round(vue.height) + "px");
  if (surTelephone() && document.body.classList.contains("partie")) scrollTo(0, 0);
}
if (window.visualViewport) visualViewport.addEventListener("resize", mesurerEcran);
mesurerEcran();
if ($("answer")) {
  $("answer").addEventListener("focus", () => document.body.classList.add("saisie"));
  $("answer").addEventListener("blur", () => document.body.classList.remove("saisie"));
  // toucher « Valider » ne ferme pas le clavier : on peut enchaîner un autre essai
  document.querySelector("#inputZone .bouton").addEventListener("mousedown", e => { if (surTelephone()) e.preventDefault(); });
}
