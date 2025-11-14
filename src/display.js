import { format } from "date-fns";
import {
  createNewProject,
  createNewTodo,
  renameProject,
  projects,
  deleteProject,
  deleteTodo,
  updateChecklist,
  updateTodo,
  toggleCheckedStatus,
  clearMemoryReset,
} from "./controller.js";
const content = document.querySelector("#content");
export default function displayAddProjectBtn() {
  const btnDiv = document.createElement("div");
  const addProjectBtn = document.createElement("button");
  const clearMemoryBtn = document.createElement("button");
  addProjectBtn.textContent = "New Project";
  clearMemoryBtn.textContent = "Reset Memory";
  btnDiv.classList.add("btn-div");
  clearMemoryBtn.classList.add("add-btn", "reset-btn");
  addProjectBtn.classList.add("add-btn");
  addProjectBtn.addEventListener("click", () => showNewProjectModal());
  clearMemoryBtn.addEventListener("click", () => {
    clearMemoryReset();
    reset(content);
  });
  btnDiv.appendChild(addProjectBtn);
  btnDiv.appendChild(clearMemoryBtn);
  content.appendChild(btnDiv);
  if (projects.getProjects()) displayProjects();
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
    if (value.Name && value.DueDate) {
      createNewTodo(project, value); //logic
      displayTodos(projectCard, project); //ui, refreshes todoCards on DOM
    }
  });
  submitBtn.addEventListener("click", (event) => {
    event.preventDefault();
    dialogBox.close(
      JSON.stringify({
        Name: todoNameInput.value,
        DueDate: todoDueDateInput.value,
        Priority: todoPriorityInput.value,
        Description: todoDescInput.value,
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
  projectNameInput.placeholder = project.getName();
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
function updateTodoModal(projectCard, project, todo) {
  removeDuplicateDialogs(content);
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
    if (Object.values(value).some((ele) => ele)) {
      //update functionality from controller.js
      updateTodo(todo, value);
      displayTodos(projectCard, project);
    }
  });
  submitBtn.addEventListener("click", (event) => {
    event.preventDefault();
    dialogBox.close(
      JSON.stringify({
        Name: todoNameInput.value,
        DueDate: todoDueDateInput.value,
        Priority: todoPriorityInput.value,
        Description: todoDescInput.value,
      })
    );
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

  confirmText.textContent = `Are you sure you want to delete '${project.getName()}' including all its todos?`;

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
  deleteForm.classList.add("modal-form");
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
function confirmTodoDelete(projectCard, project, todo) {
  removeDuplicateDialogs(content);
  const dialogBox = document.createElement("dialog");
  const deleteForm = document.createElement("form");
  const closeBtn = document.createElement("button");
  const submitBtn = document.createElement("button");
  const confirmText = document.createElement("p");
  const optionDiv = document.createElement("div");
  const yesOption = document.createElement("button");
  const noOption = document.createElement("button");

  confirmText.textContent = `Are you sure you want to delete '${
    todo.getDetails().Name
  }' ?`;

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
  deleteForm.classList.add("modal-form");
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
      deleteTodo(project, todo);
      displayTodos(projectCard, project);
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
    projectName.textContent = project.getName();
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
      confirmProjectDelete(project);
    });
  });
}
function displayTodos(projectCard, project) {
  removeDuplicateTodos(projectCard);
  const todoList = project.getTodoList();
  if (!todoList.length) return;
  todoList.forEach((todoItem) => {
    const todoCard = document.createElement("details");
    const todoTitle = document.createElement("summary");
    const todoBody = document.createElement("div");
    const todoName = document.createElement("p");
    const dueDate = document.createElement("p");
    const editBtn = document.createElement("button");
    const deleteBtn = document.createElement("button");
    const todoDesc = document.createElement("div");
    const todoDescLabel = document.createElement("label");
    const todoListDiv = document.createElement("div");
    const todoListLabel = document.createElement("label");
    const addListForm = document.createElement("form");
    const listItemValue = document.createElement("input");
    const addListBtn = document.createElement("button");
    const listDisplayArea = document.createElement("div");

    todoName.textContent = todoItem.getDetails().Name;
    todoName.appendChild(editBtn);
    todoName.classList.add("todo-name");
    editBtn.classList.add("edit-btn");
    editBtn.textContent = "Edit";
    todoTitle.appendChild(todoName);
    todoTitle.classList.add("todo-summary");
    deleteBtn.textContent = "X";
    deleteBtn.classList.add("close-btn");
    dueDate.textContent = `Due: ${format(
      todoItem.getDetails().DueDate,
      "do MMM yyyy"
    )}`;
    dueDate.classList.add("due-date");
    todoTitle.appendChild(dueDate);
    todoTitle.appendChild(deleteBtn);
    todoDescLabel.textContent = "Description";
    todoDesc.textContent = todoItem.getDetails().Description;
    todoListLabel.textContent = "CheckList";
    addListBtn.textContent = "Add";
    addListBtn.type = "submit";

    todoBody.appendChild(todoDescLabel);
    todoBody.appendChild(todoDesc);
    todoBody.appendChild(todoListLabel);
    todoBody.appendChild(todoListDiv);
    todoListDiv.appendChild(addListForm);
    addListForm.appendChild(listItemValue);
    addListForm.appendChild(addListBtn);
    todoListDiv.appendChild(listDisplayArea);
    todoCard.appendChild(todoTitle);
    todoCard.appendChild(todoBody);
    todoCard.setAttribute("name", "todo-accordion");
    todoCard.classList.add("todo-card");
    projectCard.appendChild(todoCard);
    refreshCheckList(todoItem, listDisplayArea);
    addListBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (listItemValue.value) {
        let listObj = {
          checked: false,
          value: listItemValue.value,
        };
        updateChecklist(todoItem, listObj);
        refreshCheckList(todoItem, listDisplayArea);
      }
      addListForm.reset();
    });
    deleteBtn.addEventListener("click", () => {
      confirmTodoDelete(projectCard, project, todoItem);
    });
    editBtn.addEventListener("click", () => {
      updateTodoModal(projectCard, project, todoItem);
    });
  });
}
function refreshCheckList(todo, displayArea) {
  removeDuplicateListItems(displayArea);
  const checkList = todo.getDetails().CheckList;
  if (!checkList) return;
  checkList.forEach((listObj) => {
    const listItemDiv = document.createElement("div");
    const checkBox = document.createElement("input");
    const listValue = document.createElement("p");

    checkBox.type = "checkbox";

    //Pre-checked items
    if (listObj.checked) {
      listItemDiv.classList.add("checked-list");
      checkBox.checked = true;
    }
    listValue.textContent = listObj.value;
    listItemDiv.classList.add("list-div");
    listItemDiv.appendChild(checkBox);
    listItemDiv.appendChild(listValue);
    displayArea.appendChild(listItemDiv);
    //Event driven checkbox handling
    checkBox.addEventListener("change", () => {
      listItemDiv.classList.toggle("checked-list");
      listObj.checked = checkBox.checked;
      toggleCheckedStatus();
    });
  });
}
function removeDuplicateDialogs(parent) {
  parent.childNodes.forEach((node) => {
    if (node.nodeName === "DIALOG") node.remove();
  });
}
function removeDuplicateListItems(parent) {
  while (parent.childNodes.length) parent.lastChild.remove();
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
function reset(content) {
  let removables = Array.from(
    content.querySelectorAll("#content>:not(:first-child)")
  );
  removables.forEach((item) => item.remove());
}
