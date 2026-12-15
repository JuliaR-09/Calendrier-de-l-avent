const messagesJukebox = {
  manque: {
    categorie: "À OUVRIR QUAND JE TE MANQUE",
    titre: "Même à distance, je suis là. ♡",
    texte: "Si tu as ouvert ce message, c'est sûrement que tu aimerais être près de moi autant que j'aimerais que tu soies près de moi.\n\nAlors imagine juste que je suis à côté, que je te prends dans mes bras et que je te rappelle que la distance ne change absolument rien à ce que je ressens pour toi.\n\nEncore un peu de patience, ma femme. J'ai hâte de retrouver tes bras."
  },
  doutes: {
    categorie: "À OUVRIR QUAND TU DOUTES DE TOI",
    titre: "J'aimerais que tu te voies avec mes yeux.",
    texte: "Je sais que tu ne vois pas toujours tout ce que je vois en toi. Pourtant, tu es une personne incroyable : intelligente, drôle, forte, belle, et tellement attachiante.\n\nTu n'as pas besoin d'être parfaite, de réussir tout ce que tu entreprends ou de plaire à tout le monde. Tu as déjà énormément de valeur, simplement en étant toi.\n\nEt moi, j'ai beaucoup de chance de pouvoir t'aimer. Je suis vraiment sincèrement fière de toi mon amour."
  },
  rire: {
    categorie: "À OUVRIR QUAND TU AS BESOIN DE RIRE",
    titre: "Petit rappel : on est deux cas.",
    texte: "Je voulais te rappeler qu'ensemble, on a vécu beaucoup de choses hilarantes, comme la fois où je me suis torché le cul en plein couloir ou encore quand tu m'as craché dessus devant le prof de maths !\n\nEntre nos discussions random, nos délires à 1h du mat et toutes les conneries qu'on peut sortir, je trouve qu'on forme un incroyable duo.\n\nEt franchement, je ne changerais notre duo pour rien au monde. Même si parfois t'es un vrai phénomène."
  },
  amour: {
    categorie: "À OUVRIR QUAND TU VEUX UN PEU D'AMOUR",
    titre: "Je t'aime, tout simplement. ♡",
    texte: "Je t'aime pour ta façon d'être, pour ton rire, ton sourire, tes expressions, tes blagues nulles, tes petites habitudes trop chou et tous ces détails que tu ne remarques peut-être même pas.\n\nJe t'aime dans les grands moments comme dans les tout petits. J'aime parler avec toi, rire avec toi, partager mon quotidien avec toi et imaginer toutes les choses qu'on fera ensemble.\n\nTu comptes énormément pour moi. N'en doute jamais."
  },
  ennui: {
    categorie: "À OUVRIR QUAND TU T'ENNUIES",
    titre: "Ta mission du jour ✧",
    texte: "Une mission très importante t'attend :\n\n1. Choisis une chanson qui te fait penser à nous.\n2. Envoie-la-moi sans explication.\n3. Trouve une photo de nous ou un souvenir qui te fait sourire.\n4. Garde-le précieusement pour me le raconter la prochaine fois qu'on se voit.\n\nRécompense : un câlin (ou autant que nécessaire) lors de nos retrouvailles. Mission acceptée ?"
  }
};

const boutonsJukebox = document.querySelectorAll(".choix");
const carteMessage = document.getElementById("message");
const titreMessage = document.getElementById("message-titre");
const texteMessage = document.getElementById("message-texte");
const categorieMessage = document.getElementById("message-categorie");
const boutonFermer = document.getElementById("fermer");

boutonsJukebox.forEach((bouton) => {
  bouton.addEventListener("click", () => {
    const message = messagesJukebox[bouton.dataset.message];
    if (!message) return;

    categorieMessage.textContent = message.categorie;
    titreMessage.textContent = message.titre;
    texteMessage.textContent = message.texte;
    carteMessage.hidden = false;
    carteMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});

boutonFermer.addEventListener("click", () => {
  carteMessage.hidden = true;
});
