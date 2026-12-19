
// Create an empty array
let tasks = [];

// Function to add a task
function addTask() {

    let input = document.getElementById("taskInput");

    let task = input.value;

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    // Add task to array
    tasks.push(task);

    // Display tasks
    displayTasks();

    // Clear input field
    input.value = "";
}

// Function to display tasks
function displayTasks() {

    let list = document.getElementById("taskList");

    list.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {

        let li = document.createElement("li");

        li.innerHTML = tasks[i] +
            ' <button class="delete-btn" onclick="deleteTask(' + i + ')">Delete</button>';

        list.appendChild(li);
    }
}

// Function to delete a task
function deleteTask(index) {

    tasks.splice(index, 1);

    displayTasks();
}

// Function to clear all tasks
function clearAll() {

    tasks = [];

    displayTasks();
}
