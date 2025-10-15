import { useState } from "react";
import "./App.css";
import AddTodo from "./component/AddTodo";
import AppName from "./component/AppName";
import Todolist from "./component/Todolist";
// import Todoitem from "./component/Todoitem";
import Welcome from "./component/Welcome";
import { TodoItemscontext } from "./store/todostore";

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
    <TodoItemscontext.Provider value={todoItems}>
      <center className="todo-version">
        <AppName />
        <AddTodo onNewItem={handleNewItem} />
        <Welcome></Welcome>
        <Todolist onDeleteClicked={handleDeleteClicked}></Todolist>
      </center>
    </TodoItemscontext.Provider>
  );
}

export default App;
