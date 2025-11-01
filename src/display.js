import { add } from "date-fns";
import {
  createNewProject,
  createNewTodo,
  renameProject,
  projects,
  deleteProject,
  deleteTodo,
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
  projectNameLabel.classList.add("modal-label");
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
  submitBtn.classList.add("add-btn");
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
  const todoDescRow = document.createElement("div");
  const todoDescInput = document.createElement("textarea");
  const todoDescLabel = document.createElement("label");
  const todoDueDateRow = document.createElement("div");
  const todoDueDateInput = document.createElement("input");
  const todoDueDateLabel = document.createElement("label");
  const todoPriorityRow = document.createElement("div");
  const todoPriorityInput = document.createElement("input");
  const todoPriorityLabel = document.createElement("label");
  const priorityDisplay = document.createElement("span");

  todoNameLabel.setAttribute("for", "todoName");
  todoNameLabel.textContent = "Todo Name:";
  todoDescLabel.setAttribute("for", "todoDesc");
  todoDescLabel.textContent = "Description:";
  todoDueDateLabel.setAttribute("for", "todoDueDate");
  todoDueDateLabel.textContent = "Due Date:";
  todoPriorityLabel.setAttribute("for", "todoPriority");
  todoPriorityLabel.textContent = "Priority";

  todoNameInput.setAttribute("type", "text");
  todoNameInput.setAttribute("name", "todoName");
  todoNameInput.setAttribute("id", "todoName");
  todoNameInput.autofocus = true;
  todoNameInput.required = true;
  todoDescInput.setAttribute("name", "todoDesc");
  todoDescInput.setAttribute("id", "todoDesc");
  todoDueDateInput.setAttribute("type", "date");
  todoDueDateInput.setAttribute("name", "todoDueDate");
  todoDueDateInput.setAttribute("id", "todoDueDate");
  todoPriorityInput.setAttribute("type", "range");
  todoPriorityInput.setAttribute("name", "todoPriority");
  todoPriorityInput.setAttribute("id", "todoPriority");
  todoPriorityInput.setAttribute("min", "1");
  todoPriorityInput.setAttribute("max", "10");
  todoPriorityInput.setAttribute("step", "1");

  todoNameRow.appendChild(todoNameLabel);
  todoNameRow.appendChild(todoNameInput);
  todoNameRow.classList.add("modal-row");
  todoDescRow.appendChild(todoDescLabel);
  todoDescRow.appendChild(todoDescInput);
  todoDescRow.classList.add("modal-row");
  todoDueDateRow.appendChild(todoDueDateLabel);
  todoDueDateRow.appendChild(todoDueDateInput);
  todoDueDateRow.classList.add("modal-row");
  todoPriorityRow.appendChild(todoPriorityLabel);
  todoPriorityRow.appendChild(todoPriorityInput);
  todoPriorityRow.appendChild(priorityDisplay);
  todoPriorityRow.classList.add("modal-row");

  closeBtn.textContent = "X";
  closeBtn.type = "button";
  closeBtn.classList.add("close-btn");

  addTodoForm.appendChild(closeBtn);
  addTodoForm.appendChild(todoNameRow);
  addTodoForm.appendChild(todoDescRow);
  addTodoForm.appendChild(todoDueDateRow);
  addTodoForm.appendChild(todoPriorityRow);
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
    if (value.Name) {
      createNewTodo(project, value); //logic
      displayTodos(projectCard, project); //ui, refreshes todoCards on DOM
    }
  });
  submitBtn.addEventListener("click", (event) => {
    event.preventDefault();
    dialogBox.close(
      JSON.stringify({
        Name: todoNameInput.value,
        Desc: todoDescInput.value,
        DueDate: todoDueDateInput.value,
        Priority: todoPriorityInput.value,
      })
    ); //return todo details as an object
  });
  closeBtn.addEventListener("click", (event) => {
    event.preventDefault();
    dialogBox.close();
  });

  todoPriorityInput.addEventListener(
    "input",
    (e) => (priorityDisplay.textContent = e.target.value)
  );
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
  confirmProjectDelete(project);
}
function confirmProjectDelete(project) {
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
function removeTodo(todo) {
  confirmTodoDelete(todo);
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
    deleteBtn.classList.add("close-btn");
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
  if (!todoList.length) return;
  todoList.forEach((todoItem) => {
    const todoCard = document.createElement("div");
    const todoName = document.createElement("p");
    const nameLabel = document.createElement("p");
    const buttonDiv = document.createElement("div");
    const todoDesc = document.createElement("div");
    const descLabel = document.createElement("p");
    const todoDueDate = document.createElement("div");
    const dateLabel = document.createElement("p");
    const listLabel = document.createElement("p");
    const priorityLabel = document.createElement("p");
    const todoChecklist = document.createElement("div");
    const todoPriority = document.createElement("div");
    const updateBtn = document.createElement("button");
    const deleteBtn = document.createElement("button");
    const topDiv = document.createElement("div");
    const midDiv = document.createElement("div");
    const bottomDiv = document.createElement("div");

    // //Labels
    nameLabel.textContent = Object.keys(todoItem.getDetails())[0];
    descLabel.textContent = Object.keys(todoItem.getDetails())[1];
    dateLabel.textContent = Object.keys(todoItem.getDetails())[2];
    priorityLabel.textContent = Object.keys(todoItem.getDetails())[3];
    // listLabel.textContent = Object.keys(todoItem.getDetails())[3];

    // //TextContent
    updateBtn.textContent = "Update";
    deleteBtn.textContent = "X";
    todoName.textContent = todoItem.getDetails().Name;
    //Replace string on RHS with getDetails().<<propertyName>>
    todoDesc.textContent = todoItem.getDetails().Desc;
    todoDueDate.textContent = todoItem.getDetails().DueDate;
    todoPriority.textContent = todoItem.getDetails().Priority;
    // todoChecklist.textContent = "Checklist items";

    // //AppendChild
    todoCard.appendChild(topDiv);
    todoCard.appendChild(midDiv);
    todoCard.appendChild(bottomDiv);
    projectCard.appendChild(todoCard);
    buttonDiv.appendChild(updateBtn);
    buttonDiv.appendChild(deleteBtn);
    topDiv.appendChild(todoName);
    topDiv.appendChild(buttonDiv);
    midDiv.appendChild(todoDesc);
    midDiv.appendChild(todoDueDate);
    // bottomDiv.appendChild(todoChecklist);
    bottomDiv.appendChild(todoPriority);

    //Styling Classes
    todoCard.classList.add("todo-card");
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
