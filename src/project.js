export default function Project(name) {
  const todoList = [];
  return {
    addTodos(...todos) {
      todos.forEach((todo) => todoList.push(todo));
    },
    getDetails() {
      return `Project Name: ${name}`;
    },
    getTodoList() {
      return todoList;
    },
  };
}
