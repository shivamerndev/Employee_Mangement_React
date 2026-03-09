import React, { useEffect, useState } from "react";

const Card = ({ bg, title, description, date, category, data, obj, updateTasks }) => {
  
  const [task, setTask] = useState(obj); // Maintain local state for task

  useEffect(() => {
    if (task?.newtask) {
      const updatedTask = { ...task, active: true, newtask: false };
      setTask(updatedTask);
      updateTasks(updatedTask); // Update task in parent component
    }
  }, [task, data]); // Dependencies added for reactivity

  return (
    <div
      style={{ backgroundImage: bg }}
      className="rounded-2xl shrink-0 w-72 min-h-52 p-5 flex flex-col justify-between
                 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300
                 border border-white/10 backdrop-blur-sm relative overflow-hidden"
    >
      {/* Subtle shine overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none rounded-2xl" />

      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-widest bg-white/20 text-white px-3 py-1 rounded-full border border-white/25 capitalize">
          {category}
        </span>
        <span className="text-xs text-white/60 font-medium">{date}</span>
      </div>

      {/* Title & Description */}
      <div className="flex-1">
        <h2 className="text-xl font-bold capitalize text-white leading-tight mb-2 drop-shadow">
          {title}
        </h2>
        <p className="text-sm text-white/75 font-normal whitespace-pre-wrap leading-5 line-clamp-3">
          {description}
        </p>
      </div>

      {/* Action Buttons — Active */}
      {task?.active && (
        <div className="flex gap-3 mt-5">
          <button
            onClick={() => {
              const updatedTask = { ...task, completed: true, active: false };
              setTask(updatedTask);
              updateTasks(updatedTask);
            }}
            className="flex-1 py-2 rounded-xl text-sm font-semibold text-white
                       bg-green-500/80 hover:bg-green-500 border border-green-400/40
                       backdrop-blur-sm transition-all duration-200 hover:scale-[1.03] active:scale-95 cursor-pointer"
          >
            ✓ Complete
          </button>
          <button
            onClick={() => {
              const updatedTask = { ...task, failed: true, active: false };
              setTask(updatedTask);
              updateTasks(updatedTask);
            }}
            className="flex-1 py-2 rounded-xl text-sm font-semibold text-white
                       bg-red-500/80 hover:bg-red-500 border border-red-400/40
                       backdrop-blur-sm transition-all duration-200 hover:scale-[1.03] active:scale-95 cursor-pointer"
          >
            ✕ Fail
          </button>
        </div>
      )}

      {/* Accept Button — New Task */}
      {task?.newtask && (
        <div className="mt-5">
          <button
            onClick={() => {
              const updatedTask = { ...task, active: true, newtask: false };
              setTask(updatedTask);
              updateTasks(updatedTask);
            }}
            className="w-full py-2 rounded-xl text-sm font-semibold text-white
                       bg-blue-500/80 hover:bg-blue-500 border border-blue-400/40
                       backdrop-blur-sm transition-all duration-200 hover:scale-[1.02] active:scale-95 cursor-pointer"
          >
            🚀 Accept Task
          </button>
        </div>
      )}

      {/* Status — Completed */}
      {task?.completed && (
        <div className="mt-5 flex items-center justify-center gap-2 bg-green-500/70 border border-green-400/40 rounded-xl py-2 px-3">
          <span className="text-lg">✔</span>
          <span className=" text-sm font-semibold">Task Completed</span>
        </div>
      )}

      {/* Status — Failed */}
      {task?.failed && (
        <div className="mt-5 flex items-center justify-center gap-2 bg-red-600/60 border border-red-300/80 rounded-xl py-2 px-3">
          <span className="text-lg">✖</span>
          <span className="text-sm font-semibold">Task Failed</span>
        </div>
      )}
    </div>
  );
};

export default Card;
