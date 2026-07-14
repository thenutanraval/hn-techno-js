// Part-A

const taskInput = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const filter = document.getElementById("filter");
const themeBtn = document.getElementById("themeBtn");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {
    totalTasks.textContent = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    completedTasks.textContent = completed;
    pendingTasks.textContent = tasks.length - completed;
}

function renderTasks() {

    taskList.innerHTML = "";

    const keyword = searchInput.value.toLowerCase();

    const filterValue = filter.value;

    let filteredTasks = tasks.filter(task => {

        const matchSearch = task.text.toLowerCase().includes(keyword);

        let matchFilter = true;

        if (filterValue === "active") {
            matchFilter = !task.completed;
        }

        if (filterValue === "completed") {
            matchFilter = task.completed;
        }

        return matchSearch && matchFilter;

    });

    filteredTasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.className = task.completed ? "task completed" : "task";

        li.innerHTML = `
        
<div class="task-left">

<input
type="checkbox"
${task.completed ? "checked" : ""}
onclick="toggleTask(${index})">

<div>

<h3>${task.text}</h3>

<p class="priority ${task.priority.toLowerCase()}">
${task.priority}
</p>

</div>

</div>

<div class="actions">

<button
class="editBtn"
onclick="editTask(${index})">

<i class="fa-solid fa-pen"></i>

</button>

<button
class="deleteBtn"
onclick="deleteTask(${index})">

<i class="fa-solid fa-trash"></i>

</button>

</div>

`;

        taskList.appendChild(li);

    });

    updateStats();

}











// Part-B
function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: text,
        priority: priority.value,
        completed: false
    });

    taskInput.value = "";

    saveTasks();
    renderTasks();
}

function deleteTask(index) {

    if (confirm("Delete this task?")) {

        tasks.splice(index, 1);

        saveTasks();
        renderTasks();

    }

}

function toggleTask(index) {

    tasks[index].completed = !tasks[index].completed;

    saveTasks();
    renderTasks();

}

function editTask(index) {

    const newTask = prompt("Edit Task", tasks[index].text);

    if (newTask !== null && newTask.trim() !== "") {

        tasks[index].text = newTask.trim();

        saveTasks();
        renderTasks();

    }

}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {
        addTask();
    }

});

searchInput.addEventListener("input", renderTasks);

filter.addEventListener("change", renderTasks);










// Part-C
// ===============================
// Dark / Light Mode
// ===============================

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
} else {
    themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';

    } else {

        localStorage.setItem("theme", "light");

        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';

    }

});

// ===============================
// Initial Render
// ===============================

renderTasks();