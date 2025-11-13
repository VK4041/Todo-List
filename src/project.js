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
      //Sort list by priority (descending)
      todoList.sort(
        (a, b) => b.getDetails().Priority - a.getDetails().Priority
      );
      return todoList;
    },
    setName(newName) {
      name = newName;
    },
    deleteTodo(todo) {
      const index = todoList.indexOf(todo);
      todoList.splice(index, 1);
    },
  };
}
