// ================================
// colocataires.js
// Gestion des profils ColocLink :
// - Je cherche / Je propose
// - Grille ou Mode Swipe
// - Filtres actifs
// ================================


// --------------------------------------------------
// DONNÉES
// --------------------------------------------------
let profils = []; // à remplir via ton API / backend


// --------------------------------------------------
// ÉLÉMENTS DU DOM
// --------------------------------------------------
const listeResultats = document.getElementById("listeResultats");
const swipeContainer = document.getElementById("swipeContainer");

const modeProfilBtn = document.getElementById("modeProfil");
const modeColocBtn = document.getElementById("modeColoc");
const modeSwipeBtn = document.getElementById("modeSwipe");

const filterVille = document.getElementById("filterVille");
const filterBudget = document.getElementById("filterBudget");
const filterType = document.getElementById("filterType");


// --------------------------------------------------
// ÉTAT DE L'APPLICATION
// --------------------------------------------------
let modeCourant = "cherche";    // "cherche" ou "propose"
let modeAffichage = "grille";   // "grille" ou "swipe"
let indexSwipe = 0;             // carte actuelle en mode swipe


// --------------------------------------------------
// CRÉATION DES CARTES
// --------------------------------------------------
function creerCarteGrille(profil) {
    const div = document.createElement("div");
    div.className = "bg-white rounded-2xl shadow-sm p-6 flex flex-col items-center gap-4";

    div.innerHTML = `
        <div class="h-24 w-24 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold">
            ${profil.photo ? `<img src="${profil.photo}" class="h-24 w-24 rounded-full object-cover">` : "Photo"}
        </div>
        <h3 class="text-lg font-semibold text-gray-800">${profil.nom || ""}</h3>
        <p class="text-sm text-gray-600">Ville : ${profil.ville || ""}</p>
        <p class="text-sm text-gray-600">Budget max : ${profil.budget || ""}€/mois</p>
        <p class="text-sm text-gray-600 text-center">${profil.description || ""}</p>
    `;

    return div;
}

function creerCarteSwipe(profil) {
    const div = document.createElement("div");
    div.className = "absolute top-0 left-0 w-full bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center gap-4 transition-transform duration-300";

    div.innerHTML = `
        <div class="h-48 w-48 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold text-2xl">
            ${profil.photo ? `<img src="${profil.photo}" class="h-48 w-48 rounded-full object-cover">` : "Photo"}
        </div>
        <h3 class="text-xl font-semibold text-gray-800">${profil.nom || ""}</h3>
        <p class="text-sm text-gray-600">Ville : ${profil.ville || ""}</p>
        <p class="text-sm text-gray-600">Budget : ${profil.budget || ""}€/mois</p>
        <p class="text-sm text-gray-600 text-center mt-2">${profil.description || ""}</p>
        <div class="flex gap-6 mt-4">
            <button id="swipeLeft" class="px-6 py-2 rounded-xl bg-red-500 text-white font-semibold">Passer</button>
            <button id="swipeRight" class="px-6 py-2 rounded-xl bg-green-500 text-white font-semibold">Intéressé</button>
        </div>
    `;
    return div;
}


// --------------------------------------------------
// FILTRAGE DES PROFILS
// --------------------------------------------------
function filtrerProfils() {
    const ville = filterVille.value.toLowerCase();
    const budget = parseFloat(filterBudget.value);
    const type = filterType.value.toLowerCase();

    return profils
        .filter(p => p.type === modeCourant)
        .filter(p => !ville || (p.ville && p.ville.toLowerCase().includes(ville)))
        .filter(p => !budget || (p.budget && p.budget <= budget))
        .filter(p => !type || (p.description && p.description.toLowerCase().includes(type)));
}


// --------------------------------------------------
// AFFICHAGE GLOBAL
// --------------------------------------------------
function afficherProfils() {
    const profilsFiltres = filtrerProfils();

    // ----- MODE GRILLE -----
    if (modeAffichage === "grille") {
        swipeContainer.style.display = "none";
        listeResultats.style.display = "grid";
        listeResultats.innerHTML = "";

        if (profilsFiltres.length === 0) {
            listeResultats.innerHTML = `<p class="text-gray-500 text-center col-span-full">Aucun profil disponible.</p>`;
            return;
        }

        profilsFiltres.forEach(profil => listeResultats.appendChild(creerCarteGrille(profil)));
    }

    // ----- MODE SWIPE -----
    if (modeAffichage === "swipe") {
        listeResultats.style.display = "none";
        swipeContainer.style.display = "block";
        indexSwipe = 0;
        afficherSwipe(profilsFiltres);
    }
}


// --------------------------------------------------
// LOGIQUE DU SWIPE
// --------------------------------------------------
function afficherSwipe(profilsFiltres) {
    swipeContainer.innerHTML = "";

    if (indexSwipe >= profilsFiltres.length) {
        swipeContainer.innerHTML = `<p class="text-gray-500 text-center">Vous avez vu tous les profils.</p>`;
        return;
    }

    const carte = creerCarteSwipe(profilsFiltres[indexSwipe]);
    swipeContainer.appendChild(carte);

    carte.querySelector("#swipeLeft").addEventListener("click", () => {
        indexSwipe++;
        afficherSwipe(profilsFiltres);
    });

    carte.querySelector("#swipeRight").addEventListener("click", () => {
        // Ici tu pourrais envoyer un like/match à l'API
        indexSwipe++;
        afficherSwipe(profilsFiltres);
    });
}


// --------------------------------------------------
// ÉVÉNEMENTS BOUTONS
// --------------------------------------------------
function updateBoutonsActifs(btnActif) {
    // Reset tous les boutons
    [modeProfilBtn, modeColocBtn].forEach(btn => {
        btn.classList.remove("bg-indigo-600", "text-white");
        btn.classList.add("border", "text-indigo-600");
    });
    modeSwipeBtn.classList.remove("bg-green-500", "text-white");
    modeSwipeBtn.classList.add("border", "text-green-600");

    // Activer le bouton cliqué
    btnActif.classList.add(btnActif === modeSwipeBtn ? "bg-green-500" : "bg-indigo-600", "text-white");
    btnActif.classList.remove("border", btnActif === modeSwipeBtn ? "text-green-600" : "text-indigo-600");
}

// Je cherche
modeProfilBtn.addEventListener("click", () => {
    modeCourant = "cherche";
    modeAffichage = "grille";
    updateBoutonsActifs(modeProfilBtn);
    afficherProfils();
});

// Je propose
modeColocBtn.addEventListener("click", () => {
    modeCourant = "propose";
    modeAffichage = "grille";
    updateBoutonsActifs(modeColocBtn);
    afficherProfils();
});

// Mode swipe
modeSwipeBtn.addEventListener("click", () => {
    modeAffichage = "swipe";
    updateBoutonsActifs(modeSwipeBtn);
    afficherProfils();
});

// Filtres
[filterVille, filterBudget, filterType].forEach(f => f.addEventListener("input", afficherProfils));


// --------------------------------------------------
// INITIALISATION
// --------------------------------------------------
async function initProfils() {
    // TODO: récupérer les profils depuis ton API
    // const response = await fetch("/api/profils");
    // profils = await response.json();

    profils = []; // aucun profil factice pour l'instant
    afficherProfils();
}

initProfils();

