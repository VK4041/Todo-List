import { add } from "date-fns";
import { createNewProject, createNewTodo, projects } from "./controller.js";
export function displayAddProjectBtn() {
  const content = document.querySelector("#content");
  const addProjectBtn = document.createElement("button");
  addProjectBtn.textContent = "New Project";
  addProjectBtn.classList.add("add-btn");
  addProjectBtn.addEventListener("click", () => showNewProjectModal(content));
  content.appendChild(addProjectBtn);
}
function showNewProjectModal(content) {
  removeDuplicateDialogs(content);
  const dialogBox = document.createElement("dialog");
  const addProjectForm = document.createElement("form");
  const closeBtn = document.createElement("button");
  const submitBtn = document.createElement("button");
  const projectNameRow = document.createElement("div");
  const projectNameInput = document.createElement("input");
  const projectNameLabel = document.createElement("label");

  projectNameLabel.setAttribute("for", "projectName");
  projectNameLabel.textContent = "Project Name:";

  projectNameInput.setAttribute("type", "text");
  projectNameInput.setAttribute("name", "projectName");
  projectNameInput.setAttribute("id", "projectname");
  projectNameInput.required = true;
  projectNameInput.autofocus = true;

  projectNameRow.appendChild(projectNameLabel);
  projectNameRow.appendChild(projectNameInput);
  projectNameRow.classList.add("modal-row");

  closeBtn.textContent = "X";
  closeBtn.type = "button";
  closeBtn.classList.add("close-btn");

  addProjectForm.appendChild(closeBtn);
  addProjectForm.appendChild(projectNameRow);
  addProjectForm.appendChild(submitBtn);

  addProjectForm.classList.add("modal-form");
  dialogBox.appendChild(addProjectForm);

  dialogBox.classList.add("dialog-box");
  dialogBox.setAttribute("closedby", "any");

  submitBtn.textContent = "Add Project";
  submitBtn.classList.add("submit-btn", "add-btn");
  submitBtn.type = "submit";
  content.appendChild(dialogBox);

  dialogBox.showModal();

  dialogBox.addEventListener("close", () => {
    if (dialogBox.returnValue) {
      createNewProject(dialogBox.returnValue); //logic
      displayProjects(content); //ui, refreshes projectCards on DOM
    }
  });
  submitBtn.addEventListener("click", (event) => {
    event.preventDefault();
    dialogBox.close(projectNameInput.value);
  });
  closeBtn.addEventListener("click", (event) => {
    event.preventDefault();
    dialogBox.close();
  });
}
function showNewTodoModal(projectCard, project) {
  removeDuplicateDialogs(projectCard);
  const dialogBox = document.createElement("dialog");
  const addTodoForm = document.createElement("form");
  const closeBtn = document.createElement("button");
  const submitBtn = document.createElement("button");
  const todoNameRow = document.createElement("div");
  const todoNameInput = document.createElement("input");
  const todoNameLabel = document.createElement("label");

  todoNameLabel.setAttribute("for", "todoName");
  todoNameLabel.textContent = "todo Name:";

  todoNameInput.setAttribute("type", "text");
  todoNameInput.setAttribute("name", "todoName");
  todoNameInput.setAttribute("id", "todoName");
  todoNameInput.required = true;
  todoNameInput.autofocus = true;

  todoNameRow.appendChild(todoNameLabel);
  todoNameRow.appendChild(todoNameInput);
  todoNameRow.classList.add("modal-row");

  closeBtn.textContent = "X";
  closeBtn.type = "button";
  closeBtn.classList.add("close-btn");

  addTodoForm.appendChild(closeBtn);
  addTodoForm.appendChild(todoNameRow);
  addTodoForm.appendChild(submitBtn);

  addTodoForm.classList.add("modal-form");
  dialogBox.appendChild(addTodoForm);

  dialogBox.classList.add("dialog-box");
  dialogBox.setAttribute("closedby", "any");

  submitBtn.textContent = "Add todo";
  submitBtn.classList.add("submit-btn", "add-btn");
  submitBtn.type = "submit";
  content.appendChild(dialogBox);

  dialogBox.showModal();

  dialogBox.addEventListener("close", () => {
    let value = dialogBox.returnValue;
    if (value) {
      value = JSON.parse(value);
      createNewTodo(project, value); //logic
      displayTodos(projectCard, project); //ui, refreshes todoCards on DOM
    }
  });
  submitBtn.addEventListener("click", (event) => {
    event.preventDefault();
    dialogBox.close(JSON.stringify({ name: todoNameInput.value })); //return todo details as an object
  });
  closeBtn.addEventListener("click", (event) => {
    event.preventDefault();
    dialogBox.close();
  });
}
function displayProjects(content) {
  const projectList = projects.getProjects();
  removeDuplicateProjects(); //refreshes content/removes old projectCards from the DOM

  projectList.forEach((project) => {
    const projectCard = document.createElement("div");
    const projectName = document.createElement("p");
    const addTodoBtn = document.createElement("button");

    projectCard.classList.add("project-card");
    projectCard.appendChild(projectName);
    projectName.textContent = project.getDetails();
    addTodoBtn.textContent = "New Todo";
    addTodoBtn.classList.add("add-btn");
    addTodoBtn.addEventListener("click", () => {
      showNewTodoModal(projectCard, project);
    });

    projectCard.appendChild(addTodoBtn);
    content.appendChild(projectCard);
  });
}
function displayTodos(projectCard, project) {
  removeDuplicateTodos(projectCard);
  const todoList = project.getTodoList();
  todoList.forEach((todoItem) => {
    const todoCard = document.createElement("div");
    const todoName = document.createElement("p");

    todoCard.classList.add("todo-card");
    todoCard.appendChild(todoName);
    todoName.textContent = todoItem.getDetails().name;
    projectCard.appendChild(todoCard);
  });
}
function removeDuplicateDialogs(parent) {
  parent.childNodes.forEach((node) => {
    if (node.nodeName === "DIALOG") node.remove();
  });
}
function removeDuplicateProjects() {
  const projectCards = document.querySelectorAll(".project-card");
  projectCards.forEach((card) => {
    card.remove();
  });
}
function removeDuplicateTodos(projectCard) {
  const todos = document.querySelectorAll(".todo-card");
  todos.forEach((todo) => {
    if (projectCard.contains(todo)) todo.remove(); //only remove duplicate todos from that project, not all projects!
  });
}
