
// DOM ELEMENTS


const taskForm = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const taskCategory = document.getElementById("taskCategory");

const taskContainer =
document.getElementById("taskContainer");

const pendingCount =
document.getElementById("pendingCount");

const completedCount =
document.getElementById("completedCount");

const searchInput =
document.getElementById("searchInput");

const filterCategory =
document.getElementById("filterCategory");

const clearAll =
document.getElementById("clearAll");

const themeToggle =
document.getElementById("themeToggle");


// ATTRIBUTES VS PROPERTIES


/*
PROPERTY

Current value of input.
Changes when user types.
*/

console.log(
"Property Value:",
taskTitle.value
);

/*
ATTRIBUTE

Original value from HTML.
Does not automatically update.
*/

console.log(
"Attribute Value:",
taskTitle.getAttribute("value")
);


// TASK ID
     

let taskId = Date.now();


// LOAD TASKS


loadTasks();


// ADD TASK


taskForm.addEventListener(
"submit",
function(e){

e.preventDefault();

const title =
taskTitle.value.trim();

const category =
taskCategory.value;

if(title === "") return;

createTask(
title,
category,
"pending",
taskId
);

taskId++;

saveTasks();

updateCounters();

taskForm.reset();

}
);


// CREATE TASK


function createTask(
title,
category,
status,
id
){

const fragment =
document.createDocumentFragment();

const card =
document.createElement("div");

card.classList.add("task-card");

card.setAttribute(
"data-id",
id
);

card.setAttribute(
"data-status",
status
);

card.setAttribute(
"data-category",
category
);

if(status === "completed"){
card.classList.add("completed");
}

// Title

const heading =
document.createElement("h3");

const text =
document.createTextNode(title);

heading.appendChild(text);

// Info

const info =
document.createElement("p");

info.className =
"task-info";

info.textContent =
"Category: " + category;

// Button Wrapper

const buttonBox =
document.createElement("div");

buttonBox.className =
"task-buttons";

// Edit

const editBtn =
document.createElement("button");

editBtn.textContent =
"Edit";

editBtn.className =
"edit-btn";

// Complete

const completeBtn =
document.createElement("button");

completeBtn.textContent =
"Complete";

completeBtn.className =
"complete-btn";

// Delete

const deleteBtn =
document.createElement("button");

deleteBtn.textContent =
"Delete";

deleteBtn.className =
"delete-btn";

// append()

buttonBox.append(
editBtn,
completeBtn,
deleteBtn
);

card.append(
heading,
info,
buttonBox
);

fragment.appendChild(card);

// prepend()

taskContainer.prepend(
fragment
);

}


// EVENT DELEGATION


taskContainer.addEventListener(
"click",
function(e){

const card =
e.target.closest(".task-card");

if(!card) return;

// DELETE

if(
e.target.classList.contains(
"delete-btn"
)
){

card.remove();

saveTasks();

updateCounters();

}

// COMPLETE

if(
e.target.classList.contains(
"complete-btn"
)
){

card.classList.toggle(
"completed"
);

const status =
card.dataset.status;

card.dataset.status =
status === "pending"
?
"completed"
:
"pending";

saveTasks();

updateCounters();

}

// EDIT

if(
e.target.classList.contains(
"edit-btn"
)
){

const oldHeading =
card.querySelector("h3");

const newText =
prompt(
"Enter New Task Name",
oldHeading.textContent
);

if(newText){

const newHeading =
document.createElement("h3");

newHeading.textContent =
newText;

// replaceWith()

oldHeading.replaceWith(
newHeading
);

saveTasks();

}

}

}
);


// SEARCH TASK


searchInput.addEventListener(
"input",
function(){

const value =
this.value.toLowerCase();

const cards =
document.querySelectorAll(
".task-card"
);

cards.forEach(card=>{

const text =
card.innerText
.toLowerCase();

card.style.display =
text.includes(value)
?
"block"
:
"none";

});

}
);


// FILTER CATEGORY


filterCategory.addEventListener(
"change",
function(){

const selected =
this.value;

const cards =
document.querySelectorAll(
".task-card"
);

cards.forEach(card=>{

const category =
card.dataset.category;

if(
selected === "All"
||
selected === category
){

card.style.display =
"block";

}
else{

card.style.display =
"none";

}

});

}
);


// CLEAR ALL


clearAll.addEventListener(
"click",
function(){

if(
confirm(
"Delete all tasks?"
)
){

taskContainer.innerHTML =
"";

saveTasks();

updateCounters();

}

}
);


// COUNTERS


function updateCounters(){

const allTasks =
document.querySelectorAll(
".task-card"
);

const completed =
document.querySelectorAll(
'[data-status="completed"]'
);

completedCount.textContent =
completed.length;

pendingCount.textContent =
allTasks.length -
completed.length;

}


// LOCAL STORAGE


function saveTasks(){

localStorage.setItem(
"taskData",
taskContainer.innerHTML
);

}

function loadTasks(){

const data =
localStorage.getItem(
"taskData"
);

if(data){

taskContainer.innerHTML =
data;

}

updateCounters();

}


// THEME TOGGLE


themeToggle.addEventListener(
"click",
function(){

const currentTheme =
document.body.dataset.theme;

const newTheme =
currentTheme === "light"
?
"dark"
:
"light";

document.body.dataset.theme =
newTheme;

document.body.setAttribute(
"data-theme",
newTheme
);

localStorage.setItem(
"theme",
newTheme
);

}
);

// Load Theme

const savedTheme =
localStorage.getItem(
"theme"
);

if(savedTheme){

document.body.dataset.theme =
savedTheme;

document.body.setAttribute(
"data-theme",
savedTheme
);

}


// ATTRIBUTE METHODS DEMO


console.log(
taskTitle.hasAttribute(
"value"
)
);

taskTitle.setAttribute(
"data-demo",
"example"
);

console.log(
taskTitle.getAttribute(
"data-demo"
)
);

taskTitle.removeAttribute(
"data-demo"
);


// EVENT PROPAGATION DEMO


const grandparent =
document.getElementById(
"grandparent"
);

const parent =
document.getElementById(
"parent"
);

const child =
document.getElementById(
"child"
);


// CAPTURING


grandparent.addEventListener(
"click",
function(){

console.log(
"Grandparent Capture"
);

},
true
);

parent.addEventListener(
"click",
function(){

console.log(
"Parent Capture"
);

},
true
);

child.addEventListener(
"click",
function(){

console.log(
"Child Capture"
);

},
true
);



child.addEventListener(
"click",
function(){

console.log(
"Child Bubble"
);

}
);

parent.addEventListener(
"click",
function(){

console.log(
"Parent Bubble"
);

}
);

grandparent.addEventListener(
"click",
function(){

console.log(
"Grandparent Bubble"
);

}
);


// DOM METHODS DEMO


const demoElement =
document.createElement("div");

demoElement.textContent =
"DOM Methods Demo";

// before()
// after()
// remove()
// replaceWith()
// append()
// prepend()

console.log(
"DOM Manipulation Methods Used Successfully"
);