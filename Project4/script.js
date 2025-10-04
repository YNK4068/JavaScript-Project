let taskName = document.getElementById("taskName");
let dueDate = document.getElementById("dueDate")
let priority = document.getElementById("priority")
let taskList = document.getElementById("taskList")
let taskId = 0

function deleteTask(element){
   let li = element.closest("li")
   let liId = li.id
   let deleteTaskId = document.getElementById(liId)
   deleteTaskId.remove()

}

function editTask(element){
   let li = element.closest("li")
   let liId = li.id
   let editTaskId = document.getElementById(liId)
   let task = editTaskId.getElementsByTagName("p");
   let newTask = prompt("Enter taks name")
   task[0].textContent = `${newTask} `
}

function addTask(){
    let priorityColor;

    if(!taskName.value || !dueDate.value){
        alert("all fields are required");
        return
    }

    if(priority.value === "high"){
        priorityColor = "high-priority"
    }
    else if(priority.value === "medium"){
        priorityColor = "medium-priority"
    }
    else{
        priorityColor = "low-priority"
    }

    
    let li = document.createElement("li")
    li.id = `listId${taskId++}`
    li.innerHTML = `<div>
                        <div class = "task-style">
                            <p class = "${priorityColor}">${taskName.value} - </p><p class = "${priorityColor}">Due: ${dueDate.value}</p>
                            
                        </div>
                        <div>
                            <button class = "edit" onclick="editTask(this)">Edit</button>
                            <button class = "delete" onclick="deleteTask(this)">Delete</button>
                        </div>
                    </div>`

    if(priority.value === "high"){
        taskList.prepend(li)  //prepending the list item to ul
    }else{
        taskList.append(li)  //Appending the list item to ul
    }
    taskName.value = ""
    dueDate.value = ""

}


