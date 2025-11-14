import Project from "./project.js";
import Todo from "./todo.js";
import { loadProjects, storeProjects } from "./storage.js";

export const projects = loadProjects();
export function createNewProject(name) {
  const project = Project(name);
  projects.addProject(project);
  storeProjects(projects);
}
export function createNewTodo(project, todoDetails) {
  const todo = Todo(todoDetails);
  project.addTodo(todo);
  storeProjects(projects);
}
export function updateChecklist(todo, listObj) {
  //Initialize checkList object inside todo
  if (!todo.getDetails().CheckList) {
    todo.createCheckList();
  }
  todo.updateCheckList(listObj);
  storeProjects(projects);
}
export function toggleCheckedStatus() {
  storeProjects(projects);
}
export function renameProject(project, newName) {
  project.setName(newName);
  storeProjects(projects);
}
export function updateTodo(todo, details) {
  todo.updateDetails(details);
  storeProjects(projects);
}
export function deleteProject(project) {
  projects.deleteProject(project);
  storeProjects(projects);
}
export function deleteTodo(project, todo) {
  project.deleteTodo(todo);
  storeProjects(projects);
}
export function clearMemoryReset() {
  localStorage.clear();
}
