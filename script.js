
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const clearBtn = document.getElementById("clearBtn");

// Update remaining task count
function updateCount() {

    const tasks = taskList.querySelectorAll("li");

    const remaining = [...tasks].filter(
        task => !task.classList.contains("completed")
    ).length;

    taskCount.textContent = remaining + " tasks left";
}

// Add a new task
function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    // Create checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    const span = document.createElement("span");
    span.textContent = taskText;

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    // Mark task as completed
    checkbox.addEventListener("change", function() {

        li.classList.toggle("completed");

        updateCount();

    });

    // Delete task
    deleteBtn.addEventListener("click", function() {

        li.remove();

        updateCount();

    });

    // Add elements to list
    li.append(checkbox, span, deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";

    updateCount();
}

// Add button click
addBtn.addEventListener("click", addTask);

// Add task using Enter key
taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});

// Clear completed tasks
clearBtn.addEventListener("click", function() {

    const completedTasks =
        taskList.querySelectorAll("li.completed");

    completedTasks.forEach(function(task) {
        task.remove();
    });

    updateCount();

});

updateCount();
