import React from "react";
import Header from "../../others/Header";
import AllTask from "../../others/AllTask";
import CreateTask from "../../others/CreateTask";

const AdminDashboard = ({ data, users, logout }) => {

  return (
    <div className="h-10/12 w-full">
      <Header logout={logout} data={data} />
       <div className="flex items-center h-full justify-between pl-12 w-full">
      <CreateTask userData={users} />
      <AllTask data={users} />
    </div></div>
  );
};

export default AdminDashboard;
