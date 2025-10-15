import React from "react";
import Todoitem from "./Todoitem";
import styles from "./todoitem.module.css";
import { TodoItemscontext } from "../store/todostore";
import { useContext } from "react";

const Todolist = ({ onDeleteClicked }) => {
  const todoItems = useContext(TodoItemscontext);

  return (
    <div className={styles.itemsContainer}>
      {todoItems.map((item) => (
        <Todoitem
          todoName={item.name}
          todoDate={item.Duedate}
          onDeleteClicked={onDeleteClicked}
        ></Todoitem>
      ))}
    </div>
  );
};

export default Todolist;
