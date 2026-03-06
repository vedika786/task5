let tasks = JSON.parse(localStorage.getItem("tasks")) || []

function saveTasks(){
localStorage.setItem("tasks",JSON.stringify(tasks))
}

function showSection(id){

document.querySelectorAll(".section").forEach(sec=>{
sec.classList.remove("active")
})

document.getElementById(id).classList.add("active")

}

showSection("dashboard")

function updateDashboard(){

let completed = tasks.filter(t=>t.completed).length

document.getElementById("totalTasks").innerText = tasks.length
document.getElementById("completedTasks").innerText = completed
document.getElementById("pendingTasks").innerText = tasks.length - completed

let percent = tasks.length ? (completed/tasks.length)*100 : 0

document.getElementById("progress").style.width = percent+"%"

document.getElementById("statsTotal").innerText = tasks.length
document.getElementById("statsCompleted").innerText = completed
document.getElementById("statsRate").innerText = percent.toFixed(1)

}

function renderTasks(){

let list=document.getElementById("taskList")
list.innerHTML=""

tasks.forEach((task,index)=>{

let li=document.createElement("li")

li.innerHTML=`
${task.subject} - ${task.task} (${task.date} ${task.time})

<div>
<input type="checkbox" ${task.completed?"checked":""}
onchange="toggleTask(${index})">

<button onclick="deleteTask(${index})">X</button>
</div>
`

list.appendChild(li)

})

updateDashboard()

}

function addTask(){

let subject=document.getElementById("subject").value
let task=document.getElementById("task").value
let date=document.getElementById("date").value
let time=document.getElementById("time").value

if(!subject||!task||!date||!time){
alert("Fill all fields")
return
}

tasks.push({
subject,
task,
date,
time,
completed:false
})

saveTasks()

renderTasks()

}

function toggleTask(index){

tasks[index].completed=!tasks[index].completed

saveTasks()

renderTasks()

}

function deleteTask(index){

if(confirm("Delete this task?")){

tasks.splice(index,1)

saveTasks()

renderTasks()

}

}

function showCalendarTasks(){

let selected=document.getElementById("calendar").value

let list=document.getElementById("calendarTasks")

list.innerHTML=""

tasks.filter(t=>t.date===selected).forEach(task=>{

let li=document.createElement("li")

li.textContent=`${task.subject} - ${task.task} (${task.time})`

list.appendChild(li)

})

}

renderTasks()