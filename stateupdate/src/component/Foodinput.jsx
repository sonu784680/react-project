import React from "react";
import styles from "./Input.module.css";

// const Foodinput = ({ HandleOnchange }) => {
const Foodinput = ({ HandleKeyDown }) => {
  //   const HandleOnchange = (event) => {
  //     console.log(event.target.value);
  //   };
  return (
    <div>
      <input
        type="text"
        placeholder="enter the food"
        className={styles.Input}
        onKeyDown={HandleKeyDown}
        // onChange={HandleOnchange}
        // onChange={(event) => console.log(event.target.value)}
      />
    </div>
  );
};

export default Foodinput;
