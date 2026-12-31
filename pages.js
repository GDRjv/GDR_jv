// Les pages de texte : le menu du téléphone et les flèches d'une partie à l'autre
const menuPages = document.getElementById("menuTelephone"), btnMenuPages = document.getElementById("btnMenuTelephone");
btnMenuPages.addEventListener("click", () => {
  menuPages.hidden = !menuPages.hidden;
  btnMenuPages.setAttribute("aria-expanded", !menuPages.hidden);
});

const parties = [...document.querySelectorAll(".texte section")];
const doux = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
document.getElementById("partiePrecedente").addEventListener("click", () => {
  const avant = parties.filter(p => p.getBoundingClientRect().top < 0).pop();
  if (avant) avant.scrollIntoView({ behavior: doux }); else scrollTo({ top: 0, behavior: doux });
});
document.getElementById("partieSuivante").addEventListener("click", () => {
  const apres = parties.find(p => p.getBoundingClientRect().top > 40);
  if (apres && scrollY + innerHeight < document.documentElement.scrollHeight - 4) apres.scrollIntoView({ behavior: doux });
  else scrollTo({ top: document.documentElement.scrollHeight, behavior: doux });
});
