export default function Project(name) {
  const todoList = [];
  return {
    addTodos(todo) {
      todoList.push(todo);
    },
    getDetails() {
      return name;
    },
    getTodoList() {
      return todoList;
    },
    setName(newName) {
      name = newName;
    },
  };
}
