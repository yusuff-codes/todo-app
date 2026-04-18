const textarea = document.querySelector("textarea");
const addBtn = document.getElementById("addBtn");
const todoContainer = document.querySelector(".todoContainer");

let todoList = [];

function initialLoad() {
  if (!localStorage.getItem("todos")) {
    return;
  }
  todoList = JSON.parse(localStorage.getItem("todos")).todoList;
  // Ensure each todo is an object with text and completed
  todoList = todoList.map((todo) => {
    if (typeof todo === "string") {
      return { text: todo, completed: false };
    }
    return todo;
  });
  updateUI();
}

initialLoad();

function addTodo() {
  const todos = textarea.value;
  if (!todos) {
    return;
  }
  todoList.push({ text: todos, completed: false });
  textarea.value = "";
  updateUI();
}
function editTodo(index) {
  textarea.value = todoList[index].text;
  todoList = todoList.filter((element, elementIndex) => {
    if (index === elementIndex) {
      return false;
    }
    return true;
  });
  updateUI();
}
function deleteTodo(index) {
  todoList = todoList.filter((element, elementIndex) => {
    if (index === elementIndex) {
      return false;
    }
    return true;
  });
  updateUI();
}

function completeTodo(index) {
  todoList[index].completed = !todoList[index].completed;
  updateUI();
}

function updateUI() {
  let newInnerHTML = "";

  todoList.forEach((todoElement, todoIndex) => {
    const completedClass = todoElement.completed ? "completed" : "";
    const completeBtnClass = todoElement.completed ? "complete" : "";
    newInnerHTML += `
        <div class="todo ${completedClass}">
        <p>${todoElement.text}</p>
        <div class="btnContainer">
            <button class="iconBtn" onclick="editTodo(${todoIndex})"> 
                <i class="fa-solid fa-pen-to-square"></i>
            </button>
            <button class="iconBtn" onclick="deleteTodo(${todoIndex})"> 
                <i class="fa-solid fa-xmark"></i>
            </button>
            <button class="iconBtn ${completeBtnClass}" onclick="completeTodo(${todoIndex})"> 
                <i class="fa-solid fa-check"></i>
            </button>
            
            
        </div>
    </div>
        `;
  });

  todoContainer.innerHTML = newInnerHTML;

  // to save to localstorage
  localStorage.setItem("todos", JSON.stringify({ todoList }));
}

addBtn.addEventListener("click", addTodo);
