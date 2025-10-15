import "bootstrap/dist/css/bootstrap.css";
import "./App.css";
import List from "./component/List";
import Error from "./component/Error";
import Foodinput from "./component/Foodinput";
import Container from "./component/container";
import { useState } from "react";

function App() {
  let ListItem = ["dal", "rice", "roti", "sabji", "salad"];
  // let ListItem = [];
  // if (List.length === 0) {
  //   return (
  //     <>
  //       <h3>i am still hungry</h3>
  //     </>
  //   );
  // }
  const [Texttoshow, setTexttoshow] = useState();
  // const HandleOnchange = (event) => {
  const onKeyDown = (event) => {
    if (event.key === "Enter") {
      let NewfoodItem = event.target.value;
      console.log("food item value is " + NewfoodItem);
    }
    // console.log(event);
    setTexttoshow(event.target.value);
    // console.log("current value of item is :${Texttoshow}");
  };

  return (
    <>
      <Container>
        <h3 className="healthy">Healthy Food</h3>
        <Foodinput
          // HandleOnchange={HandleOnchange}
          HandleKeyDown={onKeyDown}
          // HandleOnchange={(event) => console.log(event.target.value);Texttoshow = event.target.value;}
        ></Foodinput>
        <p>{Texttoshow}</p>
        <List item={ListItem}></List>
        <Error item={ListItem}></Error>
      </Container>
      {/* <Container>
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sit, hic
          lorem9
        </p>
      </Container> */}
    </>
  );
}

export default App;
