//-> Summary in here you first of all you pass the data in the create context after that you pass the createcontext data in the provider as a value.add post and delete post here the method to do some tasks and the  PostList is where we declare the current value of the webpage
//
//syntax-> const[state,dispatch] = useReducer(reducer function,initial value or)
//

import { createContext, useReducer } from "react";

export const PostList = createContext({
  postList: [],
  addPost: () => {},
  deletePost: () => {},
});

const postListReduce = (currPostList, action) => {
  return currPostList;
};

const PostListprovider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(
    postListReduce,
    DEFAULT_POST_LIST
  );
  const addPost = () => {};

  const deletePost = () => {};
  return (
    <PostList.Provider
      // value={{ postList: postList, addPost: addPost, deletePost: deletePost }}
      value={{ postList, addPost, deletePost }}
    >
      {children}
    </PostList.Provider>
  );
};
const DEFAULT_POST_LIST = [
  {
    id: "1",
    title: "Going to village",
    body: "after a long time i go to my village for the cause of vacation",
    reaction: 4,
    userId: "user-90",
    tags: ["#vaction", "#exam over", "#enjoying"],
  },
  {
    id: "6",
    title: "Going to village",
    body: "after a long time i go to my village for the cause of vacation",
    reaction: 4,
    userId: "user-90",
    tags: ["#vaction", "#exam over", "#enjoying"],
  },
];

export default PostListprovider;
