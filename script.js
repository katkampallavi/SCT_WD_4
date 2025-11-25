function addTask() {
    let taskText = document.getElementById("taskInput").value;
    let taskDate = document.getElementById("taskDate").value;

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span>
            <strong>${taskText}</strong><br>
            <small>${taskDate}</small>
        </span>

        <div class="task-buttons">
            <button onclick="completeTask(this)">✔</button>
            <button onclick="editTask(this)">✎</button>
            <button onclick="deleteTask(this)">🗑</button>
        </div>
    `;

    document.getElementById("taskList").appendChild(li);

    document.getElementById("taskInput").value = "";
    document.getElementById("taskDate").value = "";
}

function deleteTask(btn) {
    btn.parentElement.parentElement.remove();
}

function completeTask(btn) {
    btn.parentElement.parentElement.classList.toggle("completed");
}

function editTask(btn) {
    let li = btn.parentElement.parentElement;
    let currentText = li.querySelector("strong").innerText;

    let newText = prompt("Edit Task:", currentText);
    if (newText !== null && newText.trim() !== "") {
        li.querySelector("strong").innerText = newText;
    }
}