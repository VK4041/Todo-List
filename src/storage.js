import { format } from "date-fns";
import Project from "./project.js";
import Projects from "./projects.js";
import Todo from "./todo.js";

export function loadProjects() {
  let projectsObj = Projects();
  if (localStorage.projects) {
    let parsedProjects = JSON.parse(localStorage.projects);
    parsedProjects.forEach((parsedProject) => {
      let project = Project(parsedProject.projName);
      parsedProject.todoList.forEach((parsedTodo) => {
        let todo = Todo(parsedTodo.todoDetails);
        project.addTodo(todo);
      });
      projectsObj.addProject(project);
    });
  }
  return projectsObj;
}
export function storeProjects(projects) {
  let formattedProjects = [];
  projects.getProjects().forEach((project) => {
    let todos = project
      .getTodoList()
      .map((todo) => ({ todoDetails: todo.getDetails() }));
    formattedProjects.push({
      projName: project.getName(),
      todoList: todos,
    });
  });
  localStorage.setItem("projects", JSON.stringify(formattedProjects));
}
