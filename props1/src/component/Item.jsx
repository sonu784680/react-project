// import React from "react";
// import styles from "./Button.module.css";
// import "bootstrap/dist/css/bootstrap.css";

// const Item = ({ ListItem }) => {
//   const HandleClicked = ({ ListItem }) => {
//     console.log("${ListItem} bought");
//   };
//   return (
//     <div>
//       <li key={ListItem} className="list-group-item ">
//         {ListItem}
//         <button
//           className={styles.Button}
//           onClick={HandleClicked}
//           /*-> in here the props named ListItem was passed then the terminal give sabzi bough*/
//         >
//           buy
//         </button>
//       </li>
//     </div>
//   );
// };

// export default Item;
/*passing function via children*/
import React from "react";
import styles from "./Button.module.css";
import "bootstrap/dist/css/bootstrap.css";

const Item = ({ ListItem, HandleClicked }) => {
  return (
    <div>
      <li key={ListItem} className="list-group-item ">
        {ListItem}
        <button
          className={styles.Button}
          onClick={HandleClicked}
          /*-> in here the props named ListItem was passed then the terminal give sabzi bough*/
        >
          buy
        </button>
      </li>
    </div>
  );
};

export default Item;
