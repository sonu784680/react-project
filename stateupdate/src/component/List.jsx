import React from "react";
import Item from "./Item";

const List = ({ item }) => {
  // let ListItem = ["dal", "rice", "roti", "sabji", "salad"];
  return (
    <div>
      <ul className="list">
        {item.map((item) => (
          <Item
            key={item}
            ListItem={item}
            HandleBuyClicked={(event) =>
              console.log("clicked", event.target.value)
            }
          ></Item>
        ))}
      </ul>
      ;
    </div>
  );
};

export default List;
