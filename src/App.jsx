import React from "react";
import Header from "./Header";
import UserList from "./UserList";

const App = () => {

  const appStyle = {
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f4f6f8",
    minHeight: "100vh",
    padding: "20px"
  };

  return (
    <div style={appStyle}>
      <Header />
      <UserList />
    </div>
  );
};

export default App;
