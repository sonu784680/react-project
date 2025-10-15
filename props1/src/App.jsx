import "bootstrap/dist/css/bootstrap.css";
import "./App.css";
import List from "./component/List";
import Error from "./component/Error";
import Container from "./component/Container";
import Input from "./component/Input";
import { useState } from "react";

function App() {
  const [TextToshow, setTextToshow] = useState("Food item Entered By User");
  console.log(TextToshow);

  const BuyButton = (event) => {
    console.log(event.target.value);
    setTextToshow(event.target.value);
  };
  let ListItem = ["dal", "rice", "roti", "sabji", "salad"];
  // let ListItem = [];
  // if (List.length === 0) {
  //   return (
  //     <>
  //       <h3>i am still hungry</h3>
  //     </>
  //   );
  // }
  return (
    <Container>
      <h3 className="healthy">Healthy Food</h3>
      <Input InputClicked={BuyButton}></Input>
      <p>{TextToshow}</p>
      <List item={ListItem}></List>
      <Error item={ListItem}></Error>
    </Container>
  );
}

export default App;
