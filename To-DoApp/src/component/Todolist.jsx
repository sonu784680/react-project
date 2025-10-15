import React from "react";
import Todoitem from "./Todoitem";
import styles from "./todoitem.module.css";

const Todolist = ({ todoItems, onDeleteClicked }) => {
  return (
    <div>
      <div className={styles.itemsContainer}>
        {todoItems.map((item) => (
          <Todoitem
            todoName={item.name}
            todoDate={item.Duedate}
            onDeleteClicked={onDeleteClicked}
          ></Todoitem>
        ))}
      </div>
    </div>
  );
};

export default Todolist;
