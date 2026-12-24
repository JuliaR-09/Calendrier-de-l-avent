
/* =========================================
   SCRAPBOOK - CALENDRIER DE L'AVENT
========================================= */

// Pour tester : mettre un nombre entre 1 et 24.
// Pour le fonctionnement normal : laisser null.
const jourTest = null;


// Récupérer les deux pages
const pageGauche = document.getElementById("scrapbook-gauche");
const pageDroite = document.getElementById("scrapbook-droite");


if (pageGauche && pageDroite) {

    /* =====================================
       1. SAUVEGARDE
    ===================================== */

    const cleSauvegarde = "calendrierAvent2026";

    function chargerJoursDecouverts() {

        try {
            const sauvegarde = localStorage.getItem(cleSauvegarde);

            if (!sauvegarde) {
                return [];
            }

            const donnees = JSON.parse(sauvegarde);

            if (!Array.isArray(donnees)) {
                return [];
            }

            return donnees.filter(
                jour => Number.isInteger(jour) && jour >= 1 && jour <= 24
            );

        } catch (erreur) {

            console.error("Impossible de charger la sauvegarde :", erreur);
            return [];

        }
    }

    let joursDecouverts = chargerJoursDecouverts();


    function sauvegarderJoursDecouverts() {

        try {
            localStorage.setItem(
                cleSauvegarde,
                JSON.stringify(joursDecouverts)
            );

        } catch (erreur) {

            console.error("Impossible de sauvegarder :", erreur);

        }
    }


    function ajouterJourDecouvert(jour) {

        if (!joursDecouverts.includes(jour)) {

            joursDecouverts.push(jour);

            joursDecouverts.sort((a, b) => a - b);

            sauvegarderJoursDecouverts();

        }

    }


    /* =====================================
       2. DÉTERMINER LE JOUR ACTUEL
    ===================================== */

    function obtenirJourActuel() {

        if (jourTest !== null) {
            return jourTest;
        }

        const maintenant = new Date();
        const annee = maintenant.getFullYear();
        const mois = maintenant.getMonth();

        if (annee < 2026 || (annee === 2026 && mois < 11)) {
            return 0;
        }

        if (annee === 2026 && mois === 11) {
            return Math.min(maintenant.getDate(), 24);
        }

        return 24;
    }

    const jourActuel = obtenirJourActuel();


    /* =====================================
       3. ORDRE DES CASES
    ===================================== */

    const joursGauche = [
        7, 2, 14,
        1, 19, 5,
        11, 23, 3,
        16, 9, 21
    ];

    const joursDroite = [
        12, 4, 18,
        6, 24, 10,
        15, 8, 22,
        13, 20, 17
    ];


    /* =====================================
       4. DÉCORATIONS
    ===================================== */

    const styles = [
        "papier",
        "vert",
        "rose",
        "clair"
    ];

    const icones = [
        "✉",
        "♡",
        "✧",
        "❀",
        "☆"
    ];


    /* =====================================
       5. DATE ACTUELLE
    ===================================== */

    const texteDate = document.getElementById("date-actuelle");

    if (jourActuel === 0) {

        texteDate.textContent =
            "Rendez-vous le 1er décembre pour commencer ♡";

    } else {

        texteDate.textContent =
            `Les surprises jusqu'au jour ${jourActuel} sont disponibles ♡`;

    }


    /* =====================================
       6. FENÊTRE DES CADEAUX
    ===================================== */

    const fenetre = document.getElementById("fenetre-cadeau");
    const boutonFermer = document.getElementById("fermer-cadeau");
    const fondFlou = document.getElementById("fond-flou");


    function ouvrirFenetre(jour) {

        document.getElementById("jour-cadeau").textContent =
            `${jour.toString().padStart(2, "0")} DÉCEMBRE`;

        const titreCadeau = document.getElementById("titre-cadeau");
        const contenuCadeau = document.getElementById("contenu-cadeau");

        if (jour === 1) {
            titreCadeau.textContent = "Pour ma femme ♡";

            contenuCadeau.innerHTML = `
                <p>Coucou mon amoureuse,</p>

                <p>
                    Petite surprise légèrement en retard, mais voici ton calendrier de l'Avent à toi ♥️
                </p>

                <p>
                    Chaque jour, tu auras une petite case à ouvrir, avec quelque chose à faire, à lire ou à découvrir !
                </p>

                <p>
                    Tu as aussi la possibilité de personnaliser ton calendrier
                    en gagnant des flocons grâce aux mini-jeux. Chaque jeu est
                    jouable une seule fois par jour et te rapporte entre 3 et
                    5 flocons, selon la difficulté choisie.
                </p>

                <p>
                    Tu pourras ensuite utiliser tes flocons pour débloquer de
                    nouvelles personnalisations et rendre ce petit calendrier
                    encore plus à ton goût !
                </p>

                <p>
                    Profite bien de ce calendrier et hésite pas si tu as des
                    questions !
                </p>

                <p class="lettre-signature">Je t'aime ♥️</p>
            `;

        } else if (jour === 2) {
            titreCadeau.textContent = "Tout ce qui te représente pour moi ♡";
            lancerMotsMeles();

        } else if (jour === 3) {
             titreCadeau.textContent = "Quelques mots pour toi...";

             contenuCadeau.innerHTML = `
                 <p>
                     Mon amour, je sais que je t'écris trop peu de déclarations et j'en suis désolée, mais ce calendrier va être l'occasion de te montrer tout ce que je ressens pour toi.
                 </p>

                 <p>
                     J'aimerais que tu saches que je t'aime vraiment très fort et que, bien que je ne sois pas aussi démonstrative que toi, je n'en suis pas moins sincère. Je te le montre plus dans les regards, moins dans les mots, mais je sais que tu en as besoin alors je le ferai plus souvent. Parce que pour toi, je ferais tout, et crois-moi, ce n'est pas une contrainte pour moi que de t'écrire ce que je ressens.
                 </p>

                 <p>
                     Je t'aime d'un amour fort et sincère et je ne te remercierai jamais assez d'être restée malgré mes doutes et le mal que j'ai pu te faire pendant cette période.
                 </p>

                 <p>
                     J'aimerais aussi que tu saches que je suis fière de toi, de la femme que tu es, du courage et de la force que tu as, même si tu n'en as pas forcément conscience...
                 </p>

                 <p>
                     Je sais que tu me dis souvent que je suis talentueuse, mais tu oublies que tu l'es tout autant. Rien que le calendrier de l'Avent que tu m'as fait en est la preuve. Tu fais des trésors avec tes mains et je le pense sincèrement : tu es douée, mon chat, et ça ne se limite pas au scrapbooking.
                 </p>

                 <p>
                     Je vais m'arrêter là parce que je ne veux pas courir le risque de te faire pleurer (😉), mais sache que je suis très très très amoureuse de toi Jade et je ne te le répéterai jamais assez.
                 </p>

                 <p class="lettre-signature">
                     Je t'aime ❤️
                 </p>
             `;

    } else if (jour === 4) {
        titreCadeau.textContent = "BISCOTTOS TCG — Édition limitée";

        contenuCadeau.innerHTML = `
            <div class="booster-container">

                <p class="booster-intro">
                    Une collection exceptionnelle vient d'être découverte...
                    <br>
                    5 cartes. 3 niveaux de rareté.
                    <br>
                    À toi de les découvrir ! ♥
                </p>

                <div class="booster-pack" id="booster-pack">
                    <div class="booster-logo">BISCOTTOS<br><span>TCG</span></div>
                    <div class="booster-decoration">✦ ★ ✦</div>
                    <p>ÉDITION LIMITÉE</p>
                    <button id="ouvrir-booster" class="bouton-booster">
                        OUVRIR LE BOOSTER
                    </button>
                </div>

                <div id="ouverture-cartes" class="ouverture-cartes">

                    <p id="numero-carte" class="numero-carte"></p>

                    <div id="carte-revelation" class="carte-revelation">
                        <div class="carte-revelation-interieur">

                            <div class="carte-dos">
                                <div class="dos-logo">BISCOTTOS</div>
                                <div class="dos-etoiles">✦ ★ ✦</div>
                                <span>TCG</span>
                                <small>ÉDITION LIMITÉE</small>
                            </div>

                            <div class="carte-face" id="carte-face"></div>

                        </div>
                    </div>

                    <p id="instruction-carte" class="instruction-carte">
                        Clique sur la carte pour la révéler !
                    </p>

                    <button id="carte-suivante" class="bouton-booster" style="display:none;">
                        CARTE SUIVANTE →
                    </button>

                </div>

                <div id="collection-biscottos" class="collection-biscottos">
                    <h3>Ta collection ♡</h3>

                    <div id="cartes-collection" class="cartes-biscottos"></div>

                    <p id="collection-fin" class="collection-fin" style="display:none;">
                        Collection complète !<br>
                        Tu as réussi à obtenir les 5 cartes...
                        même la légendaire ! ❤️
                    </p>
                </div>

            </div>
        `;

        const cartes = [
            {
                nom: "ROXY",
                description: "Roxy contre le monde 👑",
                rarete: "RARE ✦",
                classe: "rare",
                image: "images/roxy-rare-1.jpg"
            },
            {
                nom: "ROXY",
                description: "Roxy in Shape 🏋🏻‍♂️",
                rarete: "RARE ✦",
                classe: "rare",
                image: "images/roxy-rare-2.jpg"
            },
            {
                nom: "ROXY",
                description: "Roxy, la prédatrice ultime 👹 ",
                rarete: "RARE ✦",
                classe: "rare",
                image: "images/roxy-rare-3.jpg"
            },
            {
                nom: "JULIA",
                description: "La puissance incarnée 😎",
                rarete: "ÉPIQUE ★★",
                classe: "epique",
                image: "images/julia-epique.jpg"
            },
            {
                nom: "JULIA — ULTIMATE",
                description: "La légende des biscottos 💪🏻",
                rarete: "LÉGENDAIRE ★★★",
                classe: "legendaire",
                image: "images/julia-legendaire.jpg"
            }
        ];

        const paquet = document.getElementById("booster-pack");
        const boutonOuvrir = document.getElementById("ouvrir-booster");
        const ouverture = document.getElementById("ouverture-cartes");
        const carteRevelation = document.getElementById("carte-revelation");
        const carteFace = document.getElementById("carte-face");
        const instruction = document.getElementById("instruction-carte");
        const boutonSuivant = document.getElementById("carte-suivante");
        const numeroCarte = document.getElementById("numero-carte");
        const collection = document.getElementById("collection-biscottos");
        const cartesCollection = document.getElementById("cartes-collection");
        const collectionFin = document.getElementById("collection-fin");

        let indexCarte = 0;
        let carteRetournee = false;

        function afficherCarte() {
            const carte = cartes[indexCarte];

            numeroCarte.textContent = `CARTE ${indexCarte + 1} / 5`;

            carteFace.innerHTML = `
                <div class="carte-face-contenu ${carte.classe}">
                    <span class="rarete">${carte.rarete}</span>
                    <img src="${carte.image}" alt="${carte.nom}">
                    <h4>${carte.nom}</h4>
                    <p>${carte.description}</p>
                </div>
            `;

            carteRevelation.classList.remove("retournee");
            boutonSuivant.style.display = "none";
            instruction.textContent = "Clique sur la carte pour la révéler !";
            carteRetournee = false;
        }

        boutonOuvrir.addEventListener("click", () => {
            paquet.classList.add("booster-ouvert");

            setTimeout(() => {
                paquet.style.display = "none";
                ouverture.classList.add("ouverture-visible");
                afficherCarte();
            }, 650);
        });

        carteRevelation.addEventListener("click", () => {
            if (carteRetournee) return;

            carteRetournee = true;
            carteRevelation.classList.add("retournee");

            instruction.textContent = "Une nouvelle carte rejoint ta collection !";

            const carte = cartes[indexCarte];

            const nouvelleCarte = document.createElement("div");
            nouvelleCarte.className = `carte-tcg ${carte.classe}`;

            nouvelleCarte.innerHTML = `
                <span class="rarete">${carte.rarete}</span>
                <img src="${carte.image}" alt="${carte.nom}">
                <h4>${carte.nom}</h4>
                <p>${carte.description}</p>
            `;

            cartesCollection.appendChild(nouvelleCarte);
            collection.classList.add("collection-visible");

            if (indexCarte === 4) {
                instruction.textContent = "Tu as découvert toutes les cartes !";
                collectionFin.style.display = "block";
                boutonSuivant.textContent = "COLLECTION COMPLÈTE ♥";
                boutonSuivant.style.display = "inline-block";
                boutonSuivant.disabled = true;
            } else {
                boutonSuivant.style.display = "inline-block";
            }
        });

        boutonSuivant.addEventListener("click", () => {
            if (!carteRetournee || indexCarte >= 4) return;

            indexCarte++;
            afficherCarte();
        });


    } else if (jour === 5) {
        titreCadeau.textContent = "Les mini-jeux sont débloqués !";

        contenuCadeau.innerHTML = `
            <p>Félicitations ! ♡</p>

            <p>
                Tu viens de débloquer les mini-jeux et, avec eux,
                une nouvelle façon de récolter des flocons pour
                bientôt débloquer les personnalisations !
            </p>

            <p>
                Tu peux choisir ton niveau de difficulté, avec une
                récompense adaptée à chaque niveau. Tu disposes
                également d'aides pour te donner un petit coup de
                pouce si besoin.
            </p>

            <p>
                Attention : tu n'as droit qu'à une partie de chaque
                mini-jeu par jour, alors choisis bien ta difficulté !
            </p>

            <p>
                Bon courage, amuse-toi bien et surtout,
                n'oublie pas que je t'aime ! ♡
            </p>
        `;


    } else if (jour === 6) {
        titreCadeau.textContent = "A little Christmas soundtrack ♡";

        contenuCadeau.innerHTML = `
            <div class="cadeau-vinyle">

                <p class="vinyle-intro">
                    J'ai préparé une petite playlist pour accompagner
                    ton mois de décembre...
                </p>

                <p class="vinyle-message">
                    Quelques chansons, un peu de magie de Noël,
                    et surtout beaucoup d'amour. ♡
                </p>

                <a
                    href="https://open.spotify.com/playlist/7i4bjuhAXqmipC9KRfYNa6"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="vinyle-lien"
                    aria-label="Écouter la playlist sur Spotify"
                >
                    <div class="vinyle-pochette">
                        <span class="vinyle-pochette-haut">DECEMBER 2026</span>

                        <div class="vinyle-disque">
                            <div class="vinyle-centre">
                                <span>♡</span>
                            </div>
                        </div>

                        <span class="vinyle-pochette-bas">
                            A LITTLE CHRISTMAS PLAYLIST
                        </span>
                    </div>
                </a>

                <p class="vinyle-instruction">
                    ✦ Clique sur le vinyle pour écouter la playlist ✦
                </p>

                <p class="vinyle-signature">
                    Made with love, just for you ♥
                </p>

            </div>
        `;


        } else if (jour === 7) {
            titreCadeau.textContent = "10 petites choses que j'aime chez toi ♡";

            contenuCadeau.innerHTML = `
                <div class="dix-choses">

                    <p class="dix-choses-intro">
                        Même si la liste pourrait être beaucoup plus longue...
                        voici 10 petites choses que j'aime chez toi. ♥
                    </p>

                    <p class="dix-choses-instruction">
                        Clique sur chaque carte pour découvrir ce qu'elle cache !
                    </p>

                    <div class="grille-dix-choses">

                        <button class="carte-chose" type="button">
                            <span class="carte-chose-numero">01</span>
                            <span class="carte-chose-cache">♡</span>
                            <span class="carte-chose-texte">Tes yeux</span>
                        </button>

                        <button class="carte-chose" type="button">
                            <span class="carte-chose-numero">02</span>
                            <span class="carte-chose-cache">♡</span>
                            <span class="carte-chose-texte">Ta force</span>
                        </button>

                        <button class="carte-chose" type="button">
                            <span class="carte-chose-numero">03</span>
                            <span class="carte-chose-cache">♡</span>
                            <span class="carte-chose-texte">Ta taille</span>
                        </button>

                        <button class="carte-chose" type="button">
                            <span class="carte-chose-numero">04</span>
                            <span class="carte-chose-cache">♡</span>
                            <span class="carte-chose-texte">Ta persévérance</span>
                        </button>

                        <button class="carte-chose" type="button">
                            <span class="carte-chose-numero">05</span>
                            <span class="carte-chose-cache">♡</span>
                            <span class="carte-chose-texte">Ta beauté</span>
                        </button>

                        <button class="carte-chose" type="button">
                            <span class="carte-chose-numero">06</span>
                            <span class="carte-chose-cache">♡</span>
                            <span class="carte-chose-texte">Tes cheveux</span>
                        </button>

                        <button class="carte-chose" type="button">
                            <span class="carte-chose-numero">07</span>
                            <span class="carte-chose-cache">♡</span>
                            <span class="carte-chose-texte">Ton rire</span>
                        </button>

                        <button class="carte-chose" type="button">
                            <span class="carte-chose-numero">08</span>
                            <span class="carte-chose-cache">♡</span>
                            <span class="carte-chose-texte">Ton regard</span>
                        </button>

                        <button class="carte-chose" type="button">
                            <span class="carte-chose-numero">09</span>
                            <span class="carte-chose-cache">♡</span>
                            <span class="carte-chose-texte">Ta personnalité</span>
                        </button>

                        <button class="carte-chose" type="button">
                            <span class="carte-chose-numero">10</span>
                            <span class="carte-chose-cache">♡</span>
                            <span class="carte-chose-texte">Ton sourire</span>
                        </button>

                    </div>

                    <p id="progression-choses" class="progression-choses">
                        0 / 10 découvertes
                    </p>

                    <div id="fin-dix-choses" class="fin-dix-choses">
                        <p>Et encore, ce n'est qu'un tout petit aperçu...</p>
                        <p>Parce qu'en réalité, j'aime tellement de choses chez toi. ♥</p>
                        <span>Je t'aime ♡</span>
                    </div>

                </div>
            `;

            const cartesChoses = document.querySelectorAll(".carte-chose");
            const progressionChoses = document.getElementById("progression-choses");
            const finDixChoses = document.getElementById("fin-dix-choses");

            let chosesDecouvertes = 0;

            cartesChoses.forEach((carte) => {
                carte.addEventListener("click", () => {
                    if (carte.classList.contains("revelee")) return;

                    carte.classList.add("revelee");
                    chosesDecouvertes++;

                    progressionChoses.textContent =
                        `${chosesDecouvertes} / 10 découvertes`;

                    if (chosesDecouvertes === 10) {
                        finDixChoses.classList.add("visible");
                    }
                });
            });


        } else if (jour === 8) {
            titreCadeau.textContent = "Un puzzle de nous ♡";

            contenuCadeau.innerHTML = `
                <div class="puzzle-container">

                    <p class="puzzle-intro">
                        Une petite photo de nous, mais pas dans le bon ordre...
                        À toi de remettre toutes les pièces à leur place, bon courage ! ♥
                    </p>

                    <p class="puzzle-instruction" id="puzzle-instruction">
                        Touche une pièce, puis celle avec laquelle tu veux l'échanger.
                    </p>

                    <div class="puzzle-grille" id="puzzle-grille"></div>

                    <p class="puzzle-progression" id="puzzle-progression">
                        0 / 36 pièces bien placées
                    </p>

                    <div class="puzzle-victoire" id="puzzle-victoire">
                        <h3>Et voilà notre petit puzzle ! ♡</h3>
                        <img src="images/Photo_puzzle.jpg" alt="Notre photo">
                        <p>
                            Peu importe les pièces, l'image qu'elles forment est toujours magnifique.
                        </p>
                        <span>Je t'aime ♥</span>
                    </div>

                </div>
            `;

            const grillePuzzle = document.getElementById("puzzle-grille");
            const instructionPuzzle = document.getElementById("puzzle-instruction");
            const progressionPuzzle = document.getElementById("puzzle-progression");
            const victoirePuzzle = document.getElementById("puzzle-victoire");

            const taillePuzzle = 6;
            const nombrePieces = taillePuzzle * taillePuzzle;

            let ordrePuzzle = Array.from(
                { length: nombrePieces },
                (_, index) => index
            );

            let premierePiece = null;
            let puzzleTermine = false;

            function melangerPuzzle() {
                do {
                    ordrePuzzle.sort(() => Math.random() - 0.5);
                } while (ordrePuzzle.every((piece, index) => piece === index));
            }

            function afficherPuzzle() {
                grillePuzzle.innerHTML = "";

                ordrePuzzle.forEach((piece, position) => {
                    const colonne = piece % taillePuzzle;
                    const ligne = Math.floor(piece / taillePuzzle);

                    const bouton = document.createElement("button");
                    bouton.type = "button";
                    bouton.className = "puzzle-piece";

                    bouton.style.backgroundImage = "url('images/Photo_puzzle.jpg')";
                    bouton.style.backgroundPosition =
                        `${colonne * 20}% ${ligne * 20}%`;

                    bouton.setAttribute("aria-label", `Pièce ${position + 1}`);

                    if (piece === position) {
                        bouton.classList.add("piece-correcte");
                    }

                    if (position === premierePiece) {
                        bouton.classList.add("piece-selectionnee");
                    }

                    bouton.addEventListener("click", () => selectionnerPiece(position));

                    grillePuzzle.appendChild(bouton);
                });

                const bienPlacees = ordrePuzzle.filter(
                    (piece, index) => piece === index
                ).length;

                progressionPuzzle.textContent =
                    `${bienPlacees} / ${nombrePieces} pièces bien placées`;
            }

            function selectionnerPiece(position) {
                if (puzzleTermine) return;

                if (premierePiece === null) {
                    premierePiece = position;
                    instructionPuzzle.textContent =
                        "Maintenant, choisis la deuxième pièce !";
                } else if (premierePiece === position) {
                    premierePiece = null;
                    instructionPuzzle.textContent =
                        "Choisis une pièce pour commencer.";
                } else {
                    const pieceTemporaire = ordrePuzzle[premierePiece];

                    ordrePuzzle[premierePiece] = ordrePuzzle[position];
                    ordrePuzzle[position] = pieceTemporaire;

                    premierePiece = null;

                    const gagne = ordrePuzzle.every(
                        (piece, index) => piece === index
                    );

                    afficherPuzzle();

                    if (gagne) {
                        puzzleTermine = true;
                        instructionPuzzle.textContent =
                            "Tu as réussi à reconstituer notre photo ! ♥";
                        grillePuzzle.classList.add("puzzle-complete");
                        victoirePuzzle.classList.add("puzzle-victoire-visible");
                    } else {
                        instructionPuzzle.textContent =
                            "Bien joué ! Continue à assembler notre photo ♡";
                    }

                    return;
                }

                afficherPuzzle();
            }

            melangerPuzzle();
            afficherPuzzle();


        } else if (jour === 9) {
            titreCadeau.textContent = "Un petit memory de moi :p";

            contenuCadeau.innerHTML = `
                <div class="memory-container">

                    <p class="memory-intro">
                        À toi de retrouver les 5 paires !
                        Mais attention, il va falloir avoir de la mémoire... et je sais que c'est pas ton fort 😉
                    </p>

                    <p class="memory-instruction" id="memory-instruction">
                        Retourne deux cartes pour trouver les paires.
                    </p>

                    <div class="memory-grille" id="memory-grille"></div>

                    <p class="memory-compteur" id="memory-compteur">
                        0 / 5 paires trouvées
                    </p>

                    <div class="memory-victoire" id="memory-victoire">
                        <h3>Bravo, tu as tout retrouvé ! ♡</h3>
                        <p>
                            Finalement, le plus important à retenir,
                            c'est que j'ai mis des photos de mon cul (nan en vrai c'est que t'es pas aussi nulle que je pensais et que je t'aime très fort).
                        </p>
                        <span>Je t'aime ♥</span>
                    </div>

                </div>
            `;

            const grilleMemory = document.getElementById("memory-grille");
            const compteurMemory = document.getElementById("memory-compteur");
            const instructionMemory = document.getElementById("memory-instruction");
            const victoireMemory = document.getElementById("memory-victoire");

            const imagesMemory = [
                "oeil_1",
                "oeil_2",
                "muscle_1",
                "muscle_2",
                "pied_1",
                "pied_2",
                "q_1",
                "q_2",
                "doigt_1",
                "doigt_2"
            ];

            let cartesMemory = [];
            let premiereCarte = null;
            let deuxiemeCarte = null;
            let verrouillageMemory = false;
            let pairesTrouvees = 0;

            function melangerMemory(tableau) {
                for (let i = tableau.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [tableau[i], tableau[j]] = [tableau[j], tableau[i]];
                }

                return tableau;
            }

            function creerMemory() {
                cartesMemory = melangerMemory(
                    imagesMemory.map((image, index) => ({
                        image: image,
                        paire: image.split("_")[0],
                        id: index,
                        retournee: false,
                        trouvee: false
                    }))
                );

                grilleMemory.innerHTML = "";

                cartesMemory.forEach((carte, index) => {
                    const bouton = document.createElement("button");
                    bouton.type = "button";
                    bouton.className = "memory-carte";
                    bouton.setAttribute("aria-label", "Carte cachée");

                    bouton.innerHTML = `
                        <span class="memory-dos">♡</span>
                        <img src="images/${carte.image}.jpg" alt="Carte memory">
                    `;

                    bouton.addEventListener("click", () => retournerCarte(index));

                    grilleMemory.appendChild(bouton);
                });
            }

            function retournerCarte(index) {
                if (verrouillageMemory) return;

                const carte = cartesMemory[index];

                if (carte.retournee || carte.trouvee) return;

                carte.retournee = true;

                const element = grilleMemory.children[index];
                element.classList.add("memory-retournee");

                if (premiereCarte === null) {
                    premiereCarte = index;
                    instructionMemory.textContent = "Choisis une deuxième carte !";
                    return;
                }

                deuxiemeCarte = index;
                verrouillageMemory = true;

                const premiere = cartesMemory[premiereCarte];
                const deuxieme = cartesMemory[deuxiemeCarte];

                if (premiere.paire === deuxieme.paire) {
                    premiere.trouvee = true;
                    deuxieme.trouvee = true;

                    grilleMemory.children[premiereCarte].classList.add("memory-trouvee");
                    grilleMemory.children[deuxiemeCarte].classList.add("memory-trouvee");

                    pairesTrouvees++;
                    compteurMemory.textContent = `${pairesTrouvees} / 5 paires trouvées`;

                    premiereCarte = null;
                    deuxiemeCarte = null;
                    verrouillageMemory = false;

                    instructionMemory.textContent = "Bien joué ! Tu as trouvé une paire ♡";

                    if (pairesTrouvees === 5) {
                        instructionMemory.textContent = "Toutes les paires sont retrouvées !";
                        victoireMemory.classList.add("memory-victoire-visible");
                    }

                } else {
                    instructionMemory.textContent = "Ce n'est pas la bonne paire... Réessaie !";

                    setTimeout(() => {
                        premiere.retournee = false;
                        deuxieme.retournee = false;

                        grilleMemory.children[premiereCarte].classList.remove("memory-retournee");
                        grilleMemory.children[deuxiemeCarte].classList.remove("memory-retournee");

                        premiereCarte = null;
                        deuxiemeCarte = null;
                        verrouillageMemory = false;

                        instructionMemory.textContent = "Retourne deux cartes pour trouver les paires.";
                    }, 900);
                }
            }

            creerMemory();


        } else if (jour === 10) {

            titreCadeau.textContent = "Une petite surprise à gratter ♡";

            const messageTicket = `
                <div class="ticket-message">
                    <p>Coucou mon amoureuseeee,</p>

                    <p>
                        Félicitations tu viens de gagner un bon pour un
                        p'tit date de ton choix à valoir quand tu veux,
                        tu recevras bien évidemment des bisous et des
                        câlins à volonté (et de la nourriture vu que
                        t'adores ça 🙃)
                    </p>

                    <p>Bisous mon amour, je t'aime ❤️</p>
                </div>
            `;

            contenuCadeau.innerHTML = `
                <style>
                    .ticket-intro {
                        text-align: center;
                        line-height: 1.6;
                        color: #665e50;
                    }

                    .ticket-zone {
                        position: relative;
                        width: 100%;
                        max-width: 340px;
                        margin: 22px auto;
                        padding: 18px;
                        border: 1px solid #c9b797;
                        border-radius: 15px;
                        background: #f5eedf;
                        text-align: center;
                    }

                    .ticket-titre {
                        color: #52664e;
                        font-size: 19px;
                        margin-bottom: 12px;
                    }

                    .ticket-message {
                        padding: 16px;
                        border: 1px dashed #b49a6c;
                        border-radius: 10px;
                        background: #fffaf0;
                        color: #52604b;
                        font-family: Georgia, serif;
                        line-height: 1.7;
                        text-align: center;
                    }

                    .ticket-message p:last-child {
                        color: #8b6c3e;
                        font-style: italic;
                    }

                    .ticket-canvas {
                        position: absolute;
                        inset: 0;
                        width: 100%;
                        height: 100%;
                        border-radius: 10px;
                        touch-action: none;
                        cursor: crosshair;
                    }

                    .ticket-cache {
                        position: relative;
                        height: 230px;
                        margin-top: 12px;
                    }

                    .ticket-cache .ticket-message {
                        height: 100%;
                        display: flex;
                        flex-direction: column;
                        justify-content: center;
                    }

                    .ticket-instruction {
                        margin-top: 12px;
                        color: #8c806c;
                        font-size: 12px;
                    }

                    .ticket-deja-gratte {
                        color: #71866b;
                        font-weight: bold;
                        text-align: center;
                        margin-top: 12px;
                    }
                </style>

                <p class="ticket-intro">
                    Tu as gagné quelque chose...
                    <br>
                    Mais pour le découvrir, il va falloir gratter ! ♡
                </p>

                <div class="ticket-zone">
                    <div class="ticket-titre">
                        ✧ TON TICKET SURPRISE ✧
                    </div>

                    <div class="ticket-cache" id="ticket-cache">
                        ${messageTicket}
                        <canvas
                            id="ticket-canvas"
                            class="ticket-canvas"
                        ></canvas>
                    </div>

                    <p class="ticket-instruction" id="ticket-instruction">
                        Gratte avec ton doigt ou ta souris pour découvrir ton cadeau !
                    </p>
                </div>

            `;

            const cleTicket = "ticketCase10Gratte2026";
            const canvasTicket = document.getElementById("ticket-canvas");
            const zoneTicket = document.getElementById("ticket-cache");
            const instructionTicket = document.getElementById("ticket-instruction");

            let ticketDevoile = localStorage.getItem(cleTicket) === "oui";

            function afficherTicketDevoile() {
                canvasTicket.style.display = "none";
                instructionTicket.textContent =
                    "Ton petit cadeau est dévoilé ! ♡";
                instructionTicket.classList.add("ticket-deja-gratte");
            }

            if (ticketDevoile) {

                afficherTicketDevoile();


            } else {

                const contexte = canvasTicket.getContext("2d");

                function dessinerTicket() {
                    const largeur = zoneTicket.clientWidth;
                    const hauteur = zoneTicket.clientHeight;
                    const ratio = window.devicePixelRatio || 1;

                    canvasTicket.width = largeur * ratio;
                    canvasTicket.height = hauteur * ratio;

                    contexte.setTransform(ratio, 0, 0, ratio, 0, 0);
                    contexte.globalCompositeOperation = "source-over";

                    const degrade = contexte.createLinearGradient(
                        0, 0, largeur, hauteur
                    );

                    degrade.addColorStop(0, "#c8b58c");
                    degrade.addColorStop(0.5, "#eee0bd");
                    degrade.addColorStop(1, "#b49a6c");

                    contexte.fillStyle = degrade;
                    contexte.fillRect(0, 0, largeur, hauteur);

                    contexte.fillStyle = "#806d4d";
                    contexte.font = "bold 18px Georgia";
                    contexte.textAlign = "center";
                    contexte.fillText(
                        "GRATTE ICI ♡",
                        largeur / 2,
                        hauteur / 2
                    );

                    contexte.font = "12px Georgia";
                    contexte.fillText(
                        "Une surprise t'attend...",
                        largeur / 2,
                        hauteur / 2 + 25
                    );

                    contexte.globalCompositeOperation = "destination-out";
                }

                dessinerTicket();

                let grattageEnCours = false;

                function gratter(event) {
                    if (!grattageEnCours || ticketDevoile) return;

                    const rectangle = canvasTicket.getBoundingClientRect();

                    const x = event.clientX - rectangle.left;
                    const y = event.clientY - rectangle.top;

                    contexte.beginPath();
                    contexte.arc(x, y, 19, 0, Math.PI * 2);
                    contexte.fill();

                    verifierGrattage();
                }

                function verifierGrattage() {
                    const largeur = canvasTicket.width;
                    const hauteur = canvasTicket.height;

                    const pixels = contexte.getImageData(
                        0, 0, largeur, hauteur
                    ).data;

                    let transparents = 0;
                    let total = 0;

                    for (let i = 3; i < pixels.length; i += 4 * 12) {
                        total++;

                        if (pixels[i] < 128) {
                            transparents++;
                        }
                    }

                    const pourcentage = transparents / total;

                    if (pourcentage >= 0.45) {
                        ticketDevoile = true;
                        localStorage.setItem(cleTicket, "oui");
                        afficherTicketDevoile();
                    }
                }

                canvasTicket.addEventListener("pointerdown", (event) => {
                    grattageEnCours = true;
                    canvasTicket.setPointerCapture(event.pointerId);
                    gratter(event);
                });

                canvasTicket.addEventListener("pointermove", gratter);

                canvasTicket.addEventListener("pointerup", () => {
                    grattageEnCours = false;
                });

                canvasTicket.addEventListener("pointercancel", () => {
                    grattageEnCours = false;
                });
            }

        } else if (jour === 11) {
            titreCadeau.textContent = "Les personnalisations sont débloquées !";

            contenuCadeau.innerHTML = `
                <p>Une nouvelle surprise t'attend ! ♡</p>

                <p>
                    Bravo mon amour, tu viens de débloquer la personnalisation de ton beau calendrier de l'avent !
                    Tu peux maintenant utiliser tes flocons pour choisir de nouveaux
                    fonds et ajouter des petits autocollants sur les pages du calendrier eheh
                </p><p>
                    Je compte sur toi pour gagner tous les mini-jeux maintenant 😉
                </p>

                <p>Amuse-toi bien à décorer ton petit univers, je t'aime fort fort fort mon amoureuse ♥</p>
            `;
        
        } else if (jour === 12) {
            titreCadeau.textContent = "Le cadeau a disparu... 🎁";

            contenuCadeau.innerHTML = `
                <p>Oh non ! Ton cadeau de Noël a disparu...</p>

                <p>
                    Une mystérieuse lettre a été laissée à sa place.
                    Quatre énigmes t'attendent pour retrouver ton cadeau.
                </p>

                <p>Es-tu prête à mener l'enquête ? ♡</p>

                <a href="jeu-case12.html" class="bouton-principal">
                    Commencer l'escape game
                </a>
            `;

        } else if (jour === 13) {
            titreCadeau.textContent = "Un nouveau petit compagnon ! 🦭";

            contenuCadeau.innerHTML = `
                <p>Une grosse boule de poils t'attend quelque part...</p>
                <p>Elle s'appelle Nouala et elle a très envie de te rencontrer ! ♡</p>
                <p>Prête à adopter ton p'tit bébé ?</p>

                <a href="case13.html" class="bouton-principal">
                    Rencontrer Nouala 🦭
                </a>
            `;
        

        } else if (jour === 14) {
            titreCadeau.textContent = "Un petit bon cadeau pour toi ✨";

            contenuCadeau.innerHTML = `
                <p>J'ai un petit cadeau à te proposer...</p>
                <p>Cette fois, on va créer quelque chose ensemble. ♡</p>

                <a href="case14.html" class="bouton-principal">
                    Découvrir mon cadeau ✨
                </a>
            `;

        } else if (jour === 15) {
            titreCadeau.textContent = "Un petit mot pour chaque humeur ♡";
            contenuCadeau.innerHTML = `
                <p>J'ai préparé quelques petits messages pour toi...</p>
                <p>À ouvrir selon ce que tu ressens ou ce dont tu as besoin. ♡</p>
                <a href="case15.html" class="bouton-principal">
                    Découvrir tes petits mots 💌
                </a>
            `;
           
        } else if (jour === 16) {
            titreCadeau.textContent = "Une petite star à l'honneur 😽";
            contenuCadeau.innerHTML = `
                <p>Un certain gros chat de type femelle mérite bien son propre album...</p>
                <p>30 photos, 30 occasions de fondre devant tant de beauté ♡</p>
                <a href="case16.html" class="bouton-principal">
                    Découvrir Roxy 🐾
                </a>
            `;

        } else if (jour === 17) {
            titreCadeau.textContent = "Encore un bon cadeau pour toi ✨";

            contenuCadeau.innerHTML = `
                <p>J'ai un petit cadeau à te proposer...</p>
                <p>Je vais encore une fois crée quelque chose rien que pour toi ♡</p>

                <a href="case17.html" class="bouton-principal">
                    Découvrir mon cadeau ✨
                </a>
            `;

        } else if (jour === 18) {
            titreCadeau.textContent = "À vos tabliers ! 👩‍🍳";
            contenuCadeau.innerHTML = `
                <p>Une petite épreuve t'attend aujourd'hui...</p>
                <p>Il est temps de vérifier si tu as vraiment l'étoffe d'une cheffe pâtissière. ♡</p>
                <a href="case18.html" class="bouton-principal">
                     Entrer dans la pâtisserie 🧁
                </a>
            `;

        } else if (jour === 20) {
            titreCadeau.textContent = "Prépare bien tes yeux !";
            contenuCadeau.innerHTML = `
                <p>Une petite épreuve t'attend aujourd'hui...</p>
                <p>Il est temps de vérifier si tu as vraiment une bonne vue ! ♡</p>
                <a href="case20.html" class="bouton-principal">
                    Entrer dans le jeu des 7 différences 🧐
                </a>
            `;

        } else if (jour === 21) {
            titreCadeau.textContent = "Une petite machine rien que pour toi ♡";
            contenuCadeau.innerHTML = `
                <p>J'ai fabriqué une petite machine avec quelques surprises...</p>
                <p>Des mots doux, des souvenirs et beaucoup d'amour. ♡</p>
                <a href="case21.html" class="bouton-principal">
                    Découvrir la machine 💌
                </a>
            `;

        } else if (jour === 22) {
            titreCadeau.textContent = "Est-ce que tu me connais vraiment bien ? ♡";
            contenuCadeau.innerHTML = `
                <p>20 questions, 20 occasions de prouver que tu connais bien ta femme...</p>
                <p>Alors, combien de bonnes réponses vas-tu donner ? ♡</p>
                <a href="case22.html" class="bouton-principal">
                    Commencer le quiz ♡
                </a>
            `;

        } else if (jour === 23) {
            titreCadeau.textContent = "Notre maison de rêve ♡";
            contenuCadeau.innerHTML = `
                <p>Et si on imaginait notre petit chez-nous ?</p>
                <p>Choisis chaque détail et construisons ensemble notre maison idéale. 🏡</p>
                <a href="case23.html" class="bouton-principal">
                    Construire notre maison ♡
                </a>
            `;

        } else if (jour === 24) {
            titreCadeau.textContent = "Six petites surprises ♡";
            contenuCadeau.innerHTML = `
                <p>Cette fois, je ne t'ai pas préparé une seule surprise...</p>
                <p>Il y en aura une nouvelle chaque heure, jusqu'à minuit presque. ♡</p>
                <a href="case24.html" class="bouton-principal">
                    Découvrir tes surprises 🎁
                </a>
            `;

        } else {
            titreCadeau.textContent = `Une surprise du ${jour} décembre ♡`;

            contenuCadeau.textContent =
                "Ton petit cadeau t'attend ici... J'espère qu'il te plaira ♡";
        }

        fenetre.classList.add("active");
        fenetre.setAttribute("aria-hidden", "false");

        boutonFermer.focus();

    }


    function fermerFenetre() {

        fenetre.classList.remove("active");
        fenetre.setAttribute("aria-hidden", "true");

    }


    boutonFermer.addEventListener("click", fermerFenetre);

    fondFlou.addEventListener("click", fermerFenetre);

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            fenetre.classList.contains("active")
        ) {
            fermerFenetre();
        }

    });


    /* =====================================
       7. CRÉER UNE CASE
    ===================================== */

    function creerCase(jour, position) {

        const bouton = document.createElement("button");

        bouton.type = "button";
        bouton.classList.add("case-jour");

        const style = styles[position % styles.length];

        bouton.classList.add(style);

        if ([4, 11, 18, 23].includes(jour)) {
            bouton.classList.add("large");
        }

        const numero = document.createElement("span");
        numero.classList.add("numero-case");
        numero.textContent = jour.toString().padStart(2, "0");

        const icone = document.createElement("span");
        icone.classList.add("icone-case");

        const nom = document.createElement("span");
        nom.classList.add("nom-case");

        bouton.appendChild(numero);
        bouton.appendChild(icone);
        bouton.appendChild(nom);


        /* =================================
           CASE DISPONIBLE
        ================================= */

        if (jour <= jourActuel) {

            bouton.classList.add("disponible");

            const dejaDecouvert = joursDecouverts.includes(jour);

            if (dejaDecouvert) {

                bouton.classList.add("decouvert");

                icone.textContent = "♡";
                nom.textContent = "déjà découvert";

            } else {

                icone.textContent = icones[(jour - 1) % icones.length];
                nom.textContent = "à découvrir";

            }

            bouton.setAttribute(
                "aria-label",
                `Ouvrir le souvenir du ${jour} décembre`
            );

            bouton.addEventListener("click", function () {

                bouton.classList.remove("ouverture");

                void bouton.offsetWidth;

                bouton.classList.add("ouverture");

                // Enregistrer le jour découvert
                ajouterJourDecouvert(jour);
                bouton.classList.add("decouvert");

                // Actualiser l'apparence de la case
                icone.textContent = "♡";
                nom.textContent = "déjà découvert";

                // Ouvrir le cadeau
                ouvrirFenetre(jour);

                // Actualiser le message
                document.getElementById("message-calendrier").textContent =
                    "Un petit souvenir de plus à garder ♡";

            });

        }


        /* =================================
           CASE VERROUILLÉE
        ================================= */

        else {

            bouton.classList.add("verrouille");

            bouton.disabled = true;

            icone.textContent = "✦";
            nom.textContent = "bientôt";

            bouton.setAttribute(
                "aria-label",
                `Souvenir du ${jour} décembre, encore verrouillé`
            );

        }

        return bouton;
    }


    /* =====================================
       8. REMPLIR LES DEUX PAGES
    ===================================== */

    joursGauche.forEach(function (jour, position) {

        const bouton = creerCase(jour, position);

        pageGauche.appendChild(bouton);

    });


    joursDroite.forEach(function (jour, position) {

        const bouton = creerCase(jour, position);

        pageDroite.appendChild(bouton);

    });

}

/* =====================================
   CASE 2 : MOTS MÊLÉS
===================================== */

function lancerMotsMeles() {

   const mots = [
       "MAGNIFIQUE",
       "INTELLIGENTE",
       "DROLE",
       "FORTE",
       "MIGNONNE",
       "ADORABLE",
       "ATTACHIANTE",
       "MOUNIQUE",
       "NOUALA",
       "KOALA"
   ];

    const taille = 13;
    const directions = [
        [0, 1], [1, 0], [0, -1], [-1, 0],
        [1, 1], [1, -1], [-1, 1], [-1, -1]
    ];

    let grille = Array.from(
        { length: taille },
        () => Array(taille).fill("")
    );

    let motsPlaces = [];
    let motsTrouves = [];
    let premiereCase = null;
    let casesTrouvees = new Set();

    // Placement des mots dans la grille
    const melange = [...mots].sort(() => Math.random() - 0.5);

    melange.forEach(mot => {

        let place = false;
        let essais = 0;

        while (!place && essais < 2000) {

            essais++;

            const [dx, dy] =
                directions[Math.floor(Math.random() * directions.length)];

            const ligne = Math.floor(Math.random() * taille);
            const colonne = Math.floor(Math.random() * taille);

            const finLigne = ligne + (mot.length - 1) * dx;
            const finColonne = colonne + (mot.length - 1) * dy;

            if (
                finLigne < 0 || finLigne >= taille ||
                finColonne < 0 || finColonne >= taille
            ) continue;

            let possible = true;

            for (let i = 0; i < mot.length; i++) {
                const lettre = grille[ligne + i * dx][colonne + i * dy];

                if (lettre !== "" && lettre !== mot[i]) {
                    possible = false;
                    break;
                }
            }

            if (!possible) continue;

            const chemin = [];

            for (let i = 0; i < mot.length; i++) {
                const r = ligne + i * dx;
                const c = colonne + i * dy;

                grille[r][c] = mot[i];
                chemin.push(`${r}-${c}`);
            }

            motsPlaces.push({ mot, chemin });
            place = true;
        }
    });

    // Remplissage des cases vides
    const lettres = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    for (let r = 0; r < taille; r++) {
        for (let c = 0; c < taille; c++) {
            if (!grille[r][c]) {
                grille[r][c] =
                    lettres[Math.floor(Math.random() * lettres.length)];
            }
        }
    }

    // Affichage du jeu
    const contenu = document.getElementById("contenu-cadeau");

    contenu.innerHTML = `
        <style>
            .mots-intro {
                text-align: center;
                font-family: Georgia, serif;
                color: #5e5749;
                line-height: 1.6;
                margin-bottom: 18px;
            }

            .mots-progression {
                text-align: center;
                color: #52664e;
                font-weight: bold;
                margin-bottom: 12px;
                font-size: 14px;
            }

            .grille-mots {
                display: grid;
                grid-template-columns: repeat(17, minmax(0, 1fr));
                gap: 3px;
                width: 100%;
                max-width: 390px;
                margin: auto;
                touch-action: manipulation;
            }

            .lettre-mot {
                aspect-ratio: 1;
                min-width: 0;
                padding: 0;
                border: 1px solid #d5c6aa;
                border-radius: 5px;
                background: #fffaf0;
                color: #485b46;
                font-size: clamp(9px, 2.5vw, 14px);
                font-weight: bold;
                cursor: pointer;
                transition: background .15s, color .15s;
            }

            .lettre-mot.selectionnee {
                background: #d9c69f;
                color: #fff;
            }

            .lettre-mot.trouvee {
                background: #71866b;
                border-color: #71866b;
                color: white;
            }

            .liste-mots {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 7px 12px;
                margin-top: 22px;
                text-align: left;
            }

            .mot-a-trouver {
                font-size: 11px;
                color: #665e50;
                transition: .2s;
            }

            .mot-a-trouver.trouve {
                color: #829178;
                text-decoration: line-through;
                opacity: .7;
            }

            .mots-instruction {
                text-align: center;
                font-size: 12px;
                color: #8c806c;
                margin-top: 12px;
            }

            .mots-finale {
                display: none;
                margin-top: 22px;
                padding: 18px;
                background: #e9e2d2;
                border: 1px solid #c9b797;
                border-radius: 13px;
                color: #52664e;
                font-family: Georgia, serif;
                line-height: 1.6;
                text-align: center;
            }
        </style>

        <div class="mots-intro">
            <p>J'ai caché quelques mots qui me font penser à toi...</p>
            <p>À toi de tous les retrouver ! ♥</p>
        </div>

        <div class="mots-progression" id="progression-mots">
            0 / 10 mots trouvés
        </div>

        <div class="grille-mots" id="grille-mots"></div>

        <p class="mots-instruction">
            Clique sur la première lettre, puis sur la dernière lettre du mot.
        </p>

        <div class="liste-mots" id="liste-mots"></div>

        <div class="mots-finale" id="mots-finale">
            <p>Tu vois, j'ai trouvé au moins 10 raisons de te trouver merveilleuse...</p>
            <p>Et encore, il en manque tellement. ♥</p>
        </div>
    `;

    const grilleElement = document.getElementById("grille-mots");
    const listeElement = document.getElementById("liste-mots");

    // Création de la grille
    for (let r = 0; r < taille; r++) {
        for (let c = 0; c < taille; c++) {

            const bouton = document.createElement("button");

            bouton.type = "button";
            bouton.className = "lettre-mot";
            bouton.textContent = grille[r][c];
            bouton.dataset.r = r;
            bouton.dataset.c = c;
            bouton.setAttribute("aria-label", `Ligne ${r + 1}, colonne ${c + 1}, ${grille[r][c]}`);

            bouton.addEventListener("click", () => selectionnerCase(r, c));

            grilleElement.appendChild(bouton);
        }
    }

    // Création de la liste des mots
    mots.forEach(mot => {
        const element = document.createElement("div");

        element.className = "mot-a-trouver";
        element.id = `mot-${mot}`;
        element.textContent = mot;

        listeElement.appendChild(element);
    });

    function selectionnerCase(r, c) {

        const cle = `${r}-${c}`;

        if (casesTrouvees.has(cle)) return;

        if (!premiereCase) {
            premiereCase = { r, c };
            actualiserSelection([cle]);
            return;
        }

        const debut = premiereCase;
        const dr = r - debut.r;
        const dc = c - debut.c;

        const longueur = Math.max(Math.abs(dr), Math.abs(dc)) + 1;

        const ligneDroite =
            dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc);

        if (!ligneDroite) {
            premiereCase = { r, c };
            actualiserSelection([cle]);
            return;
        }

        const pasR = dr === 0 ? 0 : dr / Math.abs(dr);
        const pasC = dc === 0 ? 0 : dc / Math.abs(dc);

        let chemin = [];
        let mot = "";

        for (let i = 0; i < longueur; i++) {
            const nr = debut.r + i * pasR;
            const nc = debut.c + i * pasC;

            chemin.push(`${nr}-${nc}`);
            mot += grille[nr][nc];
        }

        const motInverse = mot.split("").reverse().join("");

        const motCorrespondant = mots.find(
            m => m === mot || m === motInverse
        );

        if (motCorrespondant && !motsTrouves.includes(motCorrespondant)) {

            motsTrouves.push(motCorrespondant);

            chemin.forEach(cle => casesTrouvees.add(cle));

            document.getElementById(`mot-${motCorrespondant}`)
                .classList.add("trouve");

            actualiserGrille();
            actualiserProgression();

            if (motsTrouves.length === mots.length) {
                document.getElementById("mots-finale").style.display = "block";
            }

        } else {
            actualiserSelection([]);
        }

        premiereCase = null;
    }

    function actualiserSelection(selection) {

        document.querySelectorAll(".lettre-mot").forEach(bouton => {
            bouton.classList.remove("selectionnee");
        });

        selection.forEach(cle => {
            const [r, c] = cle.split("-").map(Number);

            const bouton = grilleElement.querySelector(
                `[data-r="${r}"][data-c="${c}"]`
            );

            if (bouton && !casesTrouvees.has(cle)) {
                bouton.classList.add("selectionnee");
            }
        });
    }

    function actualiserGrille() {

        grilleElement.querySelectorAll(".lettre-mot").forEach(bouton => {

            const cle = `${bouton.dataset.r}-${bouton.dataset.c}`;

            if (casesTrouvees.has(cle)) {
                bouton.classList.add("trouvee");
            }
        });
    }

    function actualiserProgression() {

        document.getElementById("progression-mots").textContent =
            `${motsTrouves.length} / ${mots.length} mots trouvés`;
    }
}

