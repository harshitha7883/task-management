console.log(alert)
// Load saved tasks when page opens
window.onload = function () {
    document.getElementById("taskList").innerHTML =
        localStorage.getItem("tasks") || "";
};

// Add Task
function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    li.className =
        "list-group-item d-flex justify-content-between align-items-center";

    li.innerHTML = `
        <span>${taskText}</span>
        <div>
            <button class="btn btn-warning btn-sm me-2"
                onclick="editTask(this)">
                Edit
            </button>

            <button class="btn btn-success btn-sm me-2"
                onclick="completeTask(this)">
                Done
            </button>

            <button class="btn btn-danger btn-sm"
                onclick="deleteTask(this)">
                Delete
            </button>
        </div>
    `;

    document.getElementById("taskList").appendChild(li);

    saveTasks();
    taskInput.value = "";
}

// Delete Task
function deleteTask(button) {
    button.parentElement.parentElement.remove();
    saveTasks();
}

// Mark Task Completed
function completeTask(button) {
    let task =
        button.parentElement.parentElement.querySelector("span");

    task.classList.toggle("completed");
    saveTasks();
}

// Edit Task
function editTask(button) {
    let task =
        button.parentElement.parentElement.querySelector("span");

    let newTask = prompt("Edit Task", task.innerText);

    if (newTask && newTask.trim() !== "") {
        task.innerText = newTask;
        saveTasks();
    }
}

// Save Tasks to Local Storage
function saveTasks() {
    localStorage.setItem(
        "tasks",
        document.getElementById("taskList").innerHTML
    );
}
function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "" || password === "") {
        alert("Please enter Email and Password!");
        return;
    }

    alert("Login Successful!");
}