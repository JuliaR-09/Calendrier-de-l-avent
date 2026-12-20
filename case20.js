
document.addEventListener("DOMContentLoaded", () => {
  const differences = [
    { id: 1, name: "Lumière du plafond", x: 76, y: 25, r: 7 },
    { id: 2, name: "Voyant rouge du sèche-mains", x: 17, y: 43, r: 6 },
    { id: 3, name: "Cœur avec les mains", x: 17, y: 52, r: 8 },
    { id: 4, name: "Doigt de la fille à droite", x: 69, y: 49, r: 8 },
    { id: 5, name: "Pantalon noir", x: 86, y: 68, r: 10 },
    { id: 6, name: "Robinet dans le reflet", x: 43, y: 69, r: 10 },
    { id: 7, name: "Trou du lavabo", x: 41, y: 92, r: 8 }
  ];

  const foundIds = new Set();

  const counter = document.getElementById("counter");
  const progressFill = document.getElementById("progress-fill");
  const diffList = document.getElementById("diff-list");
  const hintButton = document.getElementById("hint-button");
  const restartButton = document.getElementById("restart-button");
  const victoryModal = document.getElementById("victory-modal");
  const closeModal = document.getElementById("close-modal");

  const wrappers = [
    {
      element: document.getElementById("wrapper-1"),
      markers: document.getElementById("markers-1")
    },
    {
      element: document.getElementById("wrapper-2"),
      markers: document.getElementById("markers-2")
    }
  ];

  let hintTimeout = null;
  let hintIndex = 0;
  let gameFinished = false;

  function updateProgress() {
    const total = foundIds.size;

    counter.textContent = `${total} / 7`;
    progressFill.style.width = `${(total / 7) * 100}%`;

    if (total === 7) {
      gameFinished = true;
      setTimeout(showVictory, 550);
    }
  }

  function renderFoundList() {
    diffList.innerHTML = "";

    if (foundIds.size === 0) {
      const empty = document.createElement("li");
      empty.className = "empty-message";
      empty.textContent = "Les différences apparaîtront ici au fur et à mesure…";
      diffList.appendChild(empty);
      return;
    }

    differences.forEach((difference) => {
      if (!foundIds.has(difference.id)) return;

      const item = document.createElement("li");
      item.className = "found";
      item.textContent = `♡ ${difference.name}`;
      diffList.appendChild(item);
    });
  }

  function addMarker(difference, markerContainer, isHint = false) {
    const marker = document.createElement("div");
    marker.className = isHint ? "marker hint" : "marker";

    marker.style.left = `${difference.x}%`;
    marker.style.top = `${difference.y}%`;

    const wrapper = markerContainer.parentElement;
    const width = wrapper.getBoundingClientRect().width;
    const size = Math.max(28, Math.min(48, width * 0.09));

    marker.style.setProperty("--marker-size", `${size}px`);
    marker.dataset.difference = difference.id;

    markerContainer.appendChild(marker);
    return marker;
  }

  function markDifference(difference) {
    if (foundIds.has(difference.id) || gameFinished) return;

    foundIds.add(difference.id);

    wrappers.forEach((wrapper) => {
      addMarker(difference, wrapper.markers);
    });

    renderFoundList();
    updateProgress();
  }

  function showMiss(wrapper, x, y) {
    const miss = document.createElement("div");
    miss.className = "miss-marker";
    miss.textContent = "×";
    miss.style.left = `${x}%`;
    miss.style.top = `${y}%`;

    wrapper.markers.appendChild(miss);

    setTimeout(() => miss.remove(), 700);
  }

  function handleImageClick(event, wrapperData) {
    if (gameFinished) return;

    const image = wrapperData.element.querySelector("img");
    const rect = image.getBoundingClientRect();

    const clickX = ((event.clientX - rect.left) / rect.width) * 100;
    const clickY = ((event.clientY - rect.top) / rect.height) * 100;

    if (
      clickX < 0 || clickX > 100 ||
      clickY < 0 || clickY > 100
    ) {
      return;
    }

    const difference = differences.find((item) => {
      if (foundIds.has(item.id)) return false;

      const dx = (clickX - item.x) / item.r;
      const dy = (clickY - item.y) / item.r;

      return Math.sqrt(dx * dx + dy * dy) <= 1;
    });

    if (difference) {
      markDifference(difference);
    } else {
      showMiss(
        wrapperData,
        clickX,
        clickY
      );
    }
  }

  wrappers.forEach((wrapperData) => {
    wrapperData.element.addEventListener("click", (event) => {
      handleImageClick(event, wrapperData);
    });
  });

  function showHint() {
    if (gameFinished) return;

    const remaining = differences.filter(
      (difference) => !foundIds.has(difference.id)
    );

    if (remaining.length === 0) return;

    if (hintTimeout) {
      clearTimeout(hintTimeout);
    }

    wrappers.forEach((wrapper) => {
      wrapper.markers.querySelectorAll(".marker.hint").forEach((marker) => {
        marker.remove();
      });
    });

    const difference = remaining[hintIndex % remaining.length];
    hintIndex++;

    wrappers.forEach((wrapper) => {
      addMarker(difference, wrapper.markers, true);
    });

    hintButton.textContent = "💡 Voilà un indice !";

    hintTimeout = setTimeout(() => {
      wrappers.forEach((wrapper) => {
        wrapper.markers.querySelectorAll(".marker.hint").forEach((marker) => {
          marker.remove();
        });
      });

      hintButton.textContent = "💡 Un indice";
      hintTimeout = null;
    }, 1800);
  }

  function showVictory() {
    victoryModal.classList.add("show");
    victoryModal.setAttribute("aria-hidden", "false");
    createConfetti();
  }

  function hideVictory() {
    victoryModal.classList.remove("show");
    victoryModal.setAttribute("aria-hidden", "true");
  }

  function createConfetti() {
    const colors = ["#c17d83", "#e8c5c6", "#d9b477", "#8b5362", "#f4e4df"];

    for (let i = 0; i < 35; i++) {
      const piece = document.createElement("span");

      piece.style.position = "fixed";
      piece.style.zIndex = "30";
      piece.style.top = "-15px";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.width = `${6 + Math.random() * 6}px`;
      piece.style.height = `${8 + Math.random() * 8}px`;
      piece.style.borderRadius = "2px";
      piece.style.background = colors[
        Math.floor(Math.random() * colors.length)
      ];
      piece.style.pointerEvents = "none";

      const duration = 2 + Math.random() * 2;

      piece.animate(
        [
          { transform: "translateY(0) rotate(0deg)", opacity: 1 },
          {
            transform: `translateY(${window.innerHeight + 40}px) rotate(${Math.random() * 800}deg)`,
            opacity: 0.2
          }
        ],
        {
          duration: duration * 1000,
          easing: "ease-in",
          fill: "forwards"
        }
      );

      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), duration * 1000);
    }
  }

  function restartGame() {
    foundIds.clear();
    hintIndex = 0;
    gameFinished = false;

    if (hintTimeout) {
      clearTimeout(hintTimeout);
      hintTimeout = null;
    }

    wrappers.forEach((wrapper) => {
      wrapper.markers.innerHTML = "";
    });

    hintButton.textContent = "💡 Un indice";
    renderFoundList();
    updateProgress();
    hideVictory();
  }

  hintButton.addEventListener("click", showHint);
  restartButton.addEventListener("click", restartGame);
  closeModal.addEventListener("click", hideVictory);

  victoryModal.addEventListener("click", (event) => {
    if (event.target === victoryModal) {
      hideVictory();
    }
  });

  renderFoundList();
  updateProgress();
});
