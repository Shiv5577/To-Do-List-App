const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(){

taskList.innerHTML = "";

tasks.forEach((task,index)=>{

const li = document.createElement("li");

if(task.completed){
li.classList.add("completed");
}

li.innerHTML = `
<span>${task.text}</span>

<div class="actions">

<span class="complete">✅</span>
<span class="delete">🗑</span>

</div>
`;

li.querySelector(".complete").onclick = () =>{
tasks[index].completed = !tasks[index].completed;
saveTasks();
renderTasks();
};

li.querySelector(".delete").onclick = () =>{
tasks.splice(index,1);
saveTasks();
renderTasks();
};

taskList.appendChild(li);

});

}

addBtn.onclick = () => {

const text = taskInput.value.trim();

if(text === "") return;

tasks.push({
text:text,
completed:false
});

taskInput.value = "";

saveTasks();

renderTasks();

};

renderTasks();