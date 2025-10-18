export default function Todo(
  name,
  description,
  dueDate,
  priority,
  notes,
  checkList
) {
  return {
    getDetails() {
      return `Todo Name: ${name}`;
    },
  };
}
