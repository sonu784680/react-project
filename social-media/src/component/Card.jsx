import { MdDelete } from "react-icons/md";
import React from "react";

const Card = ({ post }) => {
  return (
    <div>
      <div className="card post-card" style={{ width: "30rem" }}>
        <div className="card-body">
          <h5 className="card-title">{post.title}</h5>
          <p className="card-text">{post.body}</p>
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            <MdDelete />
          </span>
          {post.tags.map((tag) => (
            <span className="badge text-bg-primary hashtag">{tag}</span>
          ))}
          <div className="alert alert-success reaction" role="alert">
            this post has been reacted by {post.reaction} people
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
