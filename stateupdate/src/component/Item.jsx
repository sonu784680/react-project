import React from "react";
import styles from "./item.module.css";

const Item = ({ ListItem, HandleBuyClicked }) => {
  // const Handleclicked = (event) => {
  //   console.log("${ListItem} Buy button was clicked");
  //   console.log(event);
  // };
  return (
    <div>
      <li key={ListItem} className="list-group-item">
        {ListItem}
        <button
          className={styles.button}
          onClick={HandleBuyClicked}
          // onClick={(event) =>
          //   console.log("buy button was clicked", event.target.value)
          // }
          // onClick={(event) => Handleclicked(event)}
        >
          buy
        </button>
      </li>
    </div>
  );
};

export default Item;
