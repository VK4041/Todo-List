export default function Projects() {
  const projectsList = [];

  return {
    getProjects() {
      return projectsList;
    },
    addProject(project) {
      projectsList.push(project);
    },
    deleteProject(project) {
      const index = projectsList.indexOf(project);
      projectsList.splice(index, 1);
    },
  };
}
