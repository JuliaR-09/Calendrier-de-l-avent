
const $ = (id) => document.getElementById(id);

const accueil = $("accueil");
const jeu = $("jeu");

let enigmeActuelle = 1;

function afficherEnigme(numero) {
    enigmeActuelle = numero;

    for (let i = 1; i <= 4; i++) {
        $("enigme" + i).hidden = i !== numero;
    }

    $("progression-label").textContent = `Énigme ${numero} sur 4`;
    $("progression-pourcentage").textContent =
        Math.round((numero - 1) / 4 * 100) + "%";

    $("progression-barre").style.width =
        ((numero - 1) / 4 * 100) + "%";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function message(id, texte, succes = false) {
    const element = $(id);
    element.textContent = texte;
    element.classList.toggle("succes", succes);
}

function normaliser(texte) {
    return texte
        .trim()
        .toUpperCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^A-Z]/g, "");
}

$("commencer").addEventListener("click", () => {
    accueil.hidden = true;
    jeu.hidden = false;
    afficherEnigme(1);
});

// INDICES
const indices = {
    1: [
        "Les trois mots sont des surnoms.",
        "Le premier commence par NOU, le deuxième par KO et le troisième par NOU."
    ],
    2: [
        "Relis bien chaque date et cherche les événements dans l'ordre de votre histoire.",
        "Le week-end au Breuil correspond à une période de plusieurs jours : 16 au 19 octobre."
    ],
    3: [
        "Commence par la première équation : trois cadeaux identiques font 21.",
        "Une fois la valeur du cadeau trouvée, utilise-la dans les trois autres équations."
    ],
    4: [
        "Le plus grand mot de la première énigme est NOUNOURS. Compte ses lettres.",
        "Pour le deuxième chiffre, compte combien de souvenirs ont lieu en mai. Pour le dernier, utilise 6 - 6 + 5."
    ]
};

const compteurIndices = { 1: 0, 2: 0, 3: 0, 4: 0 };

document.querySelectorAll("[data-hint]").forEach(bouton => {
    bouton.addEventListener("click", () => {
        const numero = Number(bouton.dataset.hint);
        const liste = indices[numero];
        const element = $("indice" + numero);

        const index = Math.min(compteurIndices[numero], liste.length - 1);
        element.textContent = liste[index];
        element.hidden = false;

        compteurIndices[numero]++;
    });
});

// ÉNIGME 1 : ANAGRAMMES
$("verifier1").addEventListener("click", () => {
    const reponses = [
        normaliser($("mot1").value),
        normaliser($("mot2").value),
        normaliser($("mot3").value)
    ];

    const attendues = ["NOUNOURS", "KOALA", "NOUALA"];

    const correct =
        reponses.length === 3 &&
        new Set(reponses).size === 3 &&
        attendues.every(mot => reponses.includes(mot));

    if (correct) {
        message("message1", "Bravo ! Tu as retrouvé les trois mots. ♡", true);
        $("suite1").hidden = false;
    } else {
        message("message1", "Ce n'est pas encore ça… Réessaie, tu vas y arriver !");
    }
});

$("sapin").addEventListener("click", () => {
    afficherEnigme(2);
});

// ÉNIGME 2 : SOUVENIRS
const bonnesDates = {
    souvenir1: "21-05",
    souvenir2: "12-12",
    souvenir3: "30-05",
    souvenir4: "13-02",
    souvenir5: "16-10"
};

$("verifier2").addEventListener("click", () => {
    const ids = Object.keys(bonnesDates);
    const toutesRemplies = ids.every(id => $(id).value !== "");

    if (!toutesRemplies) {
        message("message2", "Il manque encore quelques dates !");
        return;
    }

    const correctes = ids.filter(id => $(id).value === bonnesDates[id]).length;

    if (correctes === 5) {
        message("message2", "5 sur 5 ! Tu connais parfaitement notre histoire. ♡", true);
        $("suite2").hidden = false;
    } else {
        message(
            "message2",
            `${correctes} bonne(s) association(s) sur 5. Certaines dates sont encore mélangées !`
        );
    }
});

$("continuer2").addEventListener("click", () => afficherEnigme(3));

// ÉNIGME 3 : ÉQUATIONS
$("verifier3").addEventListener("click", () => {
    const valeurs = {
        cadeau: 7,
        arbre: 6,
        etoile: 5,
        flocon: 6
    };

    const correct = Object.entries(valeurs).every(
        ([id, valeur]) => $(id).value.trim() === String(valeur)
    );

    if (correct) {
        message("message3", "Toutes les valeurs sont correctes !", true);
        $("suite3").hidden = false;
    } else {
        message("message3", "Il y a une erreur dans tes calculs. Vérifie les équations !");
    }
});

$("continuer3").addEventListener("click", () => afficherEnigme(4));

// ÉNIGME 4 : CODE FINAL
$("verifier4").addEventListener("click", () => {
    const code = $("codeFinal").value.trim();

    if (code === "855") {
        message("message4", "Le code est correct ! Le cadeau est à toi. ♡", true);
        ouvrirCoffre();
    } else {
        message("message4", "Le coffre reste fermé… Vérifie tes calculs et réessaie !");
    }
});

function ouvrirCoffre() {
    afficherEnigme(4);

    $("verifier4").disabled = true;
    $("codeFinal").disabled = true;

    setTimeout(() => {
        for (let i = 1; i <= 4; i++) {
            $("enigme" + i).hidden = true;
        }

        $("progression-label").textContent = "Enquête terminée !";
        $("progression-pourcentage").textContent = "100 %";
        $("progression-barre").style.width = "100%";

        $("recompense").hidden = false;

        setTimeout(() => {
            $("coffre").classList.add("ouvert");
            $("texte-ouverture").textContent =
                "Le cadeau était bien là… ♡";

            setTimeout(() => {
                $("photo-finale").hidden = false;
                $("texte-ouverture").textContent =
                    "Et voici ton véritable cadeau !";
            }, 1500);
        }, 500);

        window.scrollTo({ top: 0, behavior: "smooth" });
    }, 900);
}
