/* =========================================
   PERSONNALISATION DU CALENDRIER
========================================= */

const CLE_PERSONNALISATION = "calendrierPersonnalisation2026";
const CLE_FLOCONS = "floconsAvent2026";
const CLE_JOURS = "calendrierAvent2026";

const fondsDisponibles = [
    {
        id: "village",
        nom: "Village enneigé",
        description: "Un petit village recouvert de neige.",
        prix: 10,
        image: "https://images.unsplash.com/photo-1771316031986-2d0a9bca199a?auto=format&fit=crop&w=2000&q=85"
    },
    {
        id: "foret",
        nom: "Forêt d'hiver",
        description: "Une forêt de sapins sous la neige.",
        prix: 15,
        image: "https://images.unsplash.com/photo-1772118761123-ae5d9fa84f28?auto=format&fit=crop&w=2000&q=85"
    },
    {
        id: "chalet",
        nom: "Chalet enneigé",
        description: "Un chalet au bord d'un lac gelé.",
        prix: 20,
        image: "https://images.unsplash.com/photo-1764539780880-bbf771b7a102?auto=format&fit=crop&w=2000&q=85"
    },
    {
        id: "nuit",
        nom: "Village illuminé",
        description: "Des maisons éclairées dans la nuit.",
        prix: 25,
        image: "https://images.unsplash.com/photo-1774980736288-cf0bfe08a605?auto=format&fit=crop&w=2000&q=85"
    },
    {
        id: "noel",
        nom: "Nuit de Noël",
        description: "Une cabane au milieu d'une forêt enneigée.",
        prix: 30,
        image: "https://images.unsplash.com/photo-1677350840522-ad55f426d048?auto=format&fit=crop&w=2000&q=85"
    }
];

const palettesDisponibles = [
    {
        id: "classique",
        nom: "Classique",
        description: "Le vert sapin et le papier crème.",
        prix: 0,
        couleurs: ["#365443", "#f5eedf", "#b49a6c"]
    },
    {
        id: "glace",
        nom: "Hiver glacé",
        description: "Des nuances de bleu et de blanc.",
        prix: 8,
        couleurs: ["#58758b", "#edf3f4", "#a9bac5"]
    },
    {
        id: "rose",
        nom: "Noël poudré",
        description: "Des tons roses et doux.",
        prix: 10,
        couleurs: ["#9b6e70", "#f5e9e3", "#c79c9b"]
    },
    {
        id: "nuit",
        nom: "Nuit étoilée",
        description: "Un bleu profond et des touches dorées.",
        prix: 12,
        couleurs: ["#263b58", "#eee9dc", "#c5a96c"]
    }
];

const decorationsDisponibles = [
    { id: "sapin", nom: "Sapin", image: "decorations/sapin.png" },
    { id: "traineau", nom: "Traîneau", image: "decorations/traineau.png" },
    { id: "cadeaux", nom: "Cadeaux", image: "decorations/cadeaux.png" },
    { id: "noeud", nom: "Nœud", image: "decorations/noeud.png" },
    { id: "renne", nom: "Renne", image: "decorations/renne.png" }
];

function personnalisationParDefaut() {
    return {
        fondActuel: "aucun",
        fondsPossedes: [],
        paletteActuelle: "classique",
        palettesPossedees: ["classique"],
        decorations: []
    };
}

function chargerPersonnalisation() {
    try {
        const sauvegarde = JSON.parse(
            localStorage.getItem(CLE_PERSONNALISATION) || "null"
        );

        if (!sauvegarde || typeof sauvegarde !== "object") {
            return personnalisationParDefaut();
        }

        return {
            ...personnalisationParDefaut(),
            ...sauvegarde,
            fondsPossedes: Array.isArray(sauvegarde.fondsPossedes)
                ? sauvegarde.fondsPossedes
                : [],
            palettesPossedees: Array.isArray(sauvegarde.palettesPossedees)
                ? sauvegarde.palettesPossedees
                : ["classique"],
            decorations: Array.isArray(sauvegarde.decorations)
                ? sauvegarde.decorations
                : []
        };
    } catch (erreur) {
        return personnalisationParDefaut();
    }
}

let personnalisation = chargerPersonnalisation();

function sauvegarderPersonnalisation() {
    localStorage.setItem(
        CLE_PERSONNALISATION,
        JSON.stringify(personnalisation)
    );
}

function lireSoldeFlocons() {
    return Math.max(
        0,
        Number.parseInt(localStorage.getItem(CLE_FLOCONS) || "0", 10) || 0
    );
}

function modifierSoldeFlocons(nouveauSolde) {
    localStorage.setItem(CLE_FLOCONS, String(Math.max(0, nouveauSolde)));
}

function joursDecouverts() {
    try {
        const jours = JSON.parse(localStorage.getItem(CLE_JOURS) || "[]");

        if (!Array.isArray(jours)) {
            return [];
        }

        return jours.map(Number);
    } catch (erreur) {
        return [];
    }
}

/* =========================================
   APPLICATION SUR LE CALENDRIER
========================================= */

function appliquerPersonnalisationCalendrier() {
    const pageScrapbook = document.querySelector(".page-scrapbook");

    if (!pageScrapbook) {
        return;
    }

    const anciensFonds = [
        "palette-classique",
        "palette-glace",
        "palette-rose",
        "palette-nuit"
    ];

    pageScrapbook.classList.remove(...anciensFonds);
    pageScrapbook.classList.add(
        "palette-" + personnalisation.paletteActuelle
    );

    let fond = document.getElementById("fond-personnalise");

    if (!fond) {
        fond = document.createElement("div");
        fond.id = "fond-personnalise";
        document.body.prepend(fond);
    }

    const fondChoisi = fondsDisponibles.find(
        element => element.id === personnalisation.fondActuel
    );

    fond.style.backgroundImage = fondChoisi
        ? `url("${fondChoisi.image}")`
        : "none";

    let couche = document.getElementById("decorations-personnalisees");

    if (!couche) {
        couche = document.createElement("div");
        couche.id = "decorations-personnalisees";
        document.body.appendChild(couche);
    }

    couche.innerHTML = "";

    personnalisation.decorations.forEach(decoration => {
        const modele = decorationsDisponibles.find(
            element => element.id === decoration.type
        );

        if (!modele) {
            return;
        }

        const image = document.createElement("img");

        image.src = modele.image;
        image.alt = "";
        image.draggable = false;

        image.style.left = `${decoration.x}%`;
        image.style.top = `${decoration.y}%`;
        image.style.width = `${decoration.taille}px`;
        image.style.zIndex = decoration.z || 1;
        image.style.setProperty(
            "--rotation",
            `${decoration.rotation || 0}deg`
        );

        couche.appendChild(image);
    });
}

/* =========================================
   BOUTIQUE : DÉBLOCAGE
========================================= */

function initialiserBoutique() {
    const verrou = document.getElementById("boutique-verrouillee");
    const contenu = document.getElementById("boutique-contenu");

    if (!verrou || !contenu) {
        return;
    }

    const boutiqueDebloquee = joursDecouverts().includes(10);

    verrou.hidden = boutiqueDebloquee;
    contenu.hidden = !boutiqueDebloquee;

    if (!boutiqueDebloquee) {
        return;
    }

    actualiserSolde();
    afficherFonds();
    afficherPalettes();
    initialiserEditeur();
}

function actualiserSolde() {
    const affichage = document.getElementById("solde-flocons");

    if (affichage) {
        affichage.textContent = lireSoldeFlocons();
    }
}

/* =========================================
   BOUTIQUE : FONDS
========================================= */

function afficherFonds() {
    const liste = document.getElementById("liste-fonds");

    if (!liste) {
        return;
    }

    liste.innerHTML = "";

    fondsDisponibles.forEach(fond => {
        const possede = personnalisation.fondsPossedes.includes(fond.id);
        const actuel = personnalisation.fondActuel === fond.id;

        const carte = document.createElement("article");
        carte.className = "carte-fond";

        carte.innerHTML = `
            <div class="apercu-fond-image"
                 style="background-image: url('${fond.image}')">
            </div>

            <div class="infos-fond">
                ${actuel ? '<span class="etiquette-actuelle">Fond actuel</span>' : ""}
                <h3>${fond.nom}</h3>
                <p>${fond.description}</p>
                <button class="boutique-bouton"
                        type="button"
                        data-fond="${fond.id}"
                        ${actuel ? "disabled" : ""}>
                    ${actuel ? "Déjà sélectionné" : possede ? "Utiliser ce fond" : `Acheter · ${fond.prix} ❄`}
                </button>
            </div>
        `;

        liste.appendChild(carte);
    });
}

function choisirFond(id) {
    const fond = fondsDisponibles.find(element => element.id === id);

    if (!fond) {
        return;
    }

    const possede = personnalisation.fondsPossedes.includes(id);

    if (!possede) {
        const solde = lireSoldeFlocons();

        if (solde < fond.prix) {
            alert("Tu n'as pas assez de flocons pour acheter ce fond. ♡");
            return;
        }

        modifierSoldeFlocons(solde - fond.prix);
        personnalisation.fondsPossedes.push(id);
    }

    personnalisation.fondActuel = id;

    sauvegarderPersonnalisation();
    actualiserSolde();
    afficherFonds();
}

/* =========================================
   BOUTIQUE : PALETTES
========================================= */

function afficherPalettes() {
    const liste = document.getElementById("liste-palettes");

    if (!liste) {
        return;
    }

    liste.innerHTML = "";

    palettesDisponibles.forEach(palette => {
        const possede = personnalisation.palettesPossedees.includes(palette.id);
        const actuelle = personnalisation.paletteActuelle === palette.id;

        const carte = document.createElement("article");
        carte.className = "carte-palette";

        carte.innerHTML = `
            <div class="apercu-palette">
                ${palette.couleurs.map(couleur =>
                    `<span style="background:${couleur}"></span>`
                ).join("")}
            </div>

            <div class="infos-palette">
                ${actuelle ? '<span class="etiquette-actuelle">Palette actuelle</span>' : ""}
                <h3>${palette.nom}</h3>
                <p>${palette.description}</p>
                <button class="boutique-bouton"
                        type="button"
                        data-palette="${palette.id}"
                        ${actuelle ? "disabled" : ""}>
                    ${actuelle ? "Déjà sélectionnée" : possede ? "Utiliser cette palette" : `Acheter · ${palette.prix} ❄`}
                </button>
            </div>
        `;

        liste.appendChild(carte);
    });
}

function choisirPalette(id) {
    const palette = palettesDisponibles.find(
        element => element.id === id
    );

    if (!palette) {
        return;
    }

    const possede = personnalisation.palettesPossedees.includes(id);

    if (!possede) {
        const solde = lireSoldeFlocons();

        if (solde < palette.prix) {
            alert("Tu n'as pas assez de flocons pour acheter cette palette. ♡");
            return;
        }

        modifierSoldeFlocons(solde - palette.prix);
        personnalisation.palettesPossedees.push(id);
    }

    personnalisation.paletteActuelle = id;

    sauvegarderPersonnalisation();
    actualiserSolde();
    afficherPalettes();
}

/* =========================================
   ÉDITEUR DE DÉCORATIONS
========================================= */

function initialiserEditeur() {
    const boutonOuvrir = document.getElementById("ouvrir-editeur");
    const overlay = document.getElementById("editeur-overlay");
    const boutonFermer = document.getElementById("fermer-editeur");
    const zone = document.getElementById("zone-edition");
    const select = document.getElementById("choix-sticker");
    const boutonAjouter = document.getElementById("ajouter-sticker");
    const boutonSauvegarder = document.getElementById("sauvegarder-editeur");
    const taille = document.getElementById("taille-sticker");
    const rotation = document.getElementById("rotation-sticker");
    const boutonSupprimer = document.getElementById("supprimer-sticker");
    const boutonDevant = document.getElementById("sticker-devant");
    const boutonDerriere = document.getElementById("sticker-derriere");
    const info = document.getElementById("editeur-selection-info");

    if (!boutonOuvrir || !overlay || !zone) {
        return;
    }

    let selection = null;

    select.innerHTML = decorationsDisponibles.map(decoration => `
        <option value="${decoration.id}">${decoration.nom}</option>
    `).join("");

    function fondApercu() {
        const fond = fondsDisponibles.find(
            element => element.id === personnalisation.fondActuel
        );

        zone.style.backgroundImage = fond
            ? `url("${fond.image}")`
            : "linear-gradient(135deg, #dce8e9, #f3eee2)";
    }

    function decorationSelectionnee() {
        return personnalisation.decorations.find(
            decoration => decoration.id === selection
        );
    }

    function mettreAJourReglages() {
        const decoration = decorationSelectionnee();
        const desactive = !decoration;

        taille.disabled = desactive;
        rotation.disabled = desactive;
        boutonSupprimer.disabled = desactive;
        boutonDevant.disabled = desactive;
        boutonDerriere.disabled = desactive;

        if (decoration) {
            taille.value = decoration.taille;
            rotation.value = decoration.rotation;
            info.textContent = "Décoration sélectionnée : déplace-la directement.";
        } else {
            info.textContent = "Ajoute une décoration pour commencer.";
        }

        zone.querySelectorAll(".sticker-editeur").forEach(image => {
            image.classList.toggle(
                "selectionne",
                image.dataset.id === selection
            );
        });
    }

    function rendreDecorations() {
        zone.querySelectorAll(".sticker-editeur").forEach(
            image => image.remove()
        );

        personnalisation.decorations
            .slice()
            .sort((a, b) => (a.z || 1) - (b.z || 1))
            .forEach(decoration => {
                const modele = decorationsDisponibles.find(
                    element => element.id === decoration.type
                );

                if (!modele) {
                    return;
                }

                const image = document.createElement("img");

                image.src = modele.image;
                image.alt = modele.nom;
                image.className = "sticker-editeur";
                image.dataset.id = decoration.id;
                image.draggable = false;

                image.style.left = `${decoration.x}%`;
                image.style.top = `${decoration.y}%`;
                image.style.width = `${decoration.taille}px`;
                image.style.zIndex = decoration.z || 1;
                image.style.setProperty(
                    "--rotation",
                    `${decoration.rotation || 0}deg`
                );

                image.addEventListener("pointerdown", commencerDeplacement);

                zone.appendChild(image);
            });

        mettreAJourReglages();
    }

    function commencerDeplacement(evenement) {
        evenement.preventDefault();

        selection = evenement.currentTarget.dataset.id;

        const image = evenement.currentTarget;
        const decoration = decorationSelectionnee();

        if (!decoration) {
            return;
        }

        image.setPointerCapture(evenement.pointerId);
        mettreAJourReglages();

        function deplacer(e) {
            const rectangle = zone.getBoundingClientRect();

            const x = ((e.clientX - rectangle.left) / rectangle.width) * 100;
            const y = ((e.clientY - rectangle.top) / rectangle.height) * 100;

            decoration.x = Math.min(98, Math.max(2, x));
            decoration.y = Math.min(98, Math.max(2, y));

            image.style.left = `${decoration.x}%`;
            image.style.top = `${decoration.y}%`;

            sauvegarderPersonnalisation();
        }

        function terminer() {
            image.removeEventListener("pointermove", deplacer);
            image.removeEventListener("pointerup", terminer);
            image.removeEventListener("pointercancel", terminer);
        }

        image.addEventListener("pointermove", deplacer);
        image.addEventListener("pointerup", terminer);
        image.addEventListener("pointercancel", terminer);
    }

    function ouvrirEditeur() {
        overlay.hidden = false;
        selection = null;
        fondApercu();
        rendreDecorations();
        document.body.style.overflow = "hidden";
    }

    function fermerEditeur() {
        overlay.hidden = true;
        document.body.style.overflow = "";
    }

    boutonOuvrir.addEventListener("click", ouvrirEditeur);
    boutonFermer.addEventListener("click", fermerEditeur);

    boutonAjouter.addEventListener("click", () => {
        const type = select.value;

        const prochainePosition = 18 + (
            personnalisation.decorations.length % 4
        ) * 18;

        const nouveau = {
            id: String(Date.now()) + String(Math.random()).slice(2),
            type: type,
            x: Math.min(85, prochainePosition),
            y: Math.min(85, 25 + personnalisation.decorations.length * 8),
            taille: 110,
            rotation: 0,
            z: personnalisation.decorations.length + 1
        };

        personnalisation.decorations.push(nouveau);
        selection = nouveau.id;

        rendreDecorations();
        sauvegarderPersonnalisation();
    });

    taille.addEventListener("input", () => {
        const decoration = decorationSelectionnee();

        if (!decoration) {
            return;
        }

        decoration.taille = Number(taille.value);

        const image = zone.querySelector(
            `[data-id="${selection}"]`
        );

        if (image) {
            image.style.width = `${decoration.taille}px`;
        }

        sauvegarderPersonnalisation();
    });

    rotation.addEventListener("input", () => {
        const decoration = decorationSelectionnee();

        if (!decoration) {
            return;
        }

        decoration.rotation = Number(rotation.value);

        const image = zone.querySelector(
            `[data-id="${selection}"]`
        );

        if (image) {
            image.style.setProperty(
                "--rotation",
                `${decoration.rotation}deg`
            );
        }

        sauvegarderPersonnalisation();
    });

    boutonSupprimer.addEventListener("click", () => {
        personnalisation.decorations =
            personnalisation.decorations.filter(
                decoration => decoration.id !== selection
            );

        selection = null;
        rendreDecorations();
        sauvegarderPersonnalisation();
    });

    boutonDevant.addEventListener("click", () => {
        const decoration = decorationSelectionnee();

        if (!decoration) {
            return;
        }

        const maximum = Math.max(
            0,
            ...personnalisation.decorations.map(element => element.z || 1)
        );

        decoration.z = maximum + 1;
        rendreDecorations();
        sauvegarderPersonnalisation();
    });

    boutonDerriere.addEventListener("click", () => {
        const decoration = decorationSelectionnee();

        if (!decoration) {
            return;
        }

        const minimum = Math.min(
            ...personnalisation.decorations.map(element => element.z || 1)
        );

        decoration.z = minimum - 1;
        rendreDecorations();
        sauvegarderPersonnalisation();
    });

    boutonSauvegarder.addEventListener("click", () => {
        sauvegarderPersonnalisation();
        fermerEditeur();
    });

    fondApercu();
    rendreDecorations();
}

/* =========================================
   ÉVÉNEMENTS DE LA BOUTIQUE
========================================= */

document.addEventListener("click", evenement => {
    const boutonFond = evenement.target.closest("[data-fond]");
    const boutonPalette = evenement.target.closest("[data-palette]");

    if (boutonFond) {
        choisirFond(boutonFond.dataset.fond);
    }

    if (boutonPalette) {
        choisirPalette(boutonPalette.dataset.palette);
    }
});

/* =========================================
   DÉMARRAGE
========================================= */
document.addEventListener("DOMContentLoaded", () => {
    appliquerPersonnalisationCalendrier();
    initialiserBoutique();

    const retirerFond = document.getElementById("retirer-fond");

    if (retirerFond) {
        retirerFond.addEventListener("click", () => {
            personnalisation.fondActuel = "aucun";

            sauvegarderPersonnalisation();
            afficherFonds();
        });
    }
});
});
