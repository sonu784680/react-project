import React, { useState } from "react";

const AddTodo = ({ onNewItem }) => {
  const [todoName, settodoName] = useState("");
  const [DueDate, setDueDate] = useState("");

  const handleNamechange = (event) => {
    settodoName(event.target.value);
  };
  const handleDatechange = (event) => {
    setDueDate(event.target.value);
  };

  const handleAddButtonClicked = () => {
    onNewItem(todoName, DueDate);
    settodoName("");
    setDueDate("");
  };
  return (
    <div>
      <div class="container ">
        <div class="row ss-row">
          <div class="col-6">
            <input
              type="text"
              placeholder="enter to-do here"
              value={todoName}
              onChange={handleNamechange}
            />
          </div>
          <div class="col-4">
            <input type="date" value={DueDate} onChange={handleDatechange} />
          </div>
          <div class="col-2">
            <button
              type="button"
              class="btn btn-success ss-button"
              onClick={handleAddButtonClicked}
            >
              ADD
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddTodo;
