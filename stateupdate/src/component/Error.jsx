import React from "react";

const Error = ({ item }) => {
  //   let ListItem = ["dal", "rice", "roti", "sabji", "salad"];
  return <div>{item.length === 0 ? <h3>i am still hungry</h3> : null}</div>;
};

export default Error;
