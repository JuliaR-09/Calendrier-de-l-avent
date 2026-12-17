
const photosRoxy = [
  { numero: 1, legende: "Violente dès le plus jeune âge 👹", format: "paysage" },
  { numero: 2, legende: "Gros dodo en volant la place de papa 😪", format: "paysage" },
  { numero: 3, legende: "Toujours a l'assaut malgré la porte entre nous 😱", format: "portrait" },
  { numero: 4, legende: "BAISSE TA PATE ROXY PAS DE NAZI CHEZ NOUS 😧", format: "portrait" },
  { numero: 6, legende: "Et non Roxy tu pars pas à Londres avec moi 😔", format: "portrait" },
  { numero: 7, legende: "Passif agressif be like ✨", format: "portrait" },
  { numero: 8, legende: "Coucou toi 🤗", format: "portrait" },
  { numero: 9, legende: "Notre escaladeuse professionnelle 🌳", format: "portrait" },
  { numero: 10, legende: "Ne pas l'approcher sous risque de perdre une main ⚠️", format: "portrait" },
  { numero: 11, legende: "A la découverte de la neige ❄️", format: "portrait" },
  { numero: 12, legende: "Aussi folle que sa sœur 😜", format: "portrait" },
  { numero: 13, legende: "Petit partie de cache-cache 🍑", format: "portrait" },
  { numero: 14, legende: "Petit dodo à côté de sa personne préférée 🥰", format: "portrait" },
  { numero: 15, legende: "Magnifique malgré les blessures, une vraie guerrière 🥷", format: "portrait" },
  { numero: 16, legende: "C'est beau la neige ☃️", format: "portrait" },
  { numero: 17, legende: "Slurp 😋", format: "portrait" },
  { numero: 18, legende: "Toute propre 🫧", format: "portrait" },
  { numero: 19, legende: "Cachée 🙈", format: "paysage" },
  { numero: 20, legende: "Magnifique duel de regards 👀", format: "portrait" },
  { numero: 21, legende: "De si beaux yeux 😍", format: "portrait" },
  { numero: 22, legende: "L'herbe est si douce 🪴", format: "portrait" },
  { numero: 23, legende: "Reconversion en dessinatrice 🖍️", format: "paysage" },
  { numero: 24, legende: "Miaaaaam 😻", format: "paysage" },
  { numero: 25, legende: "Totalement invisible 🫣", format: "portrait" },
  { numero: 26, legende: "Une reine 👑", format: "portrait" },
  { numero: 27, legende: "ALED 😣", format: "portrait" },
  { numero: 28, legende: "Eheheh 😛", format: "portrait" },
  { numero: 29, legende: "Elle protège son territoire 🏡", format: "portrait" },
  { numero: 30, legende: "Bien confort mes fesses 🤫", format: "portrait" },
  { numero: 5, legende: "Le sommeil paisible 😴", format: "paysage" }
];

const galerie = document.getElementById("galerie-roxy");
const boutonDecouvrir = document.getElementById("decouvrir");
const visionneuse = document.getElementById("visionneuse");
const photoVisionneuse = document.getElementById("photo-visionneuse");
const legendeVisionneuse = document.getElementById("legende-visionneuse");
const fermerVisionneuse = document.getElementById("fermer-visionneuse");

// Création des cartes photos
photosRoxy.forEach((photo) => {
  const carte = document.createElement("article");
  carte.className = `carte-photo ${photo.format}`;

  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = "zone-reveal";
  bouton.setAttribute("aria-pressed", "false");
  bouton.setAttribute(
    "aria-label",
    `Découvrir la photo numéro ${photo.numero}`
  );

  const interieur = document.createElement("span");
  interieur.className = "interieur-carte";

  // Face cachée
  const faceAvant = document.createElement("span");
  faceAvant.className = "face face-avant";

  const numero = document.createElement("span");
  numero.className = "numero-photo";
  numero.textContent = String(photo.numero).padStart(2, "0");

  const symbole = document.createElement("span");
  symbole.className = "symbole-photo";
  symbole.textContent = "♡";

  const invitation = document.createElement("span");
  invitation.className = "invitation-photo";
  invitation.textContent = "Une petite surprise t'attend...";

  faceAvant.append(numero, symbole, invitation);

  // Face révélée
  const faceArriere = document.createElement("span");
  faceArriere.className = "face face-arriere";

  const image = document.createElement("img");
  image.src = `images/Roxy/roxy${photo.numero}.jpg`;
  image.alt = `Roxy - photo ${photo.numero}`;
  image.loading = "lazy";

  faceArriere.appendChild(image);
  interieur.append(faceAvant, faceArriere);
  bouton.appendChild(interieur);

  // Légende
  const legende = document.createElement("p");
  legende.className = "legende-photo";
  legende.textContent = photo.legende;

  // Révélation au clic
  bouton.addEventListener("click", () => {
    const revelee = carte.classList.toggle("revelee");

    bouton.setAttribute("aria-pressed", String(revelee));
    bouton.setAttribute(
      "aria-label",
      revelee
        ? `Masquer la photo numéro ${photo.numero}`
        : `Découvrir la photo numéro ${photo.numero}`
    );
  });

  carte.append(bouton, legende);
  galerie.appendChild(carte);
});

// Défilement vers la galerie
bouton.addEventListener("click", () => {

  // Si la photo est déjà révélée, on l'ouvre en grand
  if (carte.classList.contains("revelee")) {
    photoVisionneuse.src = image.src;
    photoVisionneuse.alt = image.alt;
    legendeVisionneuse.textContent = photo.legende;

    visionneuse.showModal();
    return;
  }

  // Sinon, on retourne simplement la carte
  carte.classList.add("revelee");
  bouton.setAttribute("aria-pressed", "true");
  bouton.setAttribute(
    "aria-label",
    `Ouvrir la photo numéro ${photo.numero} en grand`
  );

});

// Fermer la photo agrandie
fermerVisionneuse.addEventListener("click", () => {
  visionneuse.close();
});

// Fermer en cliquant à l'extérieur
visionneuse.addEventListener("click", (event) => {
  if (event.target === visionneuse) {
    visionneuse.close();
  }
});
