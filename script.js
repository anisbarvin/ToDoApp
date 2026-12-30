
//each line comments for the future reference by Anis

// Select the task input field from HTML
const field = document.querySelector("#entry");

// Select the Add Task button
const addButton = document.querySelector("#add");

// Select the Undo button
const undoButton = document.querySelector("#undo");

// Select the task list (ul) from HTML
const list = document.querySelector("#tasks");

// Select the total task count element
const count = document.querySelector("#count");

// Select the completed task count element
const completedCount = document.querySelector("#completedCount");

// Select the pending task count element
const pendingCount = document.querySelector("#pendingCount");

// Select the feedback element to display error messages
const feedback = document.querySelector("#feedback");


// Store tasks using an array of objects
const tasks = [
    {id: 1, name: "HTML", completed: true},
    {id: 2, name: "CSS", completed: true},
    {id: 3, name: "JavaScript", completed: false},
    {id: 4, name: "React", completed: false},
    {id: 5, name: "Node", completed: false}
];


// Function to display all tasks on the webpage
function renderTasks() {

    // Clear the existing task list before displaying updated tasks
    list.textContent = "";

    // Loop through every task in the tasks array
    for(let i = 0; i < tasks.length; i++) {

        // Create a new list item for the current task
        const li = document.createElement("li");

        //create delete button for each task
		const deleteButton = document.createElement("button");
        
        //design the delete button using Tailwind CSS classes
		deleteButton.className = "bg-red-500 hover:bg-red-600 text-white text-sm font-medium px-3 py-2 rounded-lg transition";
        // Set the text for the delete button
		deleteButton.textContent = "Delete";

        // Display the current task name inside the list item
        li.textContent = tasks[i].name;

        // Check whether the current task is completed
        if(tasks[i].completed === true) {

            // Display Completed status
            li.textContent += " - Completed";

        } else {

            // Display Pending status
            li.textContent += " - Pending";
        }

		li.className = "flex flex-wrap items-center justify-between gap-[30px] bg-slate-50 p-4 rounded-lg";
		
        // Add the delete button for each tasks list item
		li.append(deleteButton);

		deleteButton.addEventListener("click",function(){
			tasks.splice(i, 1); // Remove the selected task
			renderTasks();      // Refresh the task list and counts
		});

        // Add the list item to the webpage
        list.append(li);
    }

    // Filter the array to get only completed tasks
    const completedTask = tasks.filter(function(item) {
        return item.completed === true;
    });

    // Filter the array to get only pending tasks
    const pendingTask = tasks.filter(function(item) {
        return item.completed === false;
    });

    // Display the total number of tasks
    count.textContent = tasks.length;

    // Display the number of completed tasks
    completedCount.textContent = completedTask.length;

    // Display the number of pending tasks
    pendingCount.textContent = pendingTask.length;

    // Disable Undo button when there are no tasks
    undoButton.disabled = tasks.length === 0;
}


// Function to add a new task
function addTask() {

    // Get the input value and remove extra spaces
    const taskName = field.value.trim();

    // Check whether the input field is empty
    if(taskName === "") {

        // Display an error message
        feedback.textContent = "Please enter a task";

        // Stop the function if input is empty
        return;
    }

    // Add a new task object to the tasks array
    tasks.push({
        id: Date.now(),
        name: taskName,
        completed: false
    });

    // Clear the input field after adding the task
    field.value = "";

    // Clear the previous feedback message
    feedback.textContent = "";

    // Refresh the task list and all counts
    renderTasks();
}


// Function to remove the last task
function removeLast() {

    // Remove the last task from the array
    tasks.pop();

    // Refresh the task list and counts
    renderTasks();
}


// Listen for a click on the Add button and call addTask()
addButton.addEventListener("click", addTask);

// Listen for a click on the Undo button and call removeLast()
undoButton.addEventListener("click", removeLast);

// Display the initial tasks when the webpage loads
renderTasks();
