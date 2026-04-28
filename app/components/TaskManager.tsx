"use client";

import { createClient } from "@/lib/supabase-client";
import React, { useState } from "react";

interface Task {
  id: number;
  title: string;
  desc: string;
}

const TaskManager = () => {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Complete the project",
      desc: "Complete the project at hand",
    },
    { id: 2, title: "Review code", desc: "Review the codes on Github" },
    {
      id: 3,
      title: "Write documentation",
      desc: "Write the documentation for project 1",
    },
  ]);

  const [newTask, setNewTask] = useState({ title: "", desc: "" });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (newTask.title.trim() !== "") {
      const { error } = await createClient().from("tasks").insert(newTask);
      if (error) {
        console.log("Error:", error);
        return;
      }

      setTasks([...tasks, { ...newTask, id: tasks.length + 1 }]);
      setNewTask({ title: "", desc: "" });
    }
  };

  return (
    <div className="w-full max-w-3xl bg-white dark:bg-gray-800 p-6 rounded shadow">
      <form
        action=""
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 items-start lg:flex-row lg:items-start md:flex-row md:items-start sm:flex-col p-4"
      >
        <input
          type="text"
          placeholder="Add a new task..."
          value={newTask.title}
          onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          className="w-full border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="text"
          placeholder="Add description..."
          value={newTask.desc}
          onChange={(e) => setNewTask({ ...newTask, desc: e.target.value })}
          className="w-full border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="submit"
          value="Add Task"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        />
      </form>

      <section className="mt-6">
        <h2 className="text-2xl font-bold ">Your Tasks</h2>
        <ul className="space-y-2">
          <section className="flex flex-col gap-4">
            {tasks && tasks.length > 0 ? (
              tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex flex-row justify-center items-center"
                >
                  <div className="flex flex-col p-4 bg-gray-100 rounded shadow w-full">
                    <h3 className=" font-bold">{task.title}</h3>
                    <p className="text-[#4f4e4e]">{task.desc}</p>
                  </div>
                  <button className="p-4 bg-green-500 hover:bg-green-700 text-white font-bold px-4 w-fit ">
                    Edit
                  </button>
                  <button className="p-4 bg-blue-500 hover:bg-blue-700 text-white font-bold px-4 w-fit ">
                    Delete
                  </button>
                </div>
              ))
            ) : (
              <li className="p-4 bg-gray-100 rounded shadow">
                No tasks to display.
              </li>
            )}
          </section>
        </ul>
      </section>
    </div>
  );
};

export default TaskManager;
