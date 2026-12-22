
const category = document.getElementById("category");
const value = document.getElementById("value");
const from = document.getElementById("from");
const to = document.getElementById("to");
const result = document.getElementById("result");
const swap = document.getElementById("swap");

// Facteurs de conversion
const units = {
    longueur: { m: 1, km: 1000, cm: 0.01 },
    masse: { g: 1, kg: 1000, t: 1000000 },
    temperature: { "°C": 1, "°F": 1, K: 1 }
};

// Remplir les listes d'unités
function updateUnits() {
    from.innerHTML = "";
    to.innerHTML = "";

    const names = Object.keys(units[category.value]);

    names.forEach(function(unit) {
        from.add(new Option(unit, unit));
        to.add(new Option(unit, unit));
    });

    to.selectedIndex = 1;
    convert();
}

// Effectuer la conversion
function convert() {
    const number = Number(value.value);

    if (value.value.trim() === "" || !Number.isFinite(number)) {
        result.textContent = "Entrez une valeur valide";
        return;
    }

    let answer;

    if (category.value === "temperature") {
        let celsius = number;

        if (from.value === "°F") {
            celsius = (number - 32) * 5 / 9;
        } else if (from.value === "K") {
            celsius = number - 273.15;
        }

        if (to.value === "°F") {
            answer = celsius * 9 / 5 + 32;
        } else if (to.value === "K") {
            answer = celsius + 273.15;
        } else {
            answer = celsius;
        }
    } else {
        const factors = units[category.value];

        answer = number * factors[from.value] / factors[to.value];
    }

    if (!Number.isFinite(answer)) {
        result.textContent = "Valeur trop grande";
        return;
    }

    result.textContent = Number(answer.toFixed(6)) + " " + to.value;
}

// Inverser les unités
swap.addEventListener("click", function() {
    const temporary = from.value;
    from.value = to.value;
    to.value = temporary;
    convert();
});

// Conversion automatique
category.addEventListener("change", updateUnits);
value.addEventListener("input", convert);
from.addEventListener("change", convert);
to.addEventListener("change", convert);

updateUnits();
