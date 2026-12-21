
document.addEventListener("DOMContentLoaded", () => {
  const compliments = [
    "Ton sourire illumine mes journées ♡",
    "T'es tellement plus forte que tu ne le penses ♡",
    "J'aime tellement la façon dont tu me regardes ♡",
    "Tes yeux sont vraiment magnifiques ♡",
    "T'es mon étoile, celle qui brille le plus dans mon ciel ♡",
    "Tu te rends pas compte à quel point tu comptes pour moi ♡",
    "J'aime te raconter mes journées et que tu me racontes les tiennes ♡",
    "T'es la personne que je préfère embêter :p ♡",
    "J'adore entendre ton rire, aussi fou soit-il ♡",
    "J'aimerais pouvoir t'écouter parler pendant des heures (mais t'écouter chanter pas trop :p) ♡",
    "Tu mérites tellement d'amour j'espère que t'en as conscience ♡",
    "T'es une personne magnifique, aussi bien physiquement que mentalement ♡",
    "Peu importe le nombre de jours qui passent mon amour ne faiblit pas ♡",
    "Je t'aimais, je t'aime, et je t'aimerais toute ma vie mon amour ♡",
    "Je veux passer ma vie avec toi ♡"
  ];

  const goldenCompliments = [5, 14, 15];
  const TOTAL = 30;

  const counter = document.getElementById("counter");
  const progressFill = document.getElementById("progress-fill");
  const drawButton = document.getElementById("draw-button");
  const buttonLabel = document.getElementById("button-label");
  const emptyState = document.getElementById("empty-state");
  const result = document.getElementById("result");
  const resultType = document.getElementById("result-type");
  const resultContent = document.getElementById("result-content");
  const collectionCount = document.getElementById("collection-count");
  const collectionDots = document.getElementById("collection-dots");

  let deck = [];
  let history = [];
  let isAnimating = false;
  let selectedIndex = null;

  function shuffle(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
  }

  function createDeck() {
    const complimentCards = compliments.map((text, index) => ({
      type: "compliment",
      text,
      id: index + 1,
      golden: goldenCompliments.includes(index + 1)
    }));

    const photoCards = Array.from({ length: 15 }, (_, index) => ({
      type: "photo",
      image: `images/machine/machine${index + 1}.jpg`,
      id: index + 16,
      golden: false
    }));

    return shuffle([...complimentCards, ...photoCards]);
  }

  function updateProgress() {
    const discovered = history.length;

    counter.textContent = `${discovered} / ${TOTAL}`;
    progressFill.style.width = `${(discovered / TOTAL) * 100}%`;

    collectionCount.textContent = discovered === 0
      ? "Tu n'as pas encore ouvert de trésor…"
      : discovered === TOTAL
        ? "Tu as découvert les 30 petits trésors ! ♡"
        : `${discovered} petit${discovered > 1 ? "s" : ""} trésor${discovered > 1 ? "s" : ""} découvert${discovered > 1 ? "s" : ""} sur 30 ♡`;

    updateCollection();
  }

  function createCollection() {
    collectionDots.innerHTML = "";

    for (let i = 0; i < TOTAL; i++) {
      const dot = document.createElement("button");

      dot.type = "button";
      dot.className = "collection-dot";
      dot.textContent = i + 1;
      dot.disabled = true;
      dot.setAttribute("aria-label", `Trésor numéro ${i + 1}, pas encore découvert`);

      dot.addEventListener("click", () => {
        if (i >= history.length) return;

        selectedIndex = i;
        showCard(history[i]);
        updateCollection();
      });

      collectionDots.appendChild(dot);
    }
  }

  function updateCollection() {
    const dots = collectionDots.querySelectorAll(".collection-dot");

    dots.forEach((dot, index) => {
      const discovered = index < history.length;
      const card = history[index];

      dot.disabled = !discovered;
      dot.classList.toggle("active", discovered);
      dot.classList.toggle("selected", index === selectedIndex);
      dot.classList.toggle("golden", discovered && card.golden);

      dot.setAttribute(
        "aria-label",
        discovered
          ? `Revoir le trésor numéro ${index + 1}${card.golden ? ", ticket doré" : ""}`
          : `Trésor numéro ${index + 1}, pas encore découvert`
      );
    });
  }

  function showEmptyState() {
    emptyState.hidden = false;
    result.hidden = true;
  }

  function showCompliment(card) {
    emptyState.hidden = true;
    result.hidden = false;

    resultType.textContent = card.golden
      ? "✧ Un ticket précieux ✧"
      : "Un petit mot pour toi";

    resultContent.className = "result-content";
    resultContent.textContent = card.text;

    if (card.golden) {
      resultContent.classList.add("golden");
    }
  }

  function showPhoto(card) {
    emptyState.hidden = true;
    result.hidden = false;

    resultType.textContent = "Un souvenir de nous ♡";
    resultContent.className = "result-content";
    resultContent.innerHTML = "";

    const photo = document.createElement("img");
    photo.className = "result-photo";
    photo.src = card.image;
    photo.alt = "Un souvenir de nous deux";
    photo.loading = "eager";

    photo.onerror = () => {
      photo.remove();

      const error = document.createElement("p");
      error.textContent = "Oups, cette photo n'a pas pu être chargée. Vérifie son emplacement dans le dossier images/machine/.";
      error.className = "photo-caption";
      error.style.fontSize = "0.95rem";

      resultContent.prepend(error);
    };

    const caption = document.createElement("p");
    caption.className = "photo-caption";
    caption.textContent = "Je t'aime ❤️";

    resultContent.append(photo, caption);
  }

  function showCard(card) {
    result.classList.remove("golden-result");

    if (card.type === "compliment") {
      showCompliment(card);
    } else {
      showPhoto(card);
    }
  }

  function drawTreasure() {
    if (isAnimating) return;

    // Si les 30 trésors sont découverts,
    // on prépare une nouvelle collection.
    if (history.length >= TOTAL) {
      deck = createDeck();
      history = [];
      selectedIndex = null;

      updateProgress();
      showEmptyState();

      buttonLabel.textContent = "Découvrir mon trésor";
    }

    isAnimating = true;
    drawButton.disabled = true;

    const card = deck[history.length];

    // On ajoute le trésor à l'historique.
    history.push(card);
    selectedIndex = history.length - 1;

    showCard(card);
    updateProgress();

    buttonLabel.textContent = history.length === TOTAL
      ? "Mélanger à nouveau ♡"
      : "Encore un !";

    setTimeout(() => {
      isAnimating = false;
      drawButton.disabled = false;
    }, 500);
  }

  drawButton.addEventListener("click", drawTreasure);

  deck = createDeck();
  createCollection();
  updateProgress();
  showEmptyState();
});
