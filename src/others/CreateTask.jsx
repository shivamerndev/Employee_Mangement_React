import React, { useState } from "react";
import AllTask from "./AllTask";
// import { setItem } from "../utils/LocalStorage";

const CreateTask = ({ userData }) => {
  let formData = {
    active: false,
    completed: false,
    failed: false,
    newtask: true,
    taskTitle: "",
    taskDate: "",
    taskDescription: "",
    name: "",
    category: "",
  };

  const emp = JSON.parse(localStorage.getItem("employees"));

  const [form, setForm] = useState(formData);

  const submitHandler = (e) => {
    e.preventDefault();
    const findEmp = emp.filter(
      (e) => e.email.split("@").splice(0, 1) == form.name
    );
    findEmp[0].tasks.push(form);
    console.log(findEmp)
    localStorage.setItem("employees", JSON.stringify(emp));
    setForm(formData); // blank form.
  };

  return (
    <div className="w-1/2 h-full flex items-center justify-center py-6">
      <form
        onSubmit={(e) => submitHandler(e)}
        id="admininputs"
        className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-xl p-8 flex flex-col gap-4"
      >
        {/* Header */}
        <div className="mb-2">
          <h2 className="text-slate-800 text-2xl font-bold tracking-tight">Create New Task</h2>
          <p className="text-gray-500 text-sm mt-0.5">Fill in the details to assign a task</p>
        </div>

        {/* Task Title */}
        <div className="flex flex-col gap-1">
          <label className="text-gray-500 text-xs font-semibold uppercase tracking-widest">Task Title</label>
          <input
            required
            onChange={(e) => setForm({ ...form, taskTitle: e.target.value })}
            value={form.taskTitle}
            type="text"
            placeholder="e.g. Fix login bug"
            className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-slate-800 text-sm placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:bg-white transition-all duration-200"
          />
        </div>

        {/* Description */}
        <div className="flex flex-col gap-1">
          <label className="text-gray-500 text-xs font-semibold uppercase tracking-widest">Description</label>
          <textarea
            required
            onChange={(e) => setForm({ ...form, taskDescription: e.target.value })}
            value={form.taskDescription}
            name="description"
            rows={3}
            placeholder="Brief description of the task..."
            className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-slate-800 text-sm placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:bg-white transition-all duration-200 resize-none"
          />
        </div>

        {/* Date & Assign To — side by side */}
        <div className="flex gap-3">
          <div className="flex flex-col gap-1 flex-1">
            <label className="text-gray-500 text-xs font-semibold uppercase tracking-widest">Due Date</label>
            <input
              required
              onChange={(e) => setForm({ ...form, taskDate: e.target.value })}
              value={form.taskDate}
              type="date"
              className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-slate-800 text-sm focus:outline-none focus:border-purple-500 focus:bg-white transition-all duration-200"
            />
          </div>
          <div className="flex flex-col gap-1 flex-1">
            <label className="text-gray-500 text-xs font-semibold uppercase tracking-widest">Assign To</label>
            <input
              required
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              value={form.name}
              type="text"
              placeholder="username"
              className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-slate-800 text-sm placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:bg-white transition-all duration-200"
            />
          </div>
        </div>

        {/* Category */}
        <div className="flex flex-col gap-1">
          <label className="text-gray-500 text-xs font-semibold uppercase tracking-widest">Category</label>
          <input
            required
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            value={form.category}
            type="text"
            placeholder="e.g. Development, Design, QA"
            className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-slate-800 text-sm placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:bg-white transition-all duration-200"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="mt-2 w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-500 hover:from-violet-500 hover:to-purple-400 active:scale-95 transition-all duration-200 text-white font-semibold text-sm tracking-wide shadow-lg shadow-purple-500/30 cursor-pointer"
        >
          + Create Task
        </button>
      </form>
    </div>
  );
};

export default CreateTask;
