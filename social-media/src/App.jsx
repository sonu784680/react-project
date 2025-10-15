import "./App.css";
import Footer from "./component/Footer";
import Header from "./component/header";
import Sidebar from "./component/Sidebar";
import "bootstrap/dist/css/bootstrap.min.css";
import Post from "./component/Post";
import Card from "./component/Card";
import Postlist from "./component/Postlist";
import { useState } from "react";
import PostListprovider from "./store/post-list-store";

function App() {
  const [selectedTab, setSelectedTab] = useState("");
  return (
    <PostListprovider>
      <div className="app-container">
        <Sidebar
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
        ></Sidebar>
        <div className="content">
          <Header></Header>
          {selectedTab === "Home" ? <Postlist></Postlist> : <Post></Post>}
          <Footer></Footer>
        </div>
      </div>
    </PostListprovider>
  );
}

export default App;
