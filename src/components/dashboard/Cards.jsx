import React, { useEffect, useState } from "react";
import Card from "./Card";
import { taskCountUpdate } from "../../utils/LocalStorage";

const Cards = ({ data }) => {

  const [tasks, setTasks] = useState(data.tasks || []);

  // Function to update task inside `tasks` array and localStorage
  const updateTasks = (updatedTask) => {
    const updatedTasks = tasks.map((task) =>
      task.taskTitle === updatedTask.taskTitle ? updatedTask : task
    );
    setTasks(updatedTasks);
    const loginuser = JSON.parse(localStorage.getItem('loggedInUser'));
    // console.log(loginuser && loginuser.data.tasks)
    localStorage.setItem("loggedInUser", JSON.stringify({ ...loginuser, data: { ...data, tasks: updatedTasks } }));
    let loggeduser = JSON.parse(localStorage.getItem('loggedInUser'))
    let emps = JSON.parse(localStorage.getItem("employees"))
    console.log(emps, loggeduser.data)
    let updatedEmps = emps.map(e => {
      if (e.id == loggeduser.data.id) {
        return { ...e, tasks: updatedTasks }
      }
      return e
    })
    taskCountUpdate()
    localStorage.setItem("employees", JSON.stringify(updatedEmps))
  };

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("employees"));
    const emp = savedTasks.find((e) => e.id == data.id)
    if (emp) {
      setTasks(emp.tasks);
    }
  }, []);

  const bgColors = [
    "linear-gradient(135deg, #7c3aed, #db2777)",   // violet → pink
    "linear-gradient(135deg, #06b6d4, #2563eb)",   // cyan → blue
    "linear-gradient(135deg, #f97316, #e11d48)",   // orange → rose
    "linear-gradient(135deg, #10b981, #0891b2)",   // emerald → teal
  ];

  return (
    <div className="px-6">
      <h1 className="text-2xl font-bold mb-4 text-center  bg-purple-950 w-fit px-8 py-1 rounded-md ">All Tasks</h1>
      <div className="w-full py-2  h-fit flex gap-4  whitespace-nowrap overflow-x-auto items-center">
        {tasks.map((task, index) => <Card key={index}
          bg={bgColors[index % bgColors.length]} // Cycle colors
          title={task.taskTitle}
          description={task.taskDescription}
          date={task.taskDate}
          category={task.category}
          obj={task}
          data={data}
          updateTasks={updateTasks} // Pass function to child
        />
        )}
      </div>
    </div>
  );
};

export default Cards;
