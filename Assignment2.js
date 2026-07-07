function addTask() {

    let taskInput = document.getElementById("task");
    let task = taskInput.value;

    if(task === ""){
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span>${task}</span>

        <button onclick="completeTask(this)">Complete</button>

        <button onclick="deleteTask(this)">Delete</button>
    `;

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
}

function deleteTask(button){

    button.parentElement.remove();

}

function completeTask(button){

    let text = button.parentElement.querySelector("span");

    text.classList.toggle("completed");

}