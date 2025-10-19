import Todo from "./todo.js";
import Project from "./project.js";
import "./header.js";
import { displayAddProjectBtn, displayUI } from "./display.js";
import Projects from "./projects.js";
import "./footer.js";
import "./styles.css";

// const todo1 = Todo("todo1", "test todo item");
// const todo2 = Todo("todo2", "another todo object");
// const todo3 = Todo("todo3", "yet another one");
// const project1 = Project("project1");
// const project2 = Project("project2");
// const projects = [];

// projects.push(project1, project2, project1);
// project1.addTodos(todo1, todo2, todo3);
// project2.addTodos(todo3, todo2, todo1, todo1);
const projects = Projects();
displayAddProjectBtn();
// displayUI(projects.getProjects());
