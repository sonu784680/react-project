import React from "react";

const Todoitem = ({ todoName, todoDate, onDeleteClicked }) => {
  return (
    <div class="container">
      <div class="row ss-row">
        <div class="col-6">{todoName}</div>
        <div class="col-4">{todoDate}</div>
        <div class="col-2">
          <button
            type="button"
            class="btn btn-danger ss-button"
            onClick={() => onDeleteClicked(todoName)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default Todoitem;
