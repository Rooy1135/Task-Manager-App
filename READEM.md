 Task Manager Application

Project Overview

This project is a fully interactive Task Manager Application built using:

- HTML5
- CSS3
- Vanilla JavaScript



The project demonstrates DOM Manipulation Event Handling Event Delegatio Event Propagation, Attributes vs Properties, Browser Rendering Pipeline concepts, Local Storage Search Filtering, and Theme Switching.



 Features

Task Management

- Add Task
- Edit Task
- Delete Task
- Mark Task as Complete
- Clear All Tasks

Task Organization

- Search Tasks
- Filter Tasks by Category
- Pending Task Counter
- Completed Task Counter

UI Features

 Dark Mode / Light Mode Toggle
 Responsive Design

Storage

- Local Storage Integration
- Tasks remain after page refresh



 DOM Manipulation Methods Used

The following DOM methods are used in the project:

- createElement()
- createTextNode()
- append()
- appendChild()
- prepend()
- replaceWith()
- remove()

These methods dynamically create and manage task cards without refreshing the page.



🏷 Attributes vs Properties

Property

A property represents the current live value of an element.

Example:

input.value

If the user changes the input value, the property updates automatically.

Attribute

An attribute represents the original value written in HTML.

Example:

input.getAttribute("value")

The attribute does not automatically change when the user types.



 Custom Data Attributes Used

Each task card contains:

data-id
data-status
data-category

Methods demonstrated:

- getAttribute()
- setAttribute()
- removeAttribute()
- hasAttribute()
- dataset

Example:

card.dataset.status = "completed";



 Event Handling

The application uses:

addEventListener()

for:

- Form Submission
- Add Task
- Edit Task
- Delete Task
- Complete Task
- Search
- Filter
- Theme Toggle



 Event Delegation

Instead of attaching separate event listeners to every button, a single event listener is attached to the parent container.

Example:

taskContainer.addEventListener("click", function(event){
    // Handle all task actions
});

Benefits:

- Better Performance
- Less Memory Usage
- Easier Maintenance



 Event Bubbling

Event Bubbling means the event starts from the child element and moves upward to its parent elements.

Example Order:

Child
Parent
Grandparent

Used to demonstrate event propagation in the browser.



 Event Capturing

Event Capturing is the opposite of bubbling.

The event starts from the outermost ancestor and moves toward the target element.

Example Order:

Grandparent
Parent
Child

Capturing is enabled using:

addEventListener("click", handler, true);



 Browser Rendering Pipeline

Step 1: HTML

Browser downloads HTML.

↓

Step 2: Parsing

HTML is parsed by the browser.

↓

Step 3: Tokenization

HTML is converted into tokens.

Examples:

- Opening Tags
- Closing Tags
- Attributes
- Text Nodes

↓

Step 4: DOM Tree Creation

Tokens are converted into DOM Nodes.

Example:

<body>
    <h1>Hello</h1>
</body>

Produces:

Document
 └── Body
      └── H1

↓

Step 5: CSS Parsing

Browser reads CSS.

↓

Step 6: CSSOM Tree Creation

CSS rules become the CSSOM Tree.

↓

Step 7: Render Tree

DOM Tree + CSSOM Tree combine to create the Render Tree.

↓

Step 8: Layout & Paint

Browser calculates positions and displays the webpage.



Local Storage

The application stores tasks in Local Storage.

Example:

localStorage.setItem("taskData", data);

Benefits:

- Data persists after refresh
- No backend required



 Project Structure

task-manager/
│
├── index.html
├── style.css
├── script.js
├── README.md



 



🛠 Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- DOM API
- Local Storage API



 Learning Outcomes

After completing this project, the following concepts were understood:

- Browser Rendering Pipeline
- Parsing
- Tokenization
- DOM Tree
- CSSOM Tree
- Render Tree
- DOM Manipulation
- Attributes vs Properties
- Event Handling
- Event Delegation
- Event Bubbling
- Event Capturing
- Local Storage


