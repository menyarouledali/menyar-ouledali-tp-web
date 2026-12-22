
const choices = ["Pierre", "Feuille", "Ciseaux"];

let playerScore = 0;
let computerScore = 0;

const buttons = document.querySelectorAll(".choice");

// Jouer une manche
function play(player) {
    const random = Math.floor(Math.random() * 3);
    const computer = choices[random];

    let message;

    if (player === computer) {
        message = "Égalité !";
    } else if (
        (player === "Pierre" && computer === "Ciseaux") ||
        (player === "Feuille" && computer === "Pierre") ||
        (player === "Ciseaux" && computer === "Feuille")
    ) {
        message = "Vous avez gagné !";
        playerScore++;
    } else {
        message = "Vous avez perdu !";
        computerScore++;
    }

    document.getElementById("playerChoice").textContent =
        "Votre choix : " + player;

    document.getElementById("computerChoice").textContent =
        "Ordinateur : " + computer;

    document.getElementById("result").textContent = message;

    document.getElementById("playerScore").textContent = playerScore;

    document.getElementById("computerScore").textContent = computerScore;
}

// Récupérer le choix du joueur
buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        play(button.dataset.choice);
    });
});

// Réinitialiser le jeu
document.getElementById("reset").addEventListener("click", function() {
    playerScore = 0;
    computerScore = 0;

    document.getElementById("playerScore").textContent = 0;
    document.getElementById("computerScore").textContent = 0;
    document.getElementById("playerChoice").textContent = "Votre choix : ---";
    document.getElementById("computerChoice").textContent = "Ordinateur : ---";
    document.getElementById("result").textContent = "À vous de jouer !";
});
