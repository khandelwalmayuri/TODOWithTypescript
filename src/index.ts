/**
 * This file is just a silly example to show everything working in the browser.
 * When you're ready to start on your site, clear the file. Happy hacking!
 **/
alert("TS Loaded");
console.log("TS Loaded");
import {v4 as uuidv4} from 'uuid';
type Task= {id:string,
    title:string,
    completed:boolean,
    createdAt:string};
console.log("Hello world!");
console.log(`Your uuid is: ${uuidv4()}`);
console.log("Happy hacking :)");  
const list=document.getElementById("list") as HTMLUListElement;
const form=document.getElementById("form") as HTMLFormElement | null;
const input=document.getElementById("input") as HTMLInputElement;
const button=document.getElementById("button") as HTMLButtonElement;
function loadTasks(): Task[] {
  const tasksJson = localStorage.getItem("Tasks");

  if (tasksJson == null) {
    return [];
  }

  return JSON.parse(tasksJson);
}
const tasks:Task[]=loadTasks();
tasks.forEach(
  addListItem
);
form?.addEventListener("submit",(e)=>{
  e.preventDefault();
 if(input.value.trim()=="" ||input.value.trim()==null){
return;
}

const task={
  id:uuidv4(),
  title:input.value,
  completed:false,
  createdAt:new Date().toISOString()
}
tasks.push(task);
addListItem(task);
});

function addListItem(task:Task){ 
  const list=document.getElementById("list") as HTMLUListElement;
const listItem=document.createElement("li");
const label=document.createElement("label");
const checkbox=document.createElement("input");
checkbox.type="checkbox";
checkbox.addEventListener("change",()=>{
  task.completed=checkbox.checked;
  saveTasks();
});
label.appendChild(checkbox);
label.appendChild(document.createTextNode(task.title));
listItem.appendChild(label);
list?.appendChild(listItem);
}

function saveTasks(){
  localStorage.setItem("Tasks",JSON.stringify(tasks));
}
