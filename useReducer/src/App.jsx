import { useState, useReducer } from "react";
import "./App.css";

// function App() {
//   const [count, setCount] = useState(8);

//   const ChangeCount = () => {
//     if (count < 20) {
//       setCount(count + 1);
//     } else {
//       alert("bhag mgh");
//     }
//   };

//   const ChangeCount1 = () => {
//     if (count > 0) {
//       setCount(count - 1);
//     } else {
//       alert("nooooooo");
//     }
//   };

//   return (
//     <>
//       <div>
//         <button onClick={ChangeCount1}>-</button>
//         <h1>{count}</h1>
//         <button onClick={ChangeCount}>+</button>
//       </div>
//     </>
//   );
// }

// export default App;

import React from "react";

const App = () => {
  const reducer = (state, action) => {};
  const [count, dispatch] = useReducer(reducer, 0);
  // console.log(useReducer());

  return (
    <>
      <div>
        <button onClick={() => dispatch({ type: "-" })}>-</button>
        <h1>0</h1>
        <button onClick={() => dispatch({ type: "+" })}>+</button>
      </div>
    </>
  );
};

export default App;
