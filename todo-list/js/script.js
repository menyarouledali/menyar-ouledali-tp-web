
const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const counter = document.getElementById("counter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Sauvegarder les tâches
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Afficher les tâches
function showTasks() {
    list.innerHTML = "";

    tasks.forEach(function(task, index) {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.id = "task-" + index;
        checkbox.checked = task.completed;

        const label = document.createElement("label");
        label.htmlFor = checkbox.id;
        label.textContent = task.text;

        if (task.completed) {
            label.classList.add("completed");
        }

        checkbox.addEventListener("change", function() {
            task.completed = checkbox.checked;
            saveTasks();
            showTasks();
        });

        const button = document.createElement("button");
        button.textContent = "Supprimer";
        button.className = "delete";

        button.addEventListener("click", function() {
            tasks.splice(index, 1);
            saveTasks();
            showTasks();
        });

        li.append(checkbox, label, button);
        list.appendChild(li);
    });

    const remaining = tasks.filter(function(task) {
        return !task.completed;
    }).length;

    counter.textContent = remaining + " tâche(s) restante(s)";
}

// Ajouter une tâche
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = input.value.trim();

    if (text === "") {
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    input.value = "";
    saveTasks();
    showTasks();
});

showTasks();
