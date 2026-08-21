
/*const todoInput = document.querySelector("#taskInput");
const todosContainer = document.querySelector("#taskList");
const todoForm = document.querySelector("#todo-form");
//without local storage
function onDelete(element){
    todosContainer.removeChild(element.parentElement);
}

function onEdit(element){
    let input = element.parentElement.querySelector("input")
    
    if(element.innerText == "Save"){
        element.innerText = "Edit";
        input.setAttribute('readonly', "true");
    }else{
        element.innerText = "Save"
        input.removeAttribute('readonly');
    }

    
}

function onSubmit(event){
    event.preventDefault();

    todosContainer.innerHTML += `<div>
    <input readonly type="text" value="${todoInput.value}"/>
        <button onclick="onEdit(this)">Edit</button>
        <button onclick="onDelete(this)">Delete</button>
    </div>
    `

    todoInput.value = ""

}


todoForm.addEventListener("submit", onSubmit);*/



/*const todoInput = document.querySelector("#taskInput");
const todosContainer = document.querySelector("#taskList");
const todoForm = document.querySelector("#todo-form");

function getTasks() {
    return JSON.parse(localStorage.getItem("tasks") || "[]");
}

function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


function renderTask(task) {
    const div = document.createElement("div");
    div.dataset.id = task.id;

    const input = document.createElement("input");
    input.type = "text";
    input.value = task.value;
    input.setAttribute("readonly", "true");

    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.onclick = () => onEdit(editBtn);

    const deleteBtn = document.createElement("button");

    
    deleteBtn.innerText = "Delete";
    deleteBtn.onclick = () => onDelete(deleteBtn);

    div.appendChild(input);
    div.appendChild(editBtn);
    div.appendChild(deleteBtn);
    todosContainer.appendChild(div);
}

// ??????
function loadTasks() {
    getTasks().forEach(renderTask);
}


function onDelete(element) {
    const div = element.parentElement;
    const id = div.dataset.id;

    
    todosContainer.removeChild(div);

    
    const tasks = getTasks().filter(t => t.id !== id);
    saveTasks(tasks);
}


function onEdit(element) {
    const div = element.parentElement;
    const input = div.querySelector("input");

    if (element.innerText === "Save") {
        element.innerText = "Edit";
        input.setAttribute("readonly", "true");

        
        const id = div.dataset.id;
        const tasks = getTasks().map(t =>
            t.id === id ? { ...t, value: input.value } : t
        );
        saveTasks(tasks);
    } else {
        element.innerText = "Save";
        input.removeAttribute("readonly");
        input.focus();
    }
}


function onSubmit(event) {
    event.preventDefault();

    const value = todoInput.value.trim();
    if (!value) return;

    const task = {
        id: Date.now().toString(),
        value
    };

    
    const tasks = getTasks();
    tasks.push(task);
    saveTasks(tasks);

    renderTask(task);
    todoInput.value = "";
}

todoForm.addEventListener("submit", onSubmit);

loadTasks();*/   

const form = document.querySelector("#form");
const todoInput = document.querySelector("#todo");
const todosContainer = document.querySelector("#todos-container");


function saveTodos(todos) {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function getTodos() {
    return JSON.parse(localStorage.getItem("todos")) || [];
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const value = todoInput.value.trim();
    if (!value) return;

    const todos = getTodos();
    todos.push(value);
    saveTodos(todos);

    renderTodo(value, todos.length - 1);
    todoInput.value = "";
});

function renderTodo(todoValue, index) {
    const todoInnerContainer = document.createElement("div");
    todoInnerContainer.classList.add("todo-item");
    todoInnerContainer.dataset.index = index;

    const input = document.createElement("input");
    input.value = todoValue;
    input.readOnly = true;

    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    
    editBtn.addEventListener("click", () => {
        if (input.readOnly) {
            input.readOnly = false;
            input.focus();
            editBtn.innerText = "Save";
        } else {
            const newValue = input.value.trim();
            if (!newValue) return;

            const todos = getTodos();
            todos[Number(todoInnerContainer.dataset.index)] = newValue;
            saveTodos(todos);

            input.readOnly = true;
            editBtn.innerText = "Edit";
        }
    });

    
    deleteBtn.addEventListener("click", () => {
        const todos = getTodos();
        todos.splice(Number(todoInnerContainer.dataset.index), 1);
        saveTodos(todos);

        todoInnerContainer.remove();

    
        document.querySelectorAll(".todo-item").forEach((item, i) => {
            item.dataset.index = i;
        });
    });

    todoInnerContainer.appendChild(input);
    todoInnerContainer.appendChild(editBtn);
    todoInnerContainer.appendChild(deleteBtn);
    todosContainer.appendChild(todoInnerContainer);
}

function renderTodos() {
    getTodos().forEach((todo, index) => renderTodo(todo, index));
}

window.addEventListener("load", renderTodos);