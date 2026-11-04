let todoList = [];


function addTask(task) {
    todoList.push({ task: task, completed: false });
    console.log(`Added task: "${task}"`);
}


function viewTasks() {
    console.log("\n--- Current To-Do List ---");
    todoList.forEach((item, index) => {
        console.log(`${index + 1}. [${item.completed ? "X" : " "}] ${item.task}`);
    });
}


addTask("Complete Git Assignment");
addTask("Review Pull Requests");
addTask("Prepare Final Report");

viewTasks();