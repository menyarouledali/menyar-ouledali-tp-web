
// Mode sombre et clair
const theme = document.getElementById("theme");

theme.addEventListener("click", function() {
    document.body.classList.toggle("dark");

    const dark = document.body.classList.contains("dark");

    theme.textContent = dark ? "☀️" : "🌙";
    theme.setAttribute("aria-pressed", dark);
});

// Retour en haut
document.getElementById("top").addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Validation du formulaire
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email");
    const message = document.getElementById("message").value.trim();
    const feedback = document.getElementById("feedback");

    if (name === "" || message === "" || email.value === "") {
        feedback.textContent = "Veuillez remplir tous les champs.";
    } else if (!email.checkValidity()) {
        feedback.textContent = "Adresse e-mail invalide.";
    } else {
        feedback.textContent = "Formulaire validé avec succès !";
        form.reset();
    }
});
