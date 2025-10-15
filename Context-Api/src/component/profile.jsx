import React from "react";
import Login from "./login";

const Profile = ({ FromList }) => {
  return (
    <>
      <Login List={Fromlist}></Login>
      {FromList}
    </>
  );
};

export default Profile;
