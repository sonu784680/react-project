import React, { useContext } from "react";
import styles from "./Welcome.module.css";
import { TodoItemscontext } from "../store/todostore";

const Welcome = () => {
  const todoItems = useContext(TodoItemscontext);

  return (
    todoItems.length === 0 && (
      <p className={styles.Welcome}>ALL TASKS COMPLETE</p>
    )
  );
};

export default Welcome;
