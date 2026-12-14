
const bouton = document.getElementById("ouvrir-bon");
const enveloppe = document.getElementById("enveloppe");
const bon = document.getElementById("bon");
const petitTexte = document.getElementById("petit-texte");
const messageFinal = document.getElementById("message-final");

bouton.addEventListener("click", () => {

    // On ouvre l'enveloppe
    enveloppe.classList.add("ouverte");

    petitTexte.textContent = "Une surprise rien que pour toi... ♡";

    bouton.classList.add("cache");

    // On laisse le temps à l'enveloppe de disparaître
    setTimeout(() => {

        enveloppe.style.display = "none";

        // On révèle le bon cadeau
        bon.classList.add("visible");

        petitTexte.textContent = "Surprise ! Voici ton petit bon cadeau ♡";

        // On affiche le message final
        setTimeout(() => {
            messageFinal.classList.add("visible");
        }, 700);

    }, 500);

});
