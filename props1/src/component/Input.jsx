import styles from "./Input.module.css";

const Input = () => {
  const InputClicked = (event) => {
    console.log(event.target.value);
  };
  return (
    <div>
      <input
        type="text"
        placeholder="enter the food item"
        className={styles.Input}
        onChange={
          InputClicked
          /* first i give here the arrow function to understand me after that i declare store to write a different function in the above of return*/
        }
      />
    </div>
  );
};
export default Input;
/*this is passing function via children*/
// import styles from "./Input.module.css";

// const Input = ({ InputClicked }) => {
//   return (
//     <div>
//       <input
//         type="text"
//         placeholder="enter the food item"
//         className={styles.Input}
//         onChange={
//           InputClicked
//           /* first i give here the arrow function to understan me after that i declare store to write a different function in the above of return*/
//         }
//       />
//     </div>
//   );
// };
// export default Input;
