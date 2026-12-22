
const questions = [
  {
    question: "Plutôt été ou hiver ?",
    options: [
      { label: "Été", emoji: "☀️", id: "a" },
      { label: "Hiver", emoji: "❄️", id: "b" }
    ],
    answer: "b"
  },
  {
    question: "Burger ou pizza ?",
    options: [
      { label: "Burger", emoji: "🍔", id: "a" },
      { label: "Pizza", emoji: "🍕", id: "b" }
    ],
    answer: "a"
  },
  {
    question: "Un film déjà vu ou une découverte ?",
    options: [
      { label: "Revoir un film connu", emoji: "🎞️", id: "a" },
      { label: "Découvrir un nouveau film", emoji: "🎬", id: "b" }
    ],
    answer: "b"
  },
  {
    question: "Lever de soleil ou coucher de soleil ?",
    options: [
      { label: "Lever de soleil", emoji: "🌅", id: "a" },
      { label: "Coucher de soleil", emoji: "🌇", id: "b" }
    ],
    answer: "b"
  },
  {
    question: "Plutôt épicé ou doux ?",
    options: [
      { label: "Épicé", emoji: "🌶️", id: "a" },
      { label: "Doux", emoji: "🥛", id: "b" }
    ],
    answer: "a"
  },
  {
    question: "Concert ou festival ?",
    options: [
      { label: "Concert", emoji: "🎤", id: "a" },
      { label: "Festival", emoji: "🎪", id: "b" }
    ],
    answer: "a"
  },
  {
    question: "Jeux solo ou multijoueurs ?",
    options: [
      { label: "Solo", emoji: "🕹️", id: "a" },
      { label: "Multijoueurs", emoji: "🎮", id: "b" }
    ],
    answer: "b"
  },
  {
    question: "Une soirée à la maison ou une sortie ?",
    options: [
      { label: "Rester chez soi", emoji: "🏡", id: "a" },
      { label: "Sortir", emoji: "🌃", id: "b" }
    ],
    answer: "a"
  },
  {
    question: "Le silence ou de la musique en fond ?",
    options: [
      { label: "De la musique", emoji: "🎵", id: "a" },
      { label: "Le silence", emoji: "🤫", id: "b" }
    ],
    answer: "a"
  },
  {
    question: "Comédie ou drame ?",
    options: [
      { label: "Comédie", emoji: "😂", id: "a" },
      { label: "Drame", emoji: "🎭", id: "b" }
    ],
    answer: "b"
  },
  {
    question: "Chocolat blanc ou chocolat noir ?",
    options: [
      { label: "Chocolat blanc", emoji: "🤍", id: "a" },
      { label: "Chocolat noir", emoji: "🍫", id: "b" }
    ],
    answer: "b"
  },
  {
    question: "Arriver en avance ou juste à l'heure ?",
    options: [
      { label: "En avance", emoji: "⏰", id: "a" },
      { label: "Juste à l'heure", emoji: "🕒", id: "b" }
    ],
    answer: "a"
  },
  {
    question: "Prévoir à l'avance ou improviser ?",
    options: [
      { label: "Prévoir à l'avance", emoji: "🗓️", id: "a" },
      { label: "Improviser", emoji: "🎲", id: "b" }
    ],
    answer: "a"
  },
  {
    question: "Faire rire ou faire réfléchir ?",
    options: [
      { label: "Faire rire", emoji: "😂", id: "a" },
      { label: "Faire réfléchir", emoji: "🧠", id: "b" }
    ],
    answer: "b"
  },
  {
    question: "Recevoir un compliment sur quoi ?",
    options: [
      { label: "Le physique", emoji: "✨", id: "a" },
      { label: "La personnalité", emoji: "💗", id: "b" }
    ],
    answer: "b"
  },
  {
    question: "Téléportation ou voyage dans le temps ?",
    options: [
      { label: "Téléportation", emoji: "🌀", id: "a" },
      { label: "Voyage dans le temps", emoji: "⌛", id: "b" }
    ],
    answer: "a"
  },
  {
    question: "Parler toutes les langues ou jouer de tous les instruments ?",
    options: [
      { label: "Parler toutes les langues", emoji: "🌍", id: "a" },
      { label: "Jouer de tous les instruments", emoji: "🎸", id: "b" }
    ],
    answer: "a"
  },
  {
    question: "Explorer l'espace ou les fonds marins ?",
    options: [
      { label: "L'espace", emoji: "🚀", id: "a" },
      { label: "Les fonds marins", emoji: "🌊", id: "b" }
    ],
    answer: "a"
  },
  {
    question: "Revivre son enfance ou découvrir son futur ?",
    options: [
      { label: "Revivre son enfance", emoji: "🧸", id: "a" },
      { label: "Découvrir son futur", emoji: "🔮", id: "b" }
    ],
    answer: "a"
  },
  {
    question: "Plutôt jeux vidéo ou jeux de société ?",
    options: [
      { label: "Jeux vidéo", emoji: "🎮", id: "a" },
      { label: "Jeux de société", emoji: "🎲", id: "b" }
    ],
    answer: "a"
  }
];

const quizElement = document.getElementById("quiz");
const resultsElement = document.getElementById("results");

const questionCounter = document.getElementById("question-counter");
const pointsCounter = document.getElementById("points-counter");
const progressFill = document.getElementById("progress-fill");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const choicesElement = document.getElementById("choices");
const validateButton = document.getElementById("validate-button");
const feedbackElement = document.getElementById("feedback");

const finalScore = document.getElementById("final-score");
const scoreMessage = document.getElementById("score-message");
const resultDescription = document.getElementById("result-description");
const reviewList = document.getElementById("review-list");
const restartButton = document.getElementById("restart-button");

let currentQuestion = 0;
let selectedAnswer = null;
let score = 0;
let answerHistory = [];
let shuffledQuestions = [];

function shuffle(array) {
  const copy = [...array];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

function startQuiz() {
  currentQuestion = 0;
  selectedAnswer = null;
  score = 0;
  answerHistory = [];
  shuffledQuestions = shuffle(questions).map(question => ({
      ...question,
      options: shuffle(question.options)
    }));

  quizElement.classList.remove("hidden");
  resultsElement.classList.add("hidden");

  renderQuestion();
}

function renderQuestion() {
  const question = shuffledQuestions[currentQuestion];

  selectedAnswer = null;

  questionCounter.textContent =
    `QUESTION ${currentQuestion + 1} / ${shuffledQuestions.length}`;

  pointsCounter.textContent =
    `${score} ${score > 1 ? "points" : "point"}`;

  progressFill.style.width =
    `${(currentQuestion / shuffledQuestions.length) * 100}%`;

  questionNumber.textContent =
    String(currentQuestion + 1).padStart(2, "0");

  questionText.textContent = question.question;
  feedbackElement.textContent = "";
  validateButton.disabled = true;

  validateButton.textContent =
    currentQuestion === shuffledQuestions.length - 1
      ? "Voir mon résultat ♡"
      : "Valider ma réponse";

  choicesElement.innerHTML = "";

  question.options.forEach(option => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "choice";
    button.setAttribute("aria-pressed", "false");

    const emoji = document.createElement("span");
    emoji.className = "choice-emoji";
    emoji.textContent = option.emoji;

    const label = document.createElement("span");
    label.className = "choice-label";
    label.textContent = option.label;

    const check = document.createElement("span");
    check.className = "choice-check";
    check.textContent = "✓";

    button.append(emoji, label, check);

    button.addEventListener("click", () => {
      selectAnswer(option.id);
    });

    choicesElement.appendChild(button);
  });
}

function selectAnswer(answerId) {
  selectedAnswer = answerId;

  const buttons = choicesElement.querySelectorAll(".choice");

  buttons.forEach(button => {
    const optionLabel = button.querySelector(".choice-label").textContent;
    const question = shuffledQuestions[currentQuestion];
    const option = question.options.find(item => item.label === optionLabel);
    const isSelected = option.id === answerId;

    button.classList.toggle("selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });

  feedbackElement.textContent = "Réponse choisie !";
  validateButton.disabled = false;
}

function validateAnswer() {
  if (selectedAnswer === null) return;

  const question = shuffledQuestions[currentQuestion];
  const correct = selectedAnswer === question.answer;

  if (correct) {
    score++;
  }

  const selectedOption = question.options.find(
    option => option.id === selectedAnswer
  );

  const correctOption = question.options.find(
    option => option.id === question.answer
  );

  answerHistory.push({
    question: question.question,
    selected: selectedOption.label,
    correctAnswer: correctOption.label,
    correct
  });

  currentQuestion++;

  if (currentQuestion < shuffledQuestions.length) {
    renderQuestion();
  } else {
    showResults();
  }
}

function getScoreMessage() {
  if (score === 20) {
    return {
      title: "TU CONNAÎS TA FEMME PAR CŒUR ♡",
      description: "20/20... franchement, difficile de faire mieux !"
    };
  }

  if (score >= 16) {
    return {
      title: "TU CONNAÎS BIEN TA FEMME ♡",
      description: "Pas mal du tout ! Tu connaîs vraiment beaucoup de choses sur moi."
    };
  }

  if (score >= 11) {
    return {
      title: "PAS MAL DU TOUT ♡",
      description: "Tu connaîs déjà pas mal de préférences... mais il reste quelques surprises !"
    };
  }

  if (score >= 6) {
    return {
      title: "IL RESTE DES CHOSES À APPRENDRE ♡",
      description: "Quelques réponses étaient piégeuses... il va falloir continuer à me découvrir !"
    };
  }

  return {
    title: "ON A ENCORE DU TRAVAIL ♡",
    description: "Ce quiz aura au moins permis de découvrir quelques nouvelles choses !"
  };
}

function showResults() {
  quizElement.classList.add("hidden");
  resultsElement.classList.remove("hidden");

  progressFill.style.width = "100%";

  finalScore.textContent = score;

  const message = getScoreMessage();
  scoreMessage.textContent = message.title;
  resultDescription.textContent = message.description;

  reviewList.innerHTML = "";

  answerHistory.forEach((answer, index) => {
    const item = document.createElement("article");
    item.className = `review-item ${answer.correct ? "correct" : "wrong"}`;

    const status = document.createElement("span");
    status.className = "review-status";
    status.textContent = answer.correct ? "✓" : "✕";

    const content = document.createElement("div");
    content.className = "review-content";

    const question = document.createElement("p");
    question.className = "review-question";
    question.textContent = `${index + 1}. ${answer.question}`;

    const response = document.createElement("p");
    response.className = "review-answer";

    if (answer.correct) {
      response.textContent = `Ta réponse : ${answer.selected}`;
    } else {
      response.textContent =
        `Ta réponse : ${answer.selected} · Bonne réponse : ${answer.correctAnswer}`;
    }

    content.append(question, response);
    item.append(status, content);
    reviewList.appendChild(item);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

validateButton.addEventListener("click", validateAnswer);
restartButton.addEventListener("click", startQuiz);

startQuiz();
