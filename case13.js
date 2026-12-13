
const CLE_NOUALA = "nouala_case13_2026";

const etatInitial = {
    faim: 35,
    bonheur: 70,
    energie: 75,
    moments: 0,
    affection: 0,
    souvenirs: {
        nourrir: false,
        jouer: false,
        caliner: false,
        dormir: false
    }
};

function chargerNouala() {
    try {
        const sauvegarde = JSON.parse(localStorage.getItem(CLE_NOUALA));

        if (!sauvegarde || typeof sauvegarde !== "object") {
            return structuredClone(etatInitial);
        }

        return {
            ...structuredClone(etatInitial),
            ...sauvegarde,
            souvenirs: {
                ...etatInitial.souvenirs,
                ...(sauvegarde.souvenirs || {})
            }
        };
    } catch (erreur) {
        return structuredClone(etatInitial);
    }
}

let nouala = chargerNouala();

const phoque = document.getElementById("phoque");
const bulle = document.getElementById("bulle-nouala");
const coeurFlottant = document.getElementById("coeur-flottant");

function sauvegarder() {
    localStorage.setItem(CLE_NOUALA, JSON.stringify(nouala));
}

function limiter(valeur) {
    return Math.max(0, Math.min(100, valeur));
}

function mettreAJourJauge(nom, valeur) {
    document.getElementById(`jauge-${nom}`).style.width = `${valeur}%`;
    document.getElementById(`texte-${nom}`).textContent = `${valeur} %`;
}

function afficherMessage(message) {
    bulle.textContent = message;
}

function afficherExpression() {
    phoque.classList.remove("dodo", "heureux", "content");

    if (nouala.energie <= 20) {
        phoque.classList.add("dodo");
    } else if (nouala.bonheur >= 85) {
        phoque.classList.add("heureux");
    } else if (nouala.bonheur >= 60) {
        phoque.classList.add("content");
    }
}

function afficherSouvenirs() {
    const correspondances = {
        nourrir: "souvenir1",
        jouer: "souvenir2",
        caliner: "souvenir3",
        dormir: "souvenir4"
    };

    for (const [action, identifiant] of Object.entries(correspondances)) {
        const element = document.getElementById(identifiant);
        element.classList.toggle("verrouille", !nouala.souvenirs[action]);
    }
}

function afficherProgression() {
    const progression = Math.min(100, nouala.affection);

    document.getElementById("progression-affection").style.width =
        `${progression}%`;

    document.getElementById("compteur-moments").textContent =
        `${nouala.moments} moment${nouala.moments > 1 ? "s" : ""}`;

    const texte = document.getElementById("texte-progression");

    if (nouala.affection >= 100) {
        texte.textContent =
            "Vous êtes devenues inséparables ! Nouala a trouvé sa personne préférée. ♡";
    } else if (nouala.affection >= 70) {
        texte.textContent =
            "Nouala adore passer du temps avec toi. Votre complicité grandit !";
    } else if (nouala.affection >= 35) {
        texte.textContent =
            "Nouala commence à beaucoup s'attacher à toi. Continuez à créer des souvenirs !";
    } else if (nouala.affection > 0) {
        texte.textContent =
            "C'est le début d'une jolie amitié. Nouala apprend à te connaître.";
    } else {
        texte.textContent =
            "Prenez soin de Nouala pour créer de jolis souvenirs.";
    }
}

function actualiser() {
    mettreAJourJauge("faim", nouala.faim);
    mettreAJourJauge("bonheur", nouala.bonheur);
    mettreAJourJauge("energie", nouala.energie);

    afficherExpression();
    afficherSouvenirs();
    afficherProgression();
}

function faireAction(action) {
    const actions = {
        nourrir: {
            message: [
                "Miam miam ! C'était délicieux ! 🐟",
                "Encore un p'tit poisson ? Merciii !",
                "J'adore les poissons ! Tu le savais ?",
                "POISSONNNNNNN"
            ],
            changement: { faim: -30, bonheur: 7, energie: 3 },
            affection: 8
        },

        jouer: {
            message: [
                "HIIII ! C'est trop amusant ! 🫧",
                "Attrape-moi si tu peux !",
                "Encore une partie, s'il te plaît !",
                "Je m'amuse tellement avec toi eheheh !"
            ],
            changement: { faim: 8, bonheur: 22, energie: -15 },
            affection: 12
        },

        caliner: {
            message: [
                "Ohhh... j'adore les câlins. ♡",
                "Tu es toute douce...",
                "Je crois que je t'aime beaucoup, toi.",
                "Tu es une femme incroyable !"
            ],
            changement: { faim: 2, bonheur: 15, energie: 5 },
            affection: 15
        },

        dormir: {
            message: [
                "Bonne nuit... à tout à l'heure. 🌙",
                "Zzz... merci pour ce petit nid douillet.",
                "Je vais faire de beaux rêves !",
                "Je vais ronfler comme toi !"
            ],
            changement: { faim: 5, bonheur: 5, energie: 30 },
            affection: 8
        }
    };

    const choix = actions[action];

    if (!choix) return;

    if (action === "nourrir" && nouala.faim <= 0) {
        afficherMessage("Je n'ai plus faim... mais merci ! ♡");
        return;
    }

    if (action === "jouer" && nouala.energie < 15) {
        afficherMessage("Je suis trop fatigué pour jouer... On fait un câlin ?");
        return;
    }

    if (action === "dormir" && nouala.energie >= 95) {
        afficherMessage("Je ne suis pas encore fatigué ! Jouons un peu ?");
        return;
    }

    const premierSouvenir = !nouala.souvenirs[action];

    nouala.faim = limiter(nouala.faim + choix.changement.faim);
    nouala.bonheur = limiter(nouala.bonheur + choix.changement.bonheur);
    nouala.energie = limiter(nouala.energie + choix.changement.energie);

    nouala.moments += 1;
    nouala.affection = limiter(nouala.affection + choix.affection);
    nouala.souvenirs[action] = true;

    const messages = choix.message;
    const message = messages[Math.floor(Math.random() * messages.length)];

    if (premierSouvenir) {
        afficherMessage(`Notre premier souvenir ensemble ! ${message}`);
    } else {
        afficherMessage(message);
    }

    if (action === "caliner") {
        phoque.classList.remove("heureux");
        void phoque.offsetWidth;
        phoque.classList.add("heureux");
    }

    if (action === "jouer") {
        phoque.classList.remove("heureux");
        void phoque.offsetWidth;
        phoque.classList.add("heureux");
    }

    actualiser();
    sauvegarder();
}

document.getElementById("nourrir").addEventListener("click", () => {
    faireAction("nourrir");
});

document.getElementById("jouer").addEventListener("click", () => {
    faireAction("jouer");
});

document.getElementById("caliner").addEventListener("click", () => {
    faireAction("caliner");
});

document.getElementById("dormir").addEventListener("click", () => {
    faireAction("dormir");
});

actualiser();
