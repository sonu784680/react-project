import React from "react";

const Item = ({ ListItem }) => {
  return (
    <div>
      <li key={ListItem} className="list-group-item">
        {ListItem}
      </li>
    </div>
  );
};

export default Item;
