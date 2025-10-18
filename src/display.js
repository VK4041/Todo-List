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
