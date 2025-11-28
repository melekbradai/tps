const tasks = [];
var nbrdone =0;
const searchInput = document.getElementById('searchInput');
function addTask() {
    const taskInput = document.getElementById('taskInput');
    const text = taskInput.value.trim();
    if(text!== ""){
        tasks.push({ text: text, done: false });
        taskInput.value = '';
        saveTasks();
        renderTasks();
        updateStats();
    }
}

function renderTasks(filter="") {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    for(let i=0; i<tasks.length; i++){  
        if(!tasks[i].text.toLowerCase().includes(filter)) continue;
        const li = document.createElement('li');
        const delbtn = document.createElement('button');
        const donebtn = document.createElement('button');
        const span = document.createElement('span');
        donebtn.textContent = "Done";
        delbtn.textContent = "Delete";
        delbtn.className = "d";
        delbtn.id = "del";
        donebtn.className = "d";
        delbtn.onclick = function () { deleteTask(i); };
        donebtn.onclick = function () { doneTask(i); };
        taskList.appendChild(li);
        span.textContent = tasks[i].text;
        span.id = "tT";
        if (tasks[i].done) {
            span.style.textDecoration = "line-through";
        } else {
            span.style.textDecoration = "none";   
        }
        li.appendChild(span);
        li.appendChild(donebtn);
        li.appendChild(delbtn);
    }
}

function deleteTask(index){
    const query = searchInput.value.toLowerCase();
    if(tasks[index].done) {
        nbrdone--;
    } 
    tasks.splice(index,1);
    saveTasks();
    renderTasks(query);
    updateStats();
}

function doneTask(index){
    const query = searchInput.value.toLowerCase();
    tasks[index].done = !tasks[index].done;
    if(tasks[index].done) {
        nbrdone++;
    } else {
        nbrdone--;
    }
    saveTasks(query);
    renderTasks();
    updateStats();
}

const addbtn = document.getElementById('add');
addbtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown",function(event){
    if(event.key === "Enter"){
        addTask();
    }
});
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const tasksJSON = localStorage.getItem("tasks");
    if (tasksJSON) {
        tasks.push(...JSON.parse(tasksJSON));
        renderTasks();
    }
}

function updateStats() {
    const completedTasksSpan = document.getElementById('completed-tasks');
    const totalTasksSpan = document.getElementById('total-tasks');
    completedTasksSpan.textContent = `Completed Tasks: ${nbrdone}`;
    totalTasksSpan.textContent = `Uncompleted Tasks: ${tasks.length - nbrdone}`;
}

const clearAllBtn = document.getElementById('clear');
clearAllBtn.addEventListener("click", function() {
    tasks.length = 0;   
    saveTasks();        
    renderTasks();
    updateStats();
    localStorage.clear();
});



searchInput.addEventListener("input", function() {
    const query = searchInput.value.toLowerCase();
    renderTasks(query);
});


loadTasks();
renderTasks();
updateStats();

