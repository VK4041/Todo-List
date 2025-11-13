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
    updateDetails(details) {
      debugger;
      todoDetails.Name = details.Name || todoDetails.Name;
      todoDetails.DueDate = details.DueDate || todoDetails.DueDate;
      todoDetails.Priority = details.Priority || todoDetails.Priority;
      todoDetails.Description = details.Description || todoDetails.Description;
    },
  };
}
// Name
// DueDate
// Priority
// Description
// CheckList
