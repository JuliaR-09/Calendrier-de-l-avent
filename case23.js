

const steps = [
  {
    category: "LE POINT DE DÉPART",
    title: "Où vivra-t-on ?",
    description: "Commençons par choisir l'endroit où sera notre petit chez-nous.",
    options: [
      {
        name: "Chalet à la montagne",
        detail: "Une maison en bois entourée de montagnes et de forêts.",
        image: "https://marieclaire.be/fr/wp-content/uploads/2018/01/marieclaire_chalet_ian-keefe_unsplahs.jpg"
      },
      {
        name: "Maison en bord de mer",
        detail: "Une jolie maison face à l'océan.",
        image: "https://www.pierresetmer.fr/media/galerie-24/small/0a6174a578b44161be190c160fcac8bc.wh500jpeg"
      }
    ]
  },
  {
    category: "L'ARCHITECTURE",
    title: "Quel style de maison ?",
    description: "Imaginons maintenant son architecture.",
    options: [
      {
        name: "Moderne",
        detail: "Une villa contemporaine aux grandes ouvertures vitrées.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZgGChX4ezooeajYw739gFaQgEQeRVQ6P13WUGCHgPPH4lfz4Vf1mDMirK&s=10"
      },
      {
        name: "Traditionnelle",
        detail: "Une maison de charme avec une architecture intemporelle.",
        image: "https://media.jalis.pro/images/622c92d3-7812-48bd-970b-09229001d00b_medium.webp"
      }
    ]
  },
  {
    category: "LES EXTÉRIEURS",
    title: "Et dehors, alors ?",
    description: "L'endroit parfait pour profiter des beaux jours.",
    options: [
      {
        name: "Grand jardin",
        detail: "Une belle pelouse et beaucoup de verdure.",
        image: "https://cdn.prod.website-files.com/64d5debdd324c3f538763c38/66ffaeace775d8a8799de8a6_shutterstock_2236039073.jpg"
      },
      {
        name: "Grande terrasse",
        detail: "Un espace extérieur avec des meubles et des plantes.",
        image: "https://www.laboutique-cabourg.com/img/tmp/terrasse-lumineuse-chaleureuse-mobilier-rotin-plantes-a6e09d29.jpg"
      }
    ]
  },
  {
    category: "LE SALON",
    title: "Notre futur salon",
    description: "L'endroit où on passera sûrement beaucoup de temps ensemble.",
    options: [
      {
        name: "Cheminée et cocooning",
        detail: "Un salon chaleureux avec une belle cheminée.",
        image: "https://i.pinimg.com/736x/45/67/36/4567363434f024940f5a059f1b9ab37b.jpg"
      },
      {
        name: "Grandes baies vitrées",
        detail: "Un salon lumineux ouvert sur le paysage.",
        image: "https://www.livarea.ch/media/d7/24/63/1786316219/lichtdurchflutetes-wohnzimmer-grossen-fensterfronten-transparenten-miniforms-couchtisch-so-208413.jpg?ts=1786316219"
      }
    ]
  },
  {
    category: "LA CUISINE",
    title: "La cuisine de nos rêves",
    description: "Il faut bien un endroit pour préparer de bons petits plats !",
    options: [
      {
        name: "Îlot central",
        detail: "Une cuisine moderne avec un grand îlot central.",
        image: "https://images.ctfassets.net/j4m9q0fykyy4/3Qb0GN3MSYKLVtFay5aPMq/4b20207fc403082794992adf8bc2d2ba/cuisine-ilot-central__banner-1.jpeg"
      },
      {
        name: "Cuisine blanche et bois",
        detail: "Une cuisine lumineuse aux tons naturels.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1oYJR1V5oMX-K42a1tXKM4hvvIQz-ltD4Q_J_ukDE7_QtQoMJOZZwPZo&s=10"
      }
    ]
  },
  {
    category: "NOTRE CHAMBRE",
    title: "Notre petit cocon",
    description: "Un espace rien qu'à nous pour se reposer.",
    options: [
      {
        name: "Ambiance cocooning",
        detail: "Un lit douillet et des matières toutes douces.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFkbHunO5K9ofkf35uQr0y_lfqjzAeOYi075yN13p3SzcYtH00dLaVTAct&s=10"
      },
      {
        name: "Chambre lumineuse",
        detail: "Une chambre claire avec une décoration épurée.",
        image: "https://www.livarea.de/media/95/f2/54/1778804829/elegantes-schlafzimmer-voluminoesem-beigen-polsterbett-weichen-lichtkranz-weissen-rueckwan-839848.jpg?ts=1778804829"
      }
    ]
  },
  {
    category: "LA SALLE DE BAIN",
    title: "Notre salle de bain",
    description: "Pour commencer et terminer les journées tranquillement.",
    options: [
      {
        name: "Grande baignoire",
        detail: "Une baignoire îlot dans une ambiance de spa.",
        image: "https://pipcke.fr/idees-deco/wp-content/uploads/2026/07/baignoire-ilot-chaleureuse.png"
      },
      {
        name: "Douche à l'italienne",
        detail: "Une grande douche vitrée et moderne.",
        image: "https://t3.ftcdn.net/jpg/12/86/48/16/360_F_1286481641_cNJQOfHz8NB9w46MqmosPBXNZFdzdGya.jpg"
      }
    ]
  },
  {
    category: "LES PETITS PLUS",
    title: "Le petit rêve en plus",
    description: "Pour terminer, choisissons ce qui rendra cette maison unique.",
    options: [
      {
        name: "Une piscine",
        detail: "Une jolie piscine extérieure pour les beaux jours.",
        image: "https://www.waterair.com/wp-content/uploads/2025/12/piscine-rectangle-semie-enterree-540x540.webp"
      },
      {
        name: "Une bibliothèque",
        detail: "Une pièce remplie de livres et de coins lecture.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwwkGH0ppmNFa2e5MkYxkWlJl1QTcGgFpqp72Ue8LjA1-eUSQc6gegy-M&s=10"
      }
    ]
  }
];


let currentStep = 0;
let selections = new Array(steps.length).fill(null);

const intro = document.getElementById("intro");
const builder = document.getElementById("builder");
const finalScreen = document.getElementById("final-screen");

const startButton = document.getElementById("start-button");
const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");

const stepCategory = document.getElementById("step-category");
const stepTitle = document.getElementById("step-title");
const stepDescription = document.getElementById("step-description");

const choicesContainer = document.getElementById("choices");
const progressFill = document.getElementById("progress-fill");
const stepCounter = document.getElementById("step-counter");
const progressPercent = document.getElementById("progress-percent");

const previewGrid = document.getElementById("preview-grid");
const previewCount = document.getElementById("preview-count");
const finalMoodboard = document.getElementById("final-moodboard");

function startGame() {
  intro.classList.add("hidden");
  finalScreen.classList.add("hidden");
  builder.classList.remove("hidden");

  currentStep = 0;
  renderStep();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderStep() {
  const step = steps[currentStep];

  stepCategory.textContent = step.category;
  stepTitle.textContent = step.title;
  stepDescription.textContent = step.description;

  const percent = Math.round(((currentStep + 1) / steps.length) * 100);

  stepCounter.textContent = `Étape ${currentStep + 1} sur ${steps.length}`;
  progressPercent.textContent = `${percent} %`;
  progressFill.style.width = `${percent}%`;

  previousButton.disabled = currentStep === 0;
  nextButton.disabled = selections[currentStep] === null;

  nextButton.textContent =
    currentStep === steps.length - 1
      ? "Découvrir notre maison ♡"
      : "Valider mon choix ♡";

  choicesContainer.innerHTML = "";

  step.options.forEach((option, index) => {
    const isSelected = selections[currentStep] === index;

    const card = document.createElement("button");
    card.type = "button";
    card.className = `choice-card ${isSelected ? "selected" : ""}`;

    card.setAttribute("aria-pressed", String(isSelected));

    const image = document.createElement("img");
    image.src = option.image;
    image.alt = option.name;
    image.loading = "lazy";

    const name = document.createElement("span");
    name.className = "choice-name";
    name.textContent = option.name;

    const detail = document.createElement("span");
    detail.className = "choice-detail";
    detail.textContent = option.detail;

    const check = document.createElement("span");
    check.className = "choice-check";
    check.textContent = isSelected ? "✓ CHOISI" : "♡ CHOISIR";

    card.append(image, name, detail, check);

    card.addEventListener("click", () => {
      selections[currentStep] = index;
      renderStep();
      renderPreview();
    });

    choicesContainer.appendChild(card);
  });

  renderPreview();
}

function renderPreview() {
  const selectedItems = selections
    .map((choiceIndex, stepIndex) => {
      if (choiceIndex === null) return null;

      return {
        ...steps[stepIndex].options[choiceIndex],
        category: steps[stepIndex].category
      };
    })
    .filter(Boolean);

  previewCount.textContent = `${selectedItems.length} / ${steps.length}`;
  previewGrid.innerHTML = "";

  if (selectedItems.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-preview";
    empty.textContent = "Nos premières inspirations apparaîtront ici…";
    previewGrid.appendChild(empty);
    return;
  }

  selectedItems.forEach(item => {
    const card = document.createElement("div");
    card.className = "preview-item";

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.name;
    image.loading = "lazy";

    const label = document.createElement("span");
    label.textContent = item.name;

    card.append(image, label);
    previewGrid.appendChild(card);
  });
}

function goNext() {
  if (selections[currentStep] === null) return;

  if (currentStep < steps.length - 1) {
    currentStep++;
    renderStep();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    showFinal();
  }
}

function goPrevious() {
  if (currentStep === 0) return;

  currentStep--;
  renderStep();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showFinal() {
  builder.classList.add("hidden");
  finalScreen.classList.remove("hidden");

  finalMoodboard.innerHTML = "";

  selections.forEach((choiceIndex, stepIndex) => {
    const option = steps[stepIndex].options[choiceIndex];

    const card = document.createElement("article");
    card.className = "final-card";

    const image = document.createElement("img");
    image.src = option.image;
    image.alt = option.name;
    image.loading = "lazy";

    const category = document.createElement("span");
    category.textContent = steps[stepIndex].category;

    const name = document.createElement("h4");
    name.textContent = option.name;

    card.append(image, category, name);
    finalMoodboard.appendChild(card);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function editChoices() {
  finalScreen.classList.add("hidden");
  builder.classList.remove("hidden");

  currentStep = 0;
  renderStep();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function restartGame() {
  selections = new Array(steps.length).fill(null);
  currentStep = 0;

  finalScreen.classList.add("hidden");
  builder.classList.add("hidden");
  intro.classList.remove("hidden");

  renderPreview();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

startButton.addEventListener("click", startGame);
previousButton.addEventListener("click", goPrevious);
nextButton.addEventListener("click", goNext);

document.getElementById("edit-button").addEventListener("click", editChoices);
document.getElementById("restart-button").addEventListener("click", restartGame);

renderPreview();
