/*
  ======================================================
  FICHIER : logements.js
  RÔLE    : Gérer les filtres de la page "Logements"
             - Filtrage par ville
             - Filtrage par budget
             - Filtrage par nombre de colocataires
  ------------------------------------------------------
  - Les données sont simulées (exemple), pas réelles
  - Aucun lien avec un site externe
  - Chaque carte est contrôlée via son attribut data-*
  ======================================================
*/

document.addEventListener('DOMContentLoaded', () => {
    // 1️⃣ Récupérer tous les filtres dans le DOM
    const villeFilter = document.getElementById('filterVille');
    const budgetFilter = document.getElementById('filterBudget');
    const colocFilter = document.getElementById('filterColoc');

    // 2️⃣ Récupérer toutes les cartes de colocation
    const cartes = document.querySelectorAll('.carte-coloc');

    // 3️⃣ Fonction qui applique les filtres sur les cartes
    function filtrerCartes() {
        const villeVal = villeFilter.value.toLowerCase();
        const budgetVal = parseInt(budgetFilter.value) || Infinity;
        const colocVal = parseInt(colocFilter.value) || 0;

        cartes.forEach(carte => {
            const carteVille = carte.dataset.ville.toLowerCase();
            const carteBudget = parseInt(carte.dataset.budget);
            const carteColoc = parseInt(carte.dataset.coloc);

            // Vérifie si la carte correspond aux filtres
            const match =
                (villeVal === '' || carteVille.includes(villeVal)) &&
                (budgetVal === Infinity || carteBudget <= budgetVal) &&
                (colocVal === 0 || carteColoc === colocVal);

            // Affiche ou cache la carte
            carte.style.display = match ? 'block' : 'none';
        });
    }

    // 4️⃣ Ajouter l'écouteur de changement sur chaque filtre
    villeFilter.addEventListener('input', filtrerCartes);
    budgetFilter.addEventListener('input', filtrerCartes);
    colocFilter.addEventListener('input', filtrerCartes);

    // 5️⃣ Appliquer le filtre au chargement (au cas où)
    filtrerCartes();
});
