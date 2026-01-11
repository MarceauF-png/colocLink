/*
  ======================================================
  FICHIER : burger.js
  RÔLE    : Gérer UNIQUEMENT le menu burger (mobile)
  ------------------------------------------------------
  - Affiche / cache le menu mobile
  - Aucun autre comportement JS ici
  ======================================================
*/

document.addEventListener("DOMContentLoaded", () => {
    // Bouton burger (icône hamburger)
    const burger = document.getElementById("burger");

    // Menu de navigation mobile
    const mobileMenu = document.getElementById("mobileMenu");

    // Sécurité :
    // Si l'un des deux éléments n'existe pas sur la page,
    // on n'exécute rien pour éviter les erreurs JS.
    if (!burger || !mobileMenu) return;

    // Au clic sur le burger
    burger.addEventListener("click", () => {
        // Toggle = ajoute ou enlève la classe "hidden"
        // "hidden" est une classe Tailwind
        mobileMenu.classList.toggle("hidden");
    });
});
