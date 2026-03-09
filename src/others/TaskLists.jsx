import React from "react";
import TaskListNumbers from "./TaskListNumbers";

const TaskLists = ({ tasks }) => {

  const taskStats = [
    { h1: "New Tasks", bg: "linear-gradient(135deg,#f43f5e,#be123c)", num: tasks.filter((t) => t.newTask).length },
    { h1: "Accepted", bg: "linear-gradient(135deg,#10b981,#065f46)", num: tasks.filter((t) => t.active).length },
    { h1: "Completed", bg: "linear-gradient(135deg,#7c3aed,#4c1d95)", num: tasks.filter((t) => t.completed).length },
    { h1: "Failed", bg: "linear-gradient(135deg,#f59e0b,#92400e)", num: tasks.filter((t) => t.failed).length },
  ];

  return (
    <>
    <h1 className="text-2xl font-bold mt-6 mx-6  bg-orange-950 text-center  w-fit px-8 py-1 rounded-md ">Task Status</h1>
    <div className="w-full flex gap-4 h-1/4 px-6 mt-6 mb-12">
      {taskStats.map((stat, index) => (
        <TaskListNumbers key={index} bg={stat.bg} num={stat.num} h1={stat.h1} />
      ))}
    </div>
        </>
  );
};

export default TaskLists;
