import Project from "./project.js";
import Projects from "./projects.js";
import Todo from "./todo.js";
export const projects = Projects();

export function createNewProject(name) {
  const project = Project(name);
  projects.addProject(project);
}
export function createNewTodo(project, todoDetails) {
  const todo = Todo(todoDetails);
  project.addTodos(todo);
}
export function updateChecklist(todo, listObj) {
  //Initialize checkList object inside todo
  if (!todo.getDetails().CheckList) {
    todo.createCheckList();
  }
  todo.updateCheckList(listObj);
}
export function renameProject(project, newName) {
  project.setName(newName);
}
export function updateTodo(todo, details) {
  todo.updateDetails(details);
}
export function deleteProject(project) {
  projects.deleteProject(project);
}
export function deleteTodo(project, todo) {
  project.deleteTodo(todo);
}
