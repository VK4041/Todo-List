import { add } from "date-fns";
import {
  createNewProject,
  createNewTodo,
  renameProject,
  projects,
  deleteProject,
} from "./controller.js";
const content = document.querySelector("#content");
export function displayAddProjectBtn() {
  const addProjectBtn = document.createElement("button");
  addProjectBtn.textContent = "New Project";
  addProjectBtn.classList.add("add-btn");
  addProjectBtn.addEventListener("click", () => showNewProjectModal());
  content.appendChild(addProjectBtn);
}
function showNewProjectModal() {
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
      displayProjects(); //ui, refreshes projectCards on DOM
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
    if (!value) return;
    value = JSON.parse(value);
    if (value.name) {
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
function renameProjectModal(project) {
  removeDuplicateDialogs(content);
  const dialogBox = document.createElement("dialog");
  const renameForm = document.createElement("form");
  const closeBtn = document.createElement("button");
  const submitBtn = document.createElement("button");
  const projectNameRow = document.createElement("div");
  const projectNameInput = document.createElement("input");
  const projectNameLabel = document.createElement("label");

  projectNameLabel.setAttribute("for", "projectName");
  projectNameLabel.textContent = "New Project Name:";

  projectNameInput.setAttribute("type", "text");
  projectNameInput.setAttribute("name", "projectName");
  projectNameInput.setAttribute("id", "projectname");
  projectNameInput.placeholder = project.getDetails();
  projectNameInput.autofocus = true;

  projectNameRow.appendChild(projectNameLabel);
  projectNameRow.appendChild(projectNameInput);
  projectNameRow.classList.add("modal-row");

  closeBtn.textContent = "X";
  closeBtn.type = "button";
  closeBtn.classList.add("close-btn");

  renameForm.appendChild(closeBtn);
  renameForm.appendChild(projectNameRow);
  renameForm.appendChild(submitBtn);

  renameForm.classList.add("modal-form");
  dialogBox.appendChild(renameForm);

  dialogBox.classList.add("dialog-box");
  dialogBox.setAttribute("closedby", "any");

  submitBtn.textContent = "Rename Project";
  submitBtn.classList.add("submit-btn", "add-btn");
  submitBtn.type = "submit";
  content.appendChild(dialogBox);

  dialogBox.showModal();

  dialogBox.addEventListener("close", () => {
    if (dialogBox.returnValue) {
      //rename functionality from controller.js
      renameProject(project, dialogBox.returnValue);
      displayProjects();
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
function removeProject(project) {
  confirmDeleteModal(project);
}
function confirmDeleteModal(project) {
  removeDuplicateDialogs(content);
  const dialogBox = document.createElement("dialog");
  const deleteForm = document.createElement("form");
  const closeBtn = document.createElement("button");
  const submitBtn = document.createElement("button");
  const confirmText = document.createElement("p");
  const optionDiv = document.createElement("div");
  const yesOption = document.createElement("button");
  const noOption = document.createElement("button");

  confirmText.textContent = `Are you sure you want to delete '${project.getDetails()}' including all its todos?`;

  closeBtn.textContent = "X";
  closeBtn.type = "button";
  closeBtn.classList.add("close-btn");

  dialogBox.classList.add("dialog-box");
  dialogBox.setAttribute("closedby", "any");

  yesOption.textContent = `Yes`;
  yesOption.classList.add("add-btn");
  yesOption.type = "button";
  noOption.type = "button";
  noOption.classList.add("add-btn");
  noOption.textContent = `No`;

  optionDiv.classList.add("modal-row", "center");
  dialogBox.appendChild(confirmText);
  dialogBox.appendChild(deleteForm);
  deleteForm.appendChild(optionDiv);
  optionDiv.appendChild(yesOption);
  optionDiv.appendChild(noOption);
  content.appendChild(dialogBox);

  dialogBox.showModal();

  dialogBox.addEventListener("close", () => {
    let value = dialogBox.returnValue;
    if (value) {
      //delete functionality
      deleteProject(project);
      displayProjects();
    }
  });
  yesOption.addEventListener("click", (event) => {
    // event.preventDefault();
    dialogBox.close(1);
  });
  noOption.addEventListener("click", (event) => {
    // event.preventDefault();
    dialogBox.close();
  });
}
function displayProjects() {
  const projectList = projects.getProjects();
  removeDuplicateProjects(); //refreshes content/removes old projectCards from the DOM
  projectList.forEach((project) => {
    const projectCard = document.createElement("div");
    const projectName = document.createElement("p");
    const addTodoBtn = document.createElement("button");
    const updateSpan = document.createElement("span");
    const renameButton = document.createElement("button");
    const deleteBtn = document.createElement("button");

    projectCard.classList.add("project-card");
    projectCard.appendChild(projectName);
    projectName.classList.add("project-name");
    projectName.textContent = project.getDetails();
    updateSpan.appendChild(renameButton);
    updateSpan.appendChild(deleteBtn);
    deleteBtn.classList.add("delete-btn");
    updateSpan.classList.add("update-span");
    renameButton.classList.add("rename-btn");
    projectName.appendChild(updateSpan);
    deleteBtn.textContent = "x";
    renameButton.textContent = "Rename";
    addTodoBtn.textContent = "New Todo";
    addTodoBtn.classList.add("add-btn");
    projectCard.appendChild(addTodoBtn);
    content.appendChild(projectCard);
    displayTodos(projectCard, project);
    addTodoBtn.addEventListener("click", () => {
      showNewTodoModal(projectCard, project);
    });
    renameButton.addEventListener("click", () => {
      renameProjectModal(project);
    });
    deleteBtn.addEventListener("click", () => {
      removeProject(project);
    });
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
