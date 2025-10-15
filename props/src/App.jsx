import "bootstrap/dist/css/bootstrap.css";
import "./App.css";
import List from "./component/List";
import Error from "./component/Error";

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
  return (
    <>
      <h3 className="healthy">Healthy Food</h3>
      <List item={ListItem}></List>
      <Error item={ListItem}></Error>
    </>
  );
}

export default App;
