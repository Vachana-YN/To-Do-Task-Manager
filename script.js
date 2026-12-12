
// Load saved tasks from Local Storage
let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

// Current filter
let currentFilter = "all";

// Save tasks to Local Storage
function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

// Update Dashboard Counters
function updateCounts() {

    let total = tasks.length;

    let completed = tasks.filter(
        task => task.completed
    ).length;

    let pending = total - completed;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = pending;
}

// Display Tasks, Search and Filter
function displayTasks() {

    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    // Get search text
    let searchInput = document.getElementById("searchInput");

    let searchText = searchInput
        ? searchInput.value.toLowerCase()
        : "";

    // Search and filter tasks
    let filteredTasks = tasks
        .map((task, index) => ({ task, index }))
        .filter(item => {

            let matchesSearch = item.task.name
                .toLowerCase()
                .includes(searchText);

            let matchesFilter =
                currentFilter === "all" ||
                (currentFilter === "completed" && item.task.completed) ||
                (currentFilter === "pending" && !item.task.completed);

            return matchesSearch && matchesFilter;
        });

    // Display matching tasks
    filteredTasks.forEach(function(item) {

        let task = item.task;
        let index = item.index;

        let li = document.createElement("li");

        let taskText = document.createElement("span");

        taskText.textContent =
            task.name + " (" + task.priority + ") - Due: " +
            (task.dueDate || "No date");

        // Completed task design
        if (task.completed) {
            taskText.style.textDecoration = "line-through";
            taskText.style.color = "green";
        }

        // Complete Button
        let completeBtn = document.createElement("button");

        completeBtn.textContent =
            task.completed ? "Completed" : "Complete";

        completeBtn.onclick = function() {

            task.completed = !task.completed;

            saveTasks();
            displayTasks();
        };

        // Edit Button
        let editBtn = document.createElement("button");

        editBtn.textContent = "Edit";

        editBtn.onclick = function() {

            let newTask = prompt(
                "Edit your task:",
                task.name
            );

            if (newTask !== null && newTask.trim() !== "") {

                task.name = newTask.trim();

                saveTasks();
                displayTasks();
            }
        };

        // Delete Button
        let deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = function() {

            tasks.splice(index, 1);

            saveTasks();
            displayTasks();
        };

        // Add buttons to task
        li.appendChild(taskText);
        li.appendChild(completeBtn);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });

    // Update dashboard
    updateCounts();
}

// Add New Task
function addTask() {

    let input = document.getElementById("taskInput");

    let taskName = input.value.trim();

    let priority = document.getElementById("taskPriority").value;

    let dueDate = document.getElementById("taskDate").value;

    if (taskName === "") {

        alert("Please enter a task!");
        return;
    }

    let newTask = {
        name: taskName,
        priority: priority,
        dueDate: dueDate,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    // Clear input fields
    input.value = "";
    document.getElementById("taskDate").value = "";
}

// Filter Tasks
function filterTasks(filter) {

    currentFilter = filter;

    displayTasks();
}

// Load saved tasks when page opens
displayTasks();
