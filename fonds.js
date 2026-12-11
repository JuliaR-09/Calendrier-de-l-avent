
const CLE_FLOCONS = "floconsAvent2026";
const CLE_PERSONNALISATION = "calendrierPersonnalisation2026";

/* =========================================
   CATALOGUE DES FONDS
========================================= */

const fondsDisponibles = [
    {
        id: "defaut",
        nom: "Le fond d'origine",
        description: "Le décor actuel de ton petit calendrier.",
        image: null,
        prix: 0
    },
    {
        id: "noel",
        nom: "Petit papier cadeau de Noël",
        description: "Un décor miniature simple et chou.",
        image: "images/fonds/noel.jpg",
        prix: 10
    },
    {
        id: "foret",
        nom: "Forêt enneigée",
        description: "Une forêt enneigée et paisible.",
        image: "images/fonds/foret.jpg",
        prix: 15
    },
    {
        id: "nuit",
        nom: "Paysage de nuit",
        description: "Des jolies étoiles qui brillent autant que ma femme ♥",
        image: "images/fonds/nuit.jpg",
        prix: 20
    },
    {
        id: "chalet",
        nom: "Petit chalet",
        description: "Un chalet douillet au milieu de la neige.",
        image: "images/fonds/chalet.jpg",
        prix: 25
    },
    {
        id: "village",
        nom: "Village enneigé",
        description: "Un joli village illuminé recouvert de neige ✨.",
        image: "images/fonds/village.jpg",
        prix: 30
    }
];

/* =========================================
   CATALOGUE DES AUTOCOLLANTS
========================================= */

const autocollantsDisponibles = [
    { id: "cadeaux", nom: "Cadeaux", image: "images/decorations/cadeaux.png", prix: 5 },
    { id: "noeud", nom: "Nœud", image: "images/decorations/noeud.png", prix: 5 },
    { id: "renne", nom: "Renne", image: "images/decorations/renne.png", prix: 5 },
    { id: "sapin", nom: "Sapin", image: "images/decorations/sapin.png", prix: 5 },
    { id: "traineau", nom: "Traîneau", image: "images/decorations/traineau.png", prix: 5 }
];

/* =========================================
   SAUVEGARDE
========================================= */

function lirePersonnalisation() {
    try {
        return JSON.parse(
            localStorage.getItem(CLE_PERSONNALISATION)
        ) || {};
    } catch (erreur) {
        console.error("Erreur de personnalisation :", erreur);
        return {};
    }
}

function normaliserPersonnalisation(data) {
    const anciensNoms = {
        neige: "noel",
        cannelle: "chalet"
    };

    let fondsPossedes = Array.isArray(data.fondsPossedes)
        ? data.fondsPossedes.map(id => anciensNoms[id] || id)
        : [];

    const fondActuel = anciensNoms[data.fondActuel] || data.fondActuel;

    if (!fondsPossedes.includes("defaut")) {
        fondsPossedes.push("defaut");
    }

    if (!fondsDisponibles.some(fond => fond.id === fondActuel)) {
        data.fondActuel = "defaut";
    } else {
        data.fondActuel = fondActuel;
    }

    fondsPossedes = fondsPossedes.filter(id =>
        fondsDisponibles.some(fond => fond.id === id)
    );

    return {
        ...data,
        fondsPossedes,
        autocollantsPossedes: Array.isArray(data.autocollantsPossedes)
            ? data.autocollantsPossedes
            : [],
        decorations: Array.isArray(data.decorations)
            ? data.decorations
            : []
    };
}

function sauvegarderPersonnalisation(data) {
    localStorage.setItem(
        CLE_PERSONNALISATION,
        JSON.stringify(data)
    );
}

function lireSoldeFlocons() {
    const solde = Number(localStorage.getItem(CLE_FLOCONS) || 0);

    return Number.isFinite(solde) && solde > 0
        ? Math.floor(solde)
        : 0;
}

function sauvegarderSoldeFlocons(solde) {
    localStorage.setItem(
        CLE_FLOCONS,
        String(Math.max(0, solde))
    );
}

/* =========================================
   FOND SUR TOUTES LES PAGES
========================================= */

function appliquerFondSite() {
    const data = normaliserPersonnalisation(lirePersonnalisation());

    const fond = fondsDisponibles.find(
        element => element.id === data.fondActuel
    );

    if (!fond || !fond.image) {
        document.body.style.removeProperty("background-image");
        document.body.style.removeProperty("background-size");
        document.body.style.removeProperty("background-position");
        document.body.style.removeProperty("background-repeat");
        document.body.style.removeProperty("background-attachment");
        return;
    }

    document.body.style.setProperty(
        "background-image",
        `url("${fond.image}")`,
        "important"
    );

    document.body.style.setProperty(
        "background-size", "cover", "important"
    );

    document.body.style.setProperty(
        "background-position", "center center", "important"
    );

    document.body.style.setProperty(
        "background-repeat", "no-repeat", "important"
    );

    document.body.style.setProperty(
        "background-attachment", "fixed", "important"
    );
}

/* =========================================
   BOUTIQUE DES FONDS
========================================= */

function initialiserBoutiqueFonds() {
    const grille = document.getElementById("grille-fonds");
    if (!grille) return;

    const soldeElement = document.getElementById("solde-flocons");
    const message = document.getElementById("message-boutique");

    function afficher() {
        const data = normaliserPersonnalisation(lirePersonnalisation());
        sauvegarderPersonnalisation(data);

        soldeElement.textContent = lireSoldeFlocons();
        grille.innerHTML = "";

        fondsDisponibles.forEach(fond => {
            const possede = data.fondsPossedes.includes(fond.id);
            const selectionne = data.fondActuel === fond.id;

            const carte = document.createElement("article");
            carte.className = "carte-fond";

            if (fond.image) {
                const image = document.createElement("img");
                image.className = "image-apercu-fond";
                image.src = fond.image;
                image.alt = fond.nom;
                carte.appendChild(image);
            } else {
                const apercu = document.createElement("div");
                apercu.className = "image-apercu-fond apercu-fond-original";
                apercu.textContent = "Notre petit album ♡";
                carte.appendChild(apercu);
            }

            const infos = document.createElement("div");
            infos.className = "infos-fond";

            const titre = document.createElement("h3");
            titre.textContent = fond.nom;

            const description = document.createElement("p");
            description.textContent = fond.description;

            const prix = document.createElement("p");
            prix.className = "prix-fond";
            prix.textContent = fond.prix === 0
                ? "Gratuit"
                : `${fond.prix} ❄`;

            const bouton = document.createElement("button");
            bouton.type = "button";
            bouton.className = "bouton-fond";

            bouton.textContent = selectionne
                ? "Fond actuellement utilisé ✓"
                : possede
                    ? "Appliquer ce fond"
                    : `Débloquer · ${fond.prix} ❄`;

            bouton.disabled = selectionne ||
                (!possede && lireSoldeFlocons() < fond.prix);

            bouton.addEventListener("click", () => {
                const etat = normaliserPersonnalisation(lirePersonnalisation());
                const solde = lireSoldeFlocons();

                if (!etat.fondsPossedes.includes(fond.id)) {
                    if (solde < fond.prix) {
                        message.textContent = "Tu n'as pas assez de flocons ♡";
                        return;
                    }

                    sauvegarderSoldeFlocons(solde - fond.prix);
                    etat.fondsPossedes.push(fond.id);
                }

                etat.fondActuel = fond.id;
                sauvegarderPersonnalisation(etat);

                appliquerFondSite();
                afficher();

                message.textContent = fond.image
                    ? `Le fond « ${fond.nom} » est maintenant choisi pour tout le site ! ♡`
                    : "Le fond d'origine a été rétabli. ♡";
            });

            infos.append(titre, description, prix, bouton);
            carte.appendChild(infos);
            grille.appendChild(carte);
        });
    }

    afficher();
}

/* =========================================
   BOUTIQUE DES AUTOCOLLANTS
========================================= */

function initialiserBoutiqueAutocollants() {
    const grille = document.getElementById("grille-autocollants");
    const inventaire = document.getElementById("inventaire-autocollants");

    if (!grille || !inventaire) return;

    function afficher() {
        const data = normaliserPersonnalisation(lirePersonnalisation());

        grille.innerHTML = "";
        inventaire.innerHTML = "";

        autocollantsDisponibles.forEach(autocollant => {
            const possede = data.autocollantsPossedes.includes(autocollant.id);

            const carte = document.createElement("article");
            carte.className = "carte-autocollant";

            const image = document.createElement("img");
            image.src = autocollant.image;
            image.alt = autocollant.nom;
            image.className = "image-autocollant";

            const titre = document.createElement("h3");
            titre.textContent = autocollant.nom;

            const prix = document.createElement("p");
            prix.textContent = `${autocollant.prix} ❄`;

            const bouton = document.createElement("button");
            bouton.type = "button";
            bouton.className = "bouton-fond";
            bouton.textContent = possede
                ? "Déjà débloqué ✓"
                : `Acheter · ${autocollant.prix} ❄`;

            bouton.disabled = possede ||
                lireSoldeFlocons() < autocollant.prix;

            bouton.addEventListener("click", () => {
                const etat = normaliserPersonnalisation(lirePersonnalisation());
                const solde = lireSoldeFlocons();

                if (solde < autocollant.prix) {
                    document.getElementById("message-boutique").textContent =
                        "Tu n'as pas assez de flocons ♡";
                    return;
                }

                sauvegarderSoldeFlocons(solde - autocollant.prix);
                etat.autocollantsPossedes.push(autocollant.id);
                sauvegarderPersonnalisation(etat);

                afficher();
                actualiserSoldeBoutique();
            });

            carte.append(image, titre, prix, bouton);
            grille.appendChild(carte);
        });

        data.autocollantsPossedes.forEach(id => {
            const autocollant = autocollantsDisponibles.find(
                element => element.id === id
            );

            if (!autocollant) return;

            const ligne = document.createElement("div");
            ligne.className = "ligne-inventaire";

            const image = document.createElement("img");
            image.src = autocollant.image;
            image.alt = "";
            image.className = "image-inventaire";

            const nom = document.createElement("span");
            nom.textContent = autocollant.nom;

            const gauche = document.createElement("button");
            gauche.textContent = "Page gauche";
            gauche.type = "button";
            gauche.addEventListener("click", () => ajouterAutocollant(id, "gauche"));

            const droite = document.createElement("button");
            droite.textContent = "Page droite";
            droite.type = "button";
            droite.addEventListener("click", () => ajouterAutocollant(id, "droite"));

            ligne.append(image, nom, gauche, droite);
            inventaire.appendChild(ligne);
        });

        actualiserSoldeBoutique();
    }

    afficher();
}

function actualiserSoldeBoutique() {
    const solde = document.getElementById("solde-flocons");
    if (solde) solde.textContent = lireSoldeFlocons();
}

/* =========================================
   PLACEMENT DES AUTOCOLLANTS
========================================= */

function ajouterAutocollant(id, pageNom) {
    const data = normaliserPersonnalisation(lirePersonnalisation());

    if (!data.autocollantsPossedes.includes(id)) return;

    data.decorations.push({
        id,
        page: pageNom,
        x: 15 + Math.random() * 60,
        y: 15 + Math.random() * 60,
        rotation: Math.round(Math.random() * 30 - 15)
    });

    sauvegarderPersonnalisation(data);
    afficherAutocollantsCalendrier();

    const message = document.getElementById("message-boutique");
    if (message) {
        message.textContent = "Ton autocollant a été ajouté à l'album ! ♡";
    }
}

function afficherAutocollantsCalendrier() {
    const pages = {
        gauche: document.querySelector(".page-gauche"),
        droite: document.querySelector(".page-droite")
    };

    if (!pages.gauche || !pages.droite) return;

    Object.values(pages).forEach(page => {
        const ancienneCouche = page.querySelector(".couche-autocollants");
        if (ancienneCouche) ancienneCouche.remove();

        page.style.position = "relative";

        const couche = document.createElement("div");
        couche.className = "couche-autocollants";
        page.appendChild(couche);
    });

    const data = normaliserPersonnalisation(lirePersonnalisation());

    data.decorations.forEach((decoration, index) => {
        const page = pages[decoration.page];
        if (!page) return;

        const autocollant = autocollantsDisponibles.find(
            element => element.id === decoration.id
        );

        if (!autocollant) return;

        const image = document.createElement("img");
        image.src = autocollant.image;
        image.alt = autocollant.nom;
        image.className = "autocollant-place";
        image.style.left = `${decoration.x}%`;
        image.style.top = `${decoration.y}%`;
        image.style.transform = `rotate(${decoration.rotation}deg)`;
        image.title = "Double-clique pour retirer cet autocollant";

        rendreDeplacable(image, page, decoration, index);

        image.addEventListener("dblclick", () => {
            const etat = normaliserPersonnalisation(lirePersonnalisation());
            etat.decorations.splice(index, 1);
            sauvegarderPersonnalisation(etat);
            afficherAutocollantsCalendrier();
        });

        page.querySelector(".couche-autocollants").appendChild(image);
    });
}

function rendreDeplacable(element, page, decoration, index) {
    let enDeplacement = false;

    element.addEventListener("pointerdown", evenement => {
        enDeplacement = true;
        element.setPointerCapture(evenement.pointerId);
        evenement.preventDefault();
    });

    element.addEventListener("pointermove", evenement => {
        if (!enDeplacement) return;

        const rectangle = page.getBoundingClientRect();

        decoration.x = Math.max(
            2,
            Math.min(92, ((evenement.clientX - rectangle.left) / rectangle.width) * 100)
        );

        decoration.y = Math.max(
            2,
            Math.min(92, ((evenement.clientY - rectangle.top) / rectangle.height) * 100)
        );

        element.style.left = `${decoration.x}%`;
        element.style.top = `${decoration.y}%`;
    });

    element.addEventListener("pointerup", () => {
        if (!enDeplacement) return;

        enDeplacement = false;

        const data = normaliserPersonnalisation(lirePersonnalisation());
        data.decorations[index] = decoration;
        sauvegarderPersonnalisation(data);
    });
}

/* =========================================
   INITIALISATION
========================================= */

function initialiserPersonnalisation() {
    appliquerFondSite();
    initialiserBoutiqueFonds();
    initialiserBoutiqueAutocollants();
    afficherAutocollantsCalendrier();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialiserPersonnalisation);
} else {
    initialiserPersonnalisation();
}
