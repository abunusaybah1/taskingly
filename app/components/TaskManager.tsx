"use client";

import { createClient } from "@/lib/supabase-client";
import React, { useEffect, useState } from "react";

interface Task {
  id: number;
  title: string;
  desc: string;
  created_at: string;
}

const TaskManager = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState({ title: "", desc: "" });
  const [refresh, setRefresh] = useState(0);
  const [showUpdate, setShowUpdate] = useState(false);
  const [editTask, setEditTask] = useState<Task>({} as Task);

  const handleAdd = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (newTask.title.trim() !== "" && newTask.desc.trim() !== "") {
      const { error } = await createClient().from("tasks").insert(newTask);
      if (error) {
        console.log("Error:", error);
        return;
      }
      setNewTask({ ...tasks, title: "", desc: "" });
      setRefresh(refresh + 1);
    }
  };

  const handleDelete = async (id: number) => {
    const { error } = await createClient().from("tasks").delete().eq("id", id);

    if (error) {
      console.error("Error deleting task:", error);
      return;
    }
    setRefresh(refresh + 1);
  };

  const openUpdate = (task: Task) => {
    setShowUpdate(true);
    setEditTask(task);
  };

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (editTask.title.trim() !== "" && editTask.desc.trim() !== "") {
      const { error } = await createClient()
        .from("tasks")
        .update(editTask)
        .eq("id", editTask.id);
      if (error) {
        console.log("Error:", error);
        return;
      }
      setEditTask({ ...editTask, title: "", desc: "" });
      setRefresh(refresh + 1);
    }

    setShowUpdate(false);
  };

  useEffect(() => {
    const handleFetchTasks = async () => {
      const { data, error } = await createClient()
        .from("tasks")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.log("Error fetching tasks:", error);
        return;
      }

      setTasks(data);
      console.log("Fetched tasks:", data);
    };
    handleFetchTasks();
    console.log("useEffect called, fetching tasks...");
  }, [refresh]);

  return (
    <div className="w-full max-w-3xl bg-white dark:bg-gray-800 p-6 shadow">
      <form
        action=""
        onSubmit={handleAdd}
        className="flex flex-col gap-4 items-start p-4"
      >
        <input
          type="text"
          placeholder="Add a new task..."
          value={newTask.title}
          onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          className="w-full border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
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
        <h2 className="text-2xl font-bold mb-4">Your Tasks</h2>

        <section className="flex flex-col gap-4 h-full">
          {tasks && tasks.length > 0 ? (
            tasks.map((task) => (
              <div
                key={task.id}
                className="flex flex-row justify-center items-stretch"
              >
                <div className="flex flex-col p-4 bg-gray-100 rounded-none shadow w-full">
                  <h3 className=" font-bold">{task.title}</h3>
                  <p className="text-[#4f4e4e]">{task.desc}</p>
                </div>
                <button
                  className="p-4 bg-green-500 hover:bg-green-700 text-white font-bold px-4 w-fit"
                  onClick={() => openUpdate(task)}
                >
                  Edit
                </button>
                <button
                  className="p-4 bg-blue-500 hover:bg-blue-700 text-white font-bold px-4 w-fit "
                  onClick={() => handleDelete(task.id)}
                >
                  Delete
                </button>
              </div>
            ))
          ) : (
            <p className="p-4 bg-gray-100 rounded shadow">
              No task to display.
            </p>
          )}
          {showUpdate && (
            <div className="top-0 left-0 fixed w-full h-full p-12 bg-gray-500 bg-opacity-50 flex items-center justify-center">
              <form
                action=""
                onSubmit={handleUpdate}
                className="relative top-0 flex flex-col gap-4 items-start p-4 bg-white rounded shadow w-full max-w-md"
              >
                <span
                  className="self-end font-bold text-gray-500 hover:text-gray-700 cursor-pointer"
                  onClick={() => setShowUpdate(false)}
                >
                  X
                </span>
                <input
                  type="text"
                  placeholder="Edit title..."
                  value={editTask.title}
                  onChange={(e) =>
                    setEditTask({ ...editTask, title: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <textarea
                  placeholder="Edit description..."
                  value={editTask.desc}
                  onChange={(e) =>
                    setEditTask({ ...editTask, desc: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="submit"
                  value="Update Task"
                  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                />
              </form>
            </div>
          )}
        </section>
      </section>
    </div>
  );
};

export default TaskManager;
