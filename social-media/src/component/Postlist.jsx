import React, { useContext } from "react";
import Card from "./Card";
import { PostList as PostListData } from "../store/post-list-store";

const Postlist = () => {
  const { postList } = useContext(PostListData);
  //her we pass the object named as postlist data
  return (
    <>
      {postList.map((post) => (
        <Card key={post.id} post={post} />
      ))}
    </>
  );
};

export default Postlist;
