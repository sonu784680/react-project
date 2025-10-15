import { useState, useEffect } from "react";
import "./App.css";
import React from "react";
import { useRef } from "react";
// import { useRef } from "react";

// const App = () => {
//   const [count, setcount] = useState(0);
//   let val = useRef(0);
//   let btnref = useRef();
//   const Handleclick = () => {
//     setcount(count + 2);
//     val.current = val.current + 1;
//     console.log("the value is", val.current);
//   };
//   const Refbutton = () => {};
//   useEffect(() => {
//     console.log("150 rupeya");
//   });
//   const Changecolor = () => {
//     // btnref.current.style.backgroundColor = "red";
//     btnref.current.style.color = "blue";
//   };

//   return (
//     <>
//       <div>
//         <button ref={btnref} onClick={Handleclick}>
//           increment
//         </button>
//       </div>
//       <br />
//       <button onClick={Changecolor}>change color of 1st button</button>
//       <div>count:{count}</div>
//     </>
//   );
// };

// export default App;

const App = () => {
  const [time, settime] = useState(9);
  let TimeRef = useRef();
  // let ChangeRef = useRef();
  const Starttimer = () => {
    TimeRef.current = setInterval(() => {
      settime((time) => time + 1);
    }, 1000);
  };
  // const Changecolor = () => {
  //   ChangeRef.current.color = "red";
  // };
  const Stoptimer = () => {
    clearInterval(TimeRef.current);
  };
  const Resettimer = () => {
    Stoptimer();
    settime(0);
  };
  return (
    <>
      <h1 ref={TimeRef}>StopWatch:{time} seconds</h1>
      <button onClick={Starttimer}>start</button> <br />
      <button onClick={Stoptimer}>stop</button>
      <br />
      <button onClick={Resettimer}>reset</button>
      <br />
    </>
  );
};

export default App;
