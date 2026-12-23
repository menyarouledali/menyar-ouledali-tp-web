
// Menu hamburger
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

hamburger.addEventListener("click", function() {
    menu.classList.toggle("active");
    hamburger.setAttribute(
        "aria-expanded",
        menu.classList.contains("active")
    );
});

// Validation de la réservation
const form = document.getElementById("reservationForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const date = document.getElementById("date").value;
    const people = Number(document.getElementById("people").value);
    const feedback = document.getElementById("feedback");

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (name === "" || date === "") {
        feedback.textContent = "Veuillez remplir tous les champs.";
    } else if (new Date(date + "T00:00:00") < today) {
        feedback.textContent = "Veuillez choisir une date valide.";
    } else if (!Number.isInteger(people) || people < 1 || people > 12) {
        feedback.textContent = "Choisissez entre 1 et 12 personnes.";
    } else {
        feedback.textContent = "Formulaire de réservation validé !";
        form.reset();
    }
});

