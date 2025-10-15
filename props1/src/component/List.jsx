// import React from "react";
// import Item from "./Item";

// const List = ({ item }) => {
//   // let ListItem = ["dal", "rice", "roti", "sabji", "salad"];
//   return (
//     <div>
//       <ul className="list">
//         {item.map((item) => (
//           <Item key={item} ListItem={item}></Item>
//         ))}
//       </ul>
//       ;
//     </div>
//   );
// };

// export default List;
import React from "react";
import Item from "./Item";
/*this is passing function via children*/
const List = ({ item }) => {
  return (
    <div>
      <ul className="list">
        {item.map((item) => (
          <Item
            key={item}
            ListItem={item}
            HandleClicked={() => {
              console.log("clicked"); /*you apply this  is where you want*/
            }}
          ></Item>
        ))}
      </ul>
      ;
    </div>
  );
};

export default List;
