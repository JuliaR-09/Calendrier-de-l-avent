
const game = document.getElementById("game");

/* =========================================
   RECETTES
========================================= */

const recipes = {
  cookies: {
    name: "Cookies aux pépites",
    emoji: "🍪",
    description: "Des cookies moelleux avec plein de chocolat.",
    time: "12 min",
    temperature: 180,
    bakeTime: 12,
    ingredients: [
      { id: "farine", name: "Farine", icon: "🌾", amount: 150, unit: "g" },
      { id: "beurre", name: "Beurre", icon: "🧈", amount: 85, unit: "g" },
      { id: "sucre", name: "Sucre", icon: "🍚", amount: 80, unit: "g" },
      { id: "oeuf", name: "Œuf", icon: "🥚", amount: 1, unit: "œuf" },
      { id: "chocolat", name: "Pépites de chocolat", icon: "🍫", amount: 100, unit: "g" },
      { id: "levure", name: "Levure chimique", icon: "🥄", amount: 5, unit: "g" }
    ],
    steps: [
      "Mélange le beurre mou et le sucre.",
      "Ajoute l'œuf et mélange.",
      "Verse la farine et la levure.",
      "Ajoute les pépites de chocolat.",
      "Mélange jusqu'à obtenir une pâte homogène.",
      "Forme les cookies et dépose-les sur la plaque."
    ]
  },

  brownie: {
    name: "Brownie au chocolat",
    emoji: "🍫",
    description: "Un brownie fondant au cœur bien chocolaté.",
    time: "20 min",
    temperature: 180,
    bakeTime: 20,
    ingredients: [
      { id: "chocolat", name: "Chocolat noir", icon: "🍫", amount: 180, unit: "g" },
      { id: "beurre", name: "Beurre", icon: "🧈", amount: 100, unit: "g" },
      { id: "sucre", name: "Sucre", icon: "🍚", amount: 100, unit: "g" },
      { id: "oeuf", name: "Œuf", icon: "🥚", amount: 2, unit: "œufs" },
      { id: "farine", name: "Farine", icon: "🌾", amount: 65, unit: "g" }
    ],
    steps: [
      "Fais fondre ensemble le chocolat noir et le beurre.",
      "Ajoute le sucre au mélange fondu.",
      "Casse les deux œufs et incorpore-les.",
      "Ajoute la farine.",
      "Mélange jusqu'à obtenir une pâte homogène.",
      "Verse la préparation dans le moule."
    ]
  },

  cupcakes: {
    name: "Cupcakes à la vanille",
    emoji: "🧁",
    description: "De petits gâteaux doux à décorer comme tu veux.",
    time: "18 min",
    temperature: 180,
    bakeTime: 18,
    ingredients: [
      { id: "farine", name: "Farine", icon: "🌾", amount: 125, unit: "g" },
      { id: "beurre", name: "Beurre", icon: "🧈", amount: 100, unit: "g" },
      { id: "sucre", name: "Sucre", icon: "🍚", amount: 100, unit: "g" },
      { id: "oeuf", name: "Œuf", icon: "🥚", amount: 2, unit: "œufs" },
      { id: "lait", name: "Lait", icon: "🥛", amount: 50, unit: "ml" },
      { id: "levure", name: "Levure chimique", icon: "🥄", amount: 5, unit: "g" },
      { id: "vanille", name: "Extrait de vanille", icon: "🍯", amount: 5, unit: "ml" }
    ],
    steps: [
      "Travaille le beurre mou avec le sucre.",
      "Ajoute les œufs et mélange.",
      "Verse la farine et la levure.",
      "Ajoute le lait et l'extrait de vanille.",
      "Mélange jusqu'à obtenir une pâte lisse.",
      "Répartis la pâte dans les moules à cupcakes."
    ]
  }
};

const extras = [
  { id: "sel", name: "Sel", icon: "🧂" },
  { id: "citron", name: "Citron", icon: "🍋" },
  { id: "amandes", name: "Amandes", icon: "🥜" },
  { id: "miel", name: "Miel", icon: "🍯" }
];

/* =========================================
   ÉTAT DU JEU
========================================= */

const state = {
  step: "recipe",
  recipeId: null,
  selected: new Set(),
  ingredientIndex: 0,
  added: [],
  mixProgress: 0,
  ovenStarted: false,
  ovenDone: false,

  icing: "#f5e8d4",
  drawColor: "#b65e57",
  drawMode: "draw",
  drawingData: null,
  decorations: []
};

let toastTimer = null;
let dragState = null;
let ovenInterval = null;
let mixLastAngle = null;
let mixAccumulated = 0;

function currentRecipe() {
  return recipes[state.recipeId];
}

/* =========================================
   OUTILS GÉNÉRAUX
========================================= */

function showToast(message) {
  let toast = document.querySelector(".toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2100);
}

function setStep(step) {
  state.step = step;

  const order = ["recipe", "shopping", "prep", "oven", "decorate"];
  const current = order.indexOf(step);

  document.querySelectorAll(".progress-step").forEach(element => {
    const index = order.indexOf(element.dataset.step);

    element.classList.toggle("active", element.dataset.step === step);
    element.classList.toggle("done", index < current);
  });
}

function render() {
  setStep(state.step);

  if (state.step === "recipe") renderRecipes();
  if (state.step === "shopping") renderShopping();
  if (state.step === "prep") renderPrep();
  if (state.step === "oven") renderOven();
  if (state.step === "decorate") renderDecorate();
}

/* =========================================
   1. CHOIX DE LA RECETTE
========================================= */

function renderRecipes() {
  game.innerHTML = `
    <section class="panel">
      <div class="section-heading">
        <h2>À toi de choisir !</h2>
        <p>Quelle recette vas-tu préparer aujourd'hui ?</p>
      </div>

      <div class="recipe-grid">
        ${Object.entries(recipes).map(([id, recipe]) => `
          <button
            class="recipe-card ${state.recipeId === id ? "selected" : ""}"
            data-recipe="${id}"
            type="button"
          >
            <div class="recipe-art">${recipe.emoji}</div>

            <div class="recipe-info">
              <h3>${recipe.name}</h3>
              <p>${recipe.description}</p>
              <span class="recipe-time">⏱ ${recipe.time}</span>
            </div>
          </button>
        `).join("")}
      </div>

      <div class="action-row">
        <button
          class="primary-btn"
          id="chooseRecipe"
          type="button"
          ${state.recipeId ? "" : "disabled"}
        >
          Choisir cette recette →
        </button>
      </div>
    </section>
  `;

  document.querySelectorAll("[data-recipe]").forEach(card => {
    card.addEventListener("click", () => {
      state.recipeId = card.dataset.recipe;
      renderRecipes();
    });
  });

  document.getElementById("chooseRecipe").addEventListener("click", () => {
    if (!state.recipeId) return;

    state.selected = new Set();
    state.ingredientIndex = 0;
    state.added = [];
    state.mixProgress = 0;
    state.ovenStarted = false;
    state.ovenDone = false;
    state.decorations = [];
    state.drawingData = null;
    state.icing = "#f5e8d4";

    state.step = "shopping";
    render();
  });
}

/* =========================================
   2. LISTE DE COURSES
========================================= */

function renderShopping() {
  const recipe = currentRecipe();
  const needed = recipe.ingredients.map(item => item.id);

  const selectedCount = needed.filter(id => state.selected.has(id)).length;

  const items = [
    ...recipe.ingredients.map(item => ({
      ...item,
      required: true
    })),

    ...extras.filter(item => !needed.includes(item.id)).map(item => ({
      ...item,
      required: false
    }))
  ];

  game.innerHTML = `
    <section class="panel">
      <div class="section-heading">
        <h2>La liste de courses</h2>
        <p>
          Choisis les ingrédients dont tu auras besoin
          pour ${recipe.name.toLowerCase()}.
        </p>
      </div>

      <div class="shopping-grid">
        ${items.map(item => `
          <button
            class="shop-item ${state.selected.has(item.id) ? "chosen" : ""}"
            data-shop="${item.id}"
            type="button"
          >
            <span class="food-icon">${item.icon}</span>
            <strong>${item.name}</strong>
            <small>${item.required ? "À trouver en rayon" : "Autre rayon"}</small>
          </button>
        `).join("")}
      </div>

      <p class="shopping-count">
        ${selectedCount} ingrédient(s) nécessaire(s) trouvé(s)
        sur ${recipe.ingredients.length}.
      </p>

      <div class="action-row">
        <button class="secondary-btn" id="backRecipe" type="button">
          ← Changer de recette
        </button>

        <button class="primary-btn" id="finishShopping" type="button">
          Passer en cuisine →
        </button>
      </div>
    </section>
  `;

  document.querySelectorAll("[data-shop]").forEach(item => {
    item.addEventListener("click", () => {
      const id = item.dataset.shop;

      if (state.selected.has(id)) {
        state.selected.delete(id);
      } else {
        state.selected.add(id);
      }

      renderShopping();
    });
  });

  document.getElementById("backRecipe").addEventListener("click", () => {
    state.step = "recipe";
    render();
  });

  document.getElementById("finishShopping").addEventListener("click", () => {
    const missing = recipe.ingredients.filter(item => !state.selected.has(item.id));

    if (missing.length) {
      showToast(
        "Il manque encore : " +
        missing.map(item => item.name).join(", ") +
        " !"
      );
      return;
    }

    state.ingredientIndex = 0;
    state.added = [];
    state.step = "prep";

    render();
  });
}

/* =========================================
   3. PRÉPARATION
========================================= */

function renderPrep() {
  const recipe = currentRecipe();
  const ingredient = recipe.ingredients[state.ingredientIndex];

  const allDone = state.ingredientIndex >= recipe.ingredients.length;

  /* Tous les ingrédients ont été ajoutés */

  if (allDone) {
    game.innerHTML = `
      <section class="panel">
        <div class="section-heading">
          <h2>Tous les ingrédients sont dans le saladier !</h2>
          <p>Il ne reste plus qu'à mélanger la préparation.</p>
        </div>

        <div class="mix-zone">
          <h3>À toi de mélanger !</h3>
          <p>Fais tourner ton doigt ou ta souris en cercle dans le saladier.</p>

          <div class="mix-bowl" id="mixBowl">🥣</div>

          <div class="mix-progress">
            <span id="mixBar" style="width:${state.mixProgress}%"></span>
          </div>

          <p id="mixLabel">${Math.round(state.mixProgress)} %</p>
        </div>

        <div class="action-row">
          <button
            class="primary-btn"
            id="finishMix"
            type="button"
            ${state.mixProgress >= 100 ? "" : "disabled"}
          >
            Terminer la préparation →
          </button>
        </div>
      </section>
    `;

    setupMixing();

    document.getElementById("finishMix").addEventListener("click", () => {
      if (state.mixProgress < 100) return;

      state.step = "oven";
      render();
    });

    return;
  }

  const stockCount = ingredient.id === "oeuf"
    ? (ingredient.amount === 1 ? 2 : 3)
    : 1;

  game.innerHTML = `
    <section class="panel">
      <div class="section-heading">
        <h2>En cuisine !</h2>
        <p>Fais glisser les ingrédients dans le saladier, un par un.</p>
      </div>

      <div class="kitchen-layout">

        <div class="recipe-sheet">
          <h3>${recipe.name}</h3>

          <ul>
            ${recipe.ingredients.map((item, index) => `
              <li class="${index === state.ingredientIndex ? "current" : ""}">
                ${item.name} :
                <strong>${item.amount} ${item.unit}</strong>
                ${state.added.some(added => added.id === item.id) ? " ✓" : ""}
              </li>
            `).join("")}
          </ul>

          <p class="recipe-note">
            Étape ${state.ingredientIndex + 1} sur ${recipe.ingredients.length} :
            ${recipe.steps[Math.min(state.ingredientIndex, recipe.steps.length - 1)]}
          </p>
        </div>

        <div class="kitchen-side">

          <div class="instruction-card">
            <p class="eyebrow">INGRÉDIENT SUIVANT</p>
            <h3>${ingredient.icon} ${ingredient.name}</h3>
            <p>
              Repère-le dans ton plan de travail
              et fais-le glisser dans le saladier.
            </p>
          </div>

          <div>
            <p class="inventory-title">Ton plan de travail</p>

            <div class="inventory-grid">
              ${recipe.ingredients.map((item, index) => {
                const done = index < state.ingredientIndex;
                const current = index === state.ingredientIndex;

                return `
                  <div
                    class="inventory-item ${done ? "used" : ""} ${current ? "next-item" : ""}"
                    ${current ? `data-drag="ingredient" data-id="${item.id}"` : ""}
                    style="${current ? "touch-action:none;cursor:grab" : ""}"
                  >
                    <span class="food-icon">${item.icon}</span>
                    <strong>${item.name}</strong>

                    <small>
                      ${done ? "Ajouté ✓" : current ? "À glisser" : "En attente"}
                    </small>

                    ${current && item.id === "oeuf"
                      ? `<span class="stock">${stockCount} œufs disponibles</span>`
                      : ""}
                  </div>
                `;
              }).join("")}
            </div>
          </div>

          <div class="bowl-zone" id="bowlZone" data-dropzone="bowl">
            <div class="bowl-illustration">🥣</div>
            <strong>Le saladier</strong>
            <small>Dépose ici : ${ingredient.name}</small>

            <div class="bowl-added">
              ${state.added.map(item => `
                <span class="bowl-chip">${item.icon} ${item.name}</span>
              `).join("")}
            </div>
          </div>

          <div class="amount-box" id="amountBox" hidden>
            <h3>Quelle quantité ?</h3>

            <p>
              La recette demande exactement
              <strong>${ingredient.amount} ${ingredient.unit}</strong>.
            </p>

            <div class="amount-controls">
              <button id="minusAmount" type="button">−</button>

              <div class="amount-value">
                <input
                  id="amountInput"
                  type="number"
                  min="0"
                  step="${ingredient.id === "oeuf" ? "1" : "5"}"
                  value=""
                  placeholder="Quantité"
                />
                <small>${ingredient.unit}</small>
              </div>

              <button id="plusAmount" type="button">+</button>
            </div>

            <p class="feedback" id="amountFeedback"></p>

            <button class="primary-btn" id="confirmAmount" type="button">
              Ajouter au saladier
            </button>
          </div>

        </div>
      </div>
    </section>
  `;
}

/* =========================================
   CONFIRMATION DES QUANTITÉS
========================================= */

function setupAmountControls(ingredient) {
  const input = document.getElementById("amountInput");
  const minus = document.getElementById("minusAmount");
  const plus = document.getElementById("plusAmount");
  const confirm = document.getElementById("confirmAmount");
  const feedback = document.getElementById("amountFeedback");

  if (!input || !minus || !plus || !confirm || !feedback) return;

  const increment = ingredient.id === "oeuf" ? 1 : 5;

  minus.addEventListener("click", () => {
    input.value = Math.max(
      0,
      (Number(input.value) || 0) - increment
    );
  });

  plus.addEventListener("click", () => {
    input.value = (Number(input.value) || 0) + increment;
  });

  confirm.addEventListener("click", () => {
    const value = Number(input.value);

    if (input.value.trim() === "" || !Number.isFinite(value)) {
      feedback.textContent = "Indique une quantité.";
      return;
    }

    if (value !== ingredient.amount) {
      feedback.textContent = "Ce n'est pas la bonne quantité. Réessaie !";
      return;
    }

    if (state.added.some(item => item.id === ingredient.id)) return;

    state.added.push({
      id: ingredient.id,
      name: ingredient.name,
      icon: ingredient.icon,
      amount: value,
      unit: ingredient.unit
    });

    state.ingredientIndex++;

    renderPrep();
  });
}

/* =========================================
   MÉLANGE DANS LE SALADIER
========================================= */

function setupMixing() {
  const bowl = document.getElementById("mixBowl");
  const bar = document.getElementById("mixBar");
  const label = document.getElementById("mixLabel");
  const finish = document.getElementById("finishMix");

  if (!bowl || !bar || !label || !finish) return;

  bowl.style.touchAction = "none";

  function pointAngle(event) {
    const rect = bowl.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    return Math.atan2(
      event.clientY - centerY,
      event.clientX - centerX
    );
  }

  bowl.addEventListener("pointerdown", event => {
    event.preventDefault();

    bowl.setPointerCapture(event.pointerId);

    mixLastAngle = pointAngle(event);
    mixAccumulated = 0;

    bowl.classList.add("mixing");
  });

  bowl.addEventListener("pointermove", event => {
    if (mixLastAngle === null) return;

    const angle = pointAngle(event);

    let delta = angle - mixLastAngle;

    if (delta > Math.PI) delta -= Math.PI * 2;
    if (delta < -Math.PI) delta += Math.PI * 2;

    mixAccumulated += Math.abs(delta);
    mixLastAngle = angle;

    if (mixAccumulated > 0.2 && state.mixProgress < 100) {
      state.mixProgress = Math.min(
        100,
        state.mixProgress + mixAccumulated * 2.2
      );

      mixAccumulated = 0;

      bar.style.width = state.mixProgress + "%";
      label.textContent = Math.round(state.mixProgress) + " %";

      finish.disabled = state.mixProgress < 100;
    }
  });

  function stopMixing() {
    mixLastAngle = null;
    bowl.classList.remove("mixing");
  }

  bowl.addEventListener("pointerup", stopMixing);
  bowl.addEventListener("pointercancel", stopMixing);
}

/* =========================================
   4. CUISSON
========================================= */

function renderOven() {
  const recipe = currentRecipe();

  if (state.ovenDone) {
    game.innerHTML = `
      <section class="panel">
        <div class="oven-card">
          <div class="oven-icon">✨🍰✨</div>

          <h2>La cuisson est terminée !</h2>

          <p>
            Ton ${recipe.name.toLowerCase()} est prêt.
            Il ne reste plus qu'à le décorer.
          </p>

          <div class="action-row">
            <button class="primary-btn" id="goDecorate" type="button">
              Passer à la décoration →
            </button>
          </div>
        </div>
      </section>
    `;

    document.getElementById("goDecorate").addEventListener("click", () => {
      state.step = "decorate";
      render();
    });

    return;
  }

  game.innerHTML = `
    <section class="panel">
      <div class="oven-card">
        <div class="oven-icon">♨️</div>

        <h2>Direction le four !</h2>

        <p>
          Préchauffe le four à
          <strong>${recipe.temperature} °C</strong>,
          puis enfourne ta préparation pendant
          <strong>${recipe.bakeTime} minutes</strong>.
        </p>

        <div class="oven-display" id="ovenDisplay">
          ${state.ovenStarted ? "00:12" : "PRÊT"}
        </div>

        <div class="oven-progress">
          <span id="ovenBar"></span>
        </div>

        <p id="ovenMessage">
          Le four attend ta préparation.
        </p>

        <div class="action-row">
          <button
            class="primary-btn"
            id="startOven"
            type="button"
            ${state.ovenStarted ? "disabled" : ""}
          >
            ${state.ovenStarted ? "Cuisson en cours…" : "Lancer la cuisson"}
          </button>
        </div>
      </div>
    </section>
  `;

  document.getElementById("startOven").addEventListener("click", startOvenTimer);
}

function startOvenTimer() {
  if (state.ovenStarted) return;

  state.ovenStarted = true;

  let remaining = 12;

  const display = document.getElementById("ovenDisplay");
  const bar = document.getElementById("ovenBar");
  const message = document.getElementById("ovenMessage");
  const button = document.getElementById("startOven");

  if (!display || !bar || !message || !button) return;

  button.disabled = true;
  button.textContent = "Cuisson en cours…";

  display.textContent = "00:12";
  message.textContent = "La cuisson est en cours…";

  clearInterval(ovenInterval);

  ovenInterval = setInterval(() => {
    remaining--;

    display.textContent = "00:" + String(remaining).padStart(2, "0");

    bar.style.width = ((12 - remaining) / 12 * 100) + "%";

    if (remaining <= 0) {
      clearInterval(ovenInterval);
      ovenInterval = null;

      state.ovenDone = true;
      renderOven();
    }
  }, 1000);
}

/* =========================================
   5. DÉCORATION DU GÂTEAU
========================================= */

function cakeMarkup() {
  return `
    <div class="cake" id="cake">
      <div class="cake-plate"></div>
      <div class="cake-body"></div>

      <div class="cake-top">
        <div class="cake-icing" id="cakeIcing"></div>
      </div>

      <canvas id="drawingCanvas"></canvas>

      <div class="cake-decorations" id="cakeDecorations">
        ${state.decorations.map(decoration => `
          <div
            class="cake-decoration"
            data-decoration="${decoration.id}"
            style="left:${decoration.x}%;top:${decoration.y}%"
          >
            ${decoration.emoji}
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function renderDecorate() {
  game.innerHTML = `
    <section class="panel">
      <div class="section-heading">
        <h2>À toi de jouer, cheffe !</h2>
        <p>Choisis ton glaçage, dessine et place les décorations où tu veux.</p>
      </div>

      <div class="decorate-layout">

        <div class="cake-stage">
          ${cakeMarkup()}
        </div>

        <aside class="decor-panel">
          <h3>Mon atelier</h3>

          <div class="decor-group">
            <span class="decor-label">Couleur du glaçage</span>

            <div class="color-options">
              ${[
                "#f5e8d4",
                "#f0c7c1",
                "#d9e3ce",
                "#c5d6e5",
                "#e7d2a7",
                "#d9c7e6",
                "#b65e57",
                "#7d9879"
              ].map(color => `
                <button
                  class="color-dot ${state.icing === color ? "active" : ""}"
                  data-icing="${color}"
                  style="background:${color}"
                  aria-label="Choisir cette couleur"
                  type="button"
                ></button>
              `).join("")}
            </div>
          </div>

          <div class="decor-group">
            <span class="decor-label">Dessiner sur le gâteau</span>

            <div class="draw-tools">
              <button
                class="tool-btn ${state.drawMode === "draw" ? "active" : ""}"
                data-mode="draw"
                type="button"
              >
                ✎ Dessiner
              </button>

              <button
                class="tool-btn ${state.drawMode === "erase" ? "active" : ""}"
                data-mode="erase"
                type="button"
              >
                Gomme
              </button>

              <button class="tool-btn" id="clearDrawing" type="button">
                Effacer
              </button>
            </div>

            <div class="color-options" style="margin-top:10px">
              ${[
                "#b65e57",
                "#e5a6a2",
                "#d6a64e",
                "#6f8b70",
                "#7c83ad",
                "#ffffff",
                "#563e36"
              ].map(color => `
                <button
                  class="color-dot ${state.drawColor === color ? "active" : ""}"
                  data-drawcolor="${color}"
                  style="background:${color}"
                  aria-label="Choisir cette couleur de dessin"
                  type="button"
                ></button>
              `).join("")}
            </div>
          </div>

          <div class="decor-group">
            <span class="decor-label">Décorations à faire glisser</span>

            <div class="topping-palette">
              <div class="topping" data-drag="topping" data-emoji="🍓">🍓</div>
              <div class="topping" data-drag="topping" data-emoji="🫐">🫐</div>
              <div class="topping" data-drag="topping" data-emoji="🍒">🍒</div>
              <div class="topping" data-drag="topping" data-emoji="🍬">🍬</div>
              <div class="topping" data-drag="topping" data-emoji="🍫">🍫</div>
              <div class="topping" data-drag="topping" data-emoji="✨">✨</div>
              <div class="topping" data-drag="topping" data-emoji="🤍">🤍</div>
              <div class="topping" data-drag="topping" data-emoji="🌿">🌿</div>
            </div>

            <p class="small-note">
              Attrape une décoration et dépose-la directement sur le gâteau.
              Tu peux ensuite la déplacer.
            </p>
          </div>

          <div class="action-row">
            <button class="secondary-btn" id="resetCake" type="button">
              Recommencer
            </button>

            <button class="primary-btn" id="finishCake" type="button">
              Terminer ♡
            </button>
          </div>
        </aside>
      </div>
    </section>
  `;

  document.getElementById("cakeIcing").style.background = state.icing;

  setupCanvas(true);
  setupDecorationControls();
}

/* =========================================
   DESSIN SUR LE GÂTEAU
========================================= */

function setupCanvas(interactive = true) {
  const canvas = document.getElementById("drawingCanvas");
  const cake = document.getElementById("cake");

  if (!canvas || !cake) return;

  const ctx = canvas.getContext("2d");

  const rect = cake.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;

  canvas.width = Math.round(rect.width * ratio);
  canvas.height = Math.round(rect.height * ratio);

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  canvas.style.pointerEvents = interactive ? "auto" : "none";

  /* Restaurer les dessins précédents */

  if (state.drawingData) {
    const image = new Image();

    image.onload = () => {
      ctx.drawImage(image, 0, 0, rect.width, rect.height);
    };

    image.src = state.drawingData;
  }

  if (!interactive) return;

  canvas.style.touchAction = "none";

  let drawing = false;

  function getPosition(event) {
    const bounds = canvas.getBoundingClientRect();

    return {
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top
    };
  }

  canvas.addEventListener("pointerdown", event => {
    event.preventDefault();

    drawing = true;
    canvas.setPointerCapture(event.pointerId);

    const position = getPosition(event);

    ctx.beginPath();
    ctx.moveTo(position.x, position.y);
  });

  canvas.addEventListener("pointermove", event => {
    if (!drawing) return;

    event.preventDefault();

    const position = getPosition(event);

    ctx.globalCompositeOperation =
      state.drawMode === "erase" ? "destination-out" : "source-over";

    ctx.strokeStyle = state.drawColor;
    ctx.lineWidth = 6;

    ctx.lineTo(position.x, position.y);
    ctx.stroke();
  });

  function stopDrawing() {
    if (!drawing) return;

    drawing = false;

    ctx.closePath();
    ctx.globalCompositeOperation = "source-over";

    state.drawingData = canvas.toDataURL("image/png");
  }

  canvas.addEventListener("pointerup", stopDrawing);
  canvas.addEventListener("pointercancel", stopDrawing);

  document.getElementById("clearDrawing").addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    state.drawingData = null;
  });
}

/* =========================================
   BOUTONS DE DÉCORATION
========================================= */

function setupDecorationControls() {
  document.querySelectorAll("[data-icing]").forEach(button => {
    button.addEventListener("click", () => {
      state.icing = button.dataset.icing;

      document.getElementById("cakeIcing").style.background = state.icing;

      document.querySelectorAll("[data-icing]").forEach(element => {
        element.classList.toggle("active", element === button);
      });
    });
  });

  document.querySelectorAll("[data-mode]").forEach(button => {
    button.addEventListener("click", () => {
      state.drawMode = button.dataset.mode;

      document.querySelectorAll("[data-mode]").forEach(element => {
        element.classList.toggle("active", element === button);
      });
    });
  });

  document.querySelectorAll("[data-drawcolor]").forEach(button => {
    button.addEventListener("click", () => {
      state.drawColor = button.dataset.drawcolor;

      document.querySelectorAll("[data-drawcolor]").forEach(element => {
        element.classList.toggle("active", element === button);
      });
    });
  });

  document.getElementById("resetCake").addEventListener("click", () => {
    state.decorations = [];
    state.drawingData = null;
    state.icing = "#f5e8d4";

    renderDecorate();
  });

  document.getElementById("finishCake").addEventListener("click", renderFinal);
}

/* =========================================
   6. ÉCRAN FINAL
========================================= */

function renderFinal() {
  game.innerHTML = `
    <section class="panel final-card">

      <div class="section-heading">
        <p class="eyebrow">CONCOURS DE PÂTISSERIE</p>
        <h2>Bravo, cheffe !</h2>
        <p>Voici ton chef-d'œuvre :</p>
      </div>

      <div class="cake-stage final-cake-stage">
        ${cakeMarkup()}
      </div>

      <p>
        Tu as choisi ta recette, trouvé les ingrédients,
        préparé ta pâte et décoré ton gâteau.
      </p>

      <p>
        <strong>
          Le concours est terminé… et le plus important,
          c'est de le déguster ensemble. ♡
        </strong>
      </p>

      <div class="action-row">
        <button class="primary-btn" id="restartGame" type="button">
          Recommencer le concours
        </button>

        <a
          class="secondary-btn"
          href="calendrier.html"
          style="text-decoration:none;display:inline-flex;align-items:center"
        >
          Retour au calendrier
        </a>
      </div>
    </section>
  `;

  document.getElementById("cakeIcing").style.background = state.icing;

  setupCanvas(false);

  document.getElementById("restartGame").addEventListener("click", () => {
    clearInterval(ovenInterval);
    ovenInterval = null;

    state.step = "recipe";
    state.recipeId = null;
    state.selected = new Set();
    state.ingredientIndex = 0;
    state.added = [];
    state.mixProgress = 0;
    state.ovenStarted = false;
    state.ovenDone = false;
    state.decorations = [];
    state.drawingData = null;
    state.icing = "#f5e8d4";
    state.drawColor = "#b65e57";
    state.drawMode = "draw";

    render();
  });
}

/* =========================================
   GLISSER-DÉPOSER
   Souris + écran tactile
========================================= */

function createDragGhost(event, type, id, emoji, label) {
  const ghost = document.createElement("div");

  ghost.className = "drag-ghost";
  ghost.textContent = type === "ingredient"
    ? "🥣 " + label
    : emoji;

  ghost.style.position = "fixed";
  ghost.style.left = event.clientX + "px";
  ghost.style.top = event.clientY + "px";
  ghost.style.pointerEvents = "none";
  ghost.style.zIndex = "99999";
  ghost.style.transform = "translate(-50%, -50%)";

  document.body.appendChild(ghost);

  dragState = {
    type,
    id,
    emoji,
    ghost,
    pointerId: event.pointerId
  };
}

document.addEventListener("pointerdown", event => {
  /* Déplacement d'une décoration déjà posée */

  const decoration = event.target.closest("[data-decoration]");

  if (decoration) {
    event.preventDefault();

    const item = state.decorations.find(
      element => String(element.id) === decoration.dataset.decoration
    );

    if (!item) return;

    createDragGhost(
      event,
      "decoration",
      item.id,
      item.emoji,
      item.emoji
    );

    return;
  }

  /* Ingrédient ou décoration à ajouter */

  const draggable = event.target.closest("[data-drag]");

  if (!draggable) return;

  const type = draggable.dataset.drag;
  const id = draggable.dataset.id;
  const emoji = draggable.dataset.emoji;

  let label = emoji;

  if (type === "ingredient") {
    const ingredient = currentRecipe()?.ingredients.find(
      item => item.id === id
    );

    if (!ingredient) return;

    label = ingredient.name;
  }

  event.preventDefault();

  createDragGhost(event, type, id, emoji, label);
});

/* Déplacement du fantôme */

document.addEventListener("pointermove", event => {
  if (!dragState || dragState.pointerId !== event.pointerId) return;

  event.preventDefault();

  dragState.ghost.style.left = event.clientX + "px";
  dragState.ghost.style.top = event.clientY + "px";

  if (dragState.type === "ingredient") {
    document.getElementById("bowlZone")?.classList.add("drag-over");
  }
});

/* Déposer l'élément */

document.addEventListener("pointerup", event => {
  if (!dragState || dragState.pointerId !== event.pointerId) return;

  const target = document.elementFromPoint(
    event.clientX,
    event.clientY
  );

  const dropZone = target?.closest("[data-dropzone]");
  const cake = target?.closest("#cake");

  const dragged = dragState;

  dragged.ghost.remove();
  dragState = null;

  document.getElementById("bowlZone")?.classList.remove("drag-over");

  /* Déposer un ingrédient dans le saladier */

  if (dragged.type === "ingredient") {
    if (dropZone?.dataset.dropzone !== "bowl") return;

    const expected = currentRecipe()?.ingredients[state.ingredientIndex];

    if (!expected || expected.id !== dragged.id) {
      showToast("Ce n'est pas l'ingrédient attendu !");
      return;
    }

    const amountBox = document.getElementById("amountBox");

    if (amountBox) {
      amountBox.hidden = false;

      /* Le bouton de confirmation est maintenant activé ici */
      setupAmountControls(expected);

      amountBox.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    }

    return;
  }

  /* Ajouter une décoration sur le gâteau */

  if (dragged.type === "topping" && cake) {
    const rect = cake.getBoundingClientRect();

    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    if (x > 8 && x < 92 && y > 8 && y < 88) {
      state.decorations.push({
        id: Date.now() + Math.random(),
        emoji: dragged.emoji,
        x,
        y
      });

      renderDecorate();
    }

    return;
  }

  /* Déplacer une décoration déjà posée */

  if (dragged.type === "decoration" && cake) {
    const rect = cake.getBoundingClientRect();

    const item = state.decorations.find(
      decoration => decoration.id === dragged.id
    );

    if (!item) return;

    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    if (x > 5 && x < 95 && y > 5 && y < 95) {
      item.x = x;
      item.y = y;

      renderDecorate();
    }
  }
});

/* Annuler un glisser-déposer interrompu */

document.addEventListener("pointercancel", () => {
  if (dragState?.ghost) {
    dragState.ghost.remove();
  }

  dragState = null;

  document.getElementById("bowlZone")?.classList.remove("drag-over");
});

/* =========================================
   LANCEMENT
========================================= */

render();
