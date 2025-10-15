import { useState } from "react";
import "./App.css";
import AddTodo from "./component/AddTodo";
import AppName from "./component/AppName";
import Todolist from "./component/Todolist";
// import Todoitem from "./component/Todoitem";
import Welcome from "./component/Welcome";

function App() {
  const [todoItems, settodoItems] = useState([]);
  const handleNewItem = (itemName, itemDuedate) => {
    console.log(`new item Added:${itemName}date:${itemDuedate}`);
    const newItemAdd = [...todoItems, { name: itemName, Duedate: itemDuedate }];
    settodoItems(newItemAdd);
  };
  const handleDeleteClicked = (todoItemName) => {
    const newItem = todoItems.filter((item) => item.name !== todoItemName);
    settodoItems(newItem);
    // console.log(`item deleted${todoItemName}`);
  };

  return (
    <>
      <center className="todo-version">
        <AppName />
        <AddTodo onNewItem={handleNewItem} />
        {todoItems.length === 0 && <Welcome></Welcome>}
        <Todolist
          todoItems={todoItems}
          onDeleteClicked={handleDeleteClicked}
        ></Todolist>
      </center>
    </>
  );
}

export default App;
