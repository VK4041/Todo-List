import Project from "./project.js";
export default function Projects() {
  const projectsList = [];
 
  return {
    getProjects() {
      return projectsList;
    },
    addProjects(...projects) {
      projects.forEach((project) => projectsList.push(project));
    },
  };
}
