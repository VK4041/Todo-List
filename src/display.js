export function displayUI(projects) {
  const content = document.querySelector("#content");
  const projectsContainer = document.createElement("section");
  projectsContainer.classList.add("projects-container");

  projects.forEach((project) => {
    const projectDiv = document.createElement("div");
    projectDiv.classList.add("project-div");
    projectDiv.textContent = project.getDetails();
    project.getTodoList().forEach((todo) => {
      const todoContainer = document.createElement("p");
      todoContainer.textContent = todo.getDetails();
      todoContainer.classList.add("todo-container");
      projectDiv.appendChild(todoContainer);
    });
    projectsContainer.appendChild(projectDiv);
  });
  content.appendChild(projectsContainer);
}
export function displayAddProjectBtn() {
  const content = document.querySelector("#content");
  const addProjectBtn = document.createElement("button");
  addProjectBtn.textContent = "New Project";
  addProjectBtn.classList.add("add-btn");
  addProjectBtn.addEventListener("click", () => showNewProjectModal(content));
  content.appendChild(addProjectBtn);
}
function showNewProjectModal(content) {
  removeDialogs(content);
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

  projectNameRow.appendChild(projectNameLabel);
  projectNameRow.appendChild(projectNameInput);
  projectNameRow.classList.add("modal-row");

  closeBtn.textContent = "X";
  closeBtn.type = "button";
  closeBtn.classList.add("close-btn");

  addProjectForm.appendChild(closeBtn);
  addProjectForm.appendChild(projectNameRow);
  addProjectForm.appendChild(submitBtn);

  addProjectForm.classList.add("add-project-form");
  dialogBox.appendChild(addProjectForm);

  dialogBox.classList.add("dialog-box");
  dialogBox.setAttribute("closedby", "any");

  submitBtn.textContent = "Add Project";
  submitBtn.classList.add("submit-btn");
  submitBtn.type = "submit";
  content.appendChild(dialogBox);

  dialogBox.showModal();

  dialogBox.addEventListener("close", () => {
    if (dialogBox.returnValue) {
      const outputBox = document.createElement("p");
      outputBox.classList.add("output-box");
      outputBox.textContent = dialogBox.returnValue;
      content.appendChild(outputBox);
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
function removeDialogs(content) {
  console.clear();
  content.childNodes.forEach((node) => {
    if (node.nodeName === "DIALOG") node.remove();
  });
}
