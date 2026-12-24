
const surprises = [
  { hour: 18, type: "photo", content: "images/noel1.jpg" },
  { hour: 19, type: "photo", content: "images/noel2.jpg" },
  { hour: 20, type: "photo", content: "images/noel3.jpg" },
  { hour: 21, type: "photo", content: "images/noel4.jpg" },
  { hour: 22, type: "photo", content: "images/noel5.jpg" },
  {
    hour: 23,
    type: "text",
    content: `Coucou mon amoureuseeee,

À l'occasion de la fin de ce magnifique calendrier de l'Avent, je tenais à t'écrire ce petit message.

J'aimerais tout d'abord te rappeler que je t'aime extrêmement fort et que chaque jour passé à tes côtés est plus beau que le précédent. Tu me rends tellement heureuse !

Je voulais aussi te remercier pour ton magnifique calendrier de l'Avent. C'est tellement chou, vraiment, ça me touche que tu aies fait ça pour moi ❤️

Merci de n'avoir jamais cessé de croire en moi, en nous, de n'avoir jamais cessé de m'aimer. Je t'aime tellement fort, mon cœur, et si tu savais comme je suis fière de toi, de la force et du courage que tu as en toi. J'aimerais tellement que tu puisses te voir à travers mes yeux : tu réaliserais à quel point t'es incroyable (même si ça gonflerait bien ton ego...)

T'es devenue tellement importante pour moi, mon cœur. T'es celle à qui je veux tout raconter dès qu'il m'arrive quelque chose, celle dans les bras de qui je veux dormir, celle à qui je veux me confier.

J'aime tellement tous les moments qu'on passe ensemble, nos discussions random, nos ateliers créatifs, nos sessions Minecraft, l'acrosport, les trickshots... Tout est incroyable avec toi.

J'ai hâte de découvrir avec toi ce que l'avenir nous réserve et de passer plein de Noëls avec toi.

Je t'aime ❤️`
  }
];

const surpriseList = document.getElementById("surprise-list");
const nextCountdown = document.getElementById("next-countdown");
const nextMessage = document.getElementById("next-message");

const overlay = document.getElementById("card-overlay");
const closeCard = document.getElementById("close-card");
const flipCard = document.getElementById("flip-card");
const cardContent = document.getElementById("card-content");
const modalTime = document.getElementById("modal-time");
const flipHint = document.getElementById("flip-hint");

let currentSurprise = null;

// Date de déblocage de chaque surprise
function getTargetDate(hour) {
  return new Date(2026, 11, 24, hour, 0, 0);
}

// Format du compte à rebours
function formatTime(milliseconds) {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [
    String(hours).padStart(2, "0"),
    String(minutes).padStart(2, "0"),
    String(seconds).padStart(2, "0")
  ].join(":");
}

// Vérifier si une surprise est disponible
function isUnlocked(surprise) {
  return Date.now() >= getTargetDate(surprise.hour).getTime();
}

// Afficher les six boutons
function renderSurprises() {
  const now = Date.now();

  surpriseList.innerHTML = surprises.map((surprise, index) => {
    const unlocked = isUnlocked(surprise);
    const opened = surprise.opened === true;

    let status = "";

    if (!unlocked) {
      status = `Disponible dans ${formatTime(getTargetDate(surprise.hour) - now)}`;
    } else if (opened) {
      status = "Déjà découverte ♡";
    } else {
      status = "Ta surprise est prête !";
    }

    return `
      <button
        class="surprise-button ${unlocked ? "available" : ""} ${opened ? "opened" : ""}"
        type="button"
        data-index="${index}"
        ${unlocked ? "" : "disabled"}
      >
        <span class="surprise-time">${surprise.hour}h</span>

        <span class="surprise-info">
          <span class="surprise-title">Surprise n°${index + 1}</span>
          <span class="surprise-status">${status}</span>
        </span>

        <span class="surprise-icon">${unlocked ? "♡" : "🔒"}</span>
      </button>
    `;
  }).join("");

  surpriseList.querySelectorAll(".surprise-button").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.index);
      openSurprise(index);
    });
  });
}

// Mettre à jour le compte à rebours
function updateCountdown() {
  const now = Date.now();

  const nextSurprise = surprises.find(
    surprise => !isUnlocked(surprise)
  );

  if (nextSurprise) {
    const remaining =
      getTargetDate(nextSurprise.hour).getTime() - now;

    nextCountdown.textContent = formatTime(remaining);
    nextMessage.textContent =
      `La prochaine surprise arrive à ${nextSurprise.hour}h00 ♡`;

  } else {
    nextCountdown.textContent = "♡";
    nextMessage.textContent =
      "Toutes tes surprises sont disponibles. Profite bien !";
  }

  renderSurprises();
}

// Ouvrir une surprise
function openSurprise(index) {
  const surprise = surprises[index];

  if (!isUnlocked(surprise)) return;

  currentSurprise = surprise;
  surprise.opened = true;

  modalTime.textContent = `${surprise.hour}H00`;

  flipCard.classList.remove("flipped");
  flipCard.classList.remove("letter-mode");

  const backFace = flipCard.querySelector(".card-back");
  if (backFace) backFace.classList.remove("letter-back");

  cardContent.innerHTML = "";

  flipHint.textContent =
    "Retourne la carte pour découvrir ta surprise ♡";

  overlay.classList.add("visible");
  overlay.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

  renderSurprises();
}

// Retourner la carte et afficher son contenu
function revealSurprise() {
  if (!currentSurprise) return;

  // Si la carte est déjà retournée, la refermer
  if (flipCard.classList.contains("flipped")) {
    flipCard.classList.remove("flipped");

    flipHint.textContent = "Clique pour retourner la carte ♡";
    return;
  }

  cardContent.innerHTML = "";
  flipCard.classList.remove("letter-mode");

  const backFace = flipCard.querySelector(".card-back");

  if (backFace) {
    backFace.classList.toggle(
      "letter-back",
      currentSurprise.type === "text"
    );
  }

  // SURPRISE PHOTO
  if (currentSurprise.type === "photo") {
    const image = document.createElement("img");

    image.src = currentSurprise.content;
    image.alt = "Une petite surprise de Noël";

    image.onerror = () => {
      cardContent.textContent =
        "Oups, cette photo n'a pas pu être chargée.";
    };

    cardContent.appendChild(image);

  // SURPRISE TEXTE : LETTRE SUR PARCHEMIN
  } else {
    flipCard.classList.add("letter-mode");

    const parchment = document.createElement("div");
    parchment.className = "parchment";

    const header = document.createElement("div");
    header.className = "parchment-header";
    header.textContent = "Pour mon amoureuse ♡";

    const decoration = document.createElement("div");
    decoration.className = "parchment-decoration";
    decoration.textContent = "✧ ───── ♡ ───── ✧";

    const text = document.createElement("div");
    text.className = "parchment-text";
    text.textContent = currentSurprise.content;

    const signature = document.createElement("div");
    signature.className = "parchment-signature";
    signature.textContent = "Je t'aime ♡";

    parchment.appendChild(header);
    parchment.appendChild(decoration);
    parchment.appendChild(text);
    parchment.appendChild(signature);

    cardContent.appendChild(parchment);
  }

  flipCard.classList.add("flipped");

  flipHint.textContent =
    currentSurprise.type === "text"
      ? "Tu peux faire défiler la lettre pour tout lire ♡"
      : "Clique à nouveau pour refermer la carte ♡";
}

// Fermer la fenêtre
function closeSurprise() {
  overlay.classList.remove("visible");
  overlay.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";

  currentSurprise = null;

  flipCard.classList.remove("flipped");
  flipCard.classList.remove("letter-mode");

  const backFace = flipCard.querySelector(".card-back");
  if (backFace) backFace.classList.remove("letter-back");
}

// Événements
flipCard.addEventListener("click", revealSurprise);

closeCard.addEventListener("click", closeSurprise);

overlay.addEventListener("click", event => {
  if (event.target === overlay) {
    closeSurprise();
  }
});

document.addEventListener("keydown", event => {
  if (
    event.key === "Escape" &&
    overlay.classList.contains("visible")
  ) {
    closeSurprise();
  }
});

// Lancement
updateCountdown();

setInterval(updateCountdown, 1000);
