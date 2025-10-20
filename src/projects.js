export default function Projects() {
  const projectsList = [];

  return {
    getProjects() {
      return projectsList;
    },
    addProjects(project) {
      projectsList.push(project);
    },
  };
}
