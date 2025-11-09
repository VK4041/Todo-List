export default function Todo(todoDetails) {
  return {
    getDetails() {
      return todoDetails;
    },
    createCheckList() {
      todoDetails["CheckList"] = [];
    },
    updateCheckList(listObj) {
      todoDetails.CheckList.push(listObj);
      console.log(
        `${listObj.value} has been added to ${this.getDetails().Name}`
      );
    },
  };
}
// Name
// DueDate
// Priority
// Description
// CheckList
