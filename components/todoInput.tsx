"use client";
import { useEffect, useState } from "react";
import { TodoList } from "./todoList";

export type Todo = {
  _id: string;
  text: string;
  completed: boolean;
  __v?: number;
};

export function TodoInput() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data.data));
  }, []);

  async function handleSubmit() {
    if (!task.trim()) return;

    const tempId = Date.now().toString();

    const newTodo = {
      _id: tempId,
      text: task,
      completed: false,
    };
    try {
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: task }),
      });

      const data = await res.json();
      setTodos((prev) => [...prev, data.data]);
    } catch (error) {
      console.log("Error:", error);
    }
    setTask("");
  }

  return (
    <div className="flex items-center justify-center flex-col">
      <div className="flex flex-col items-center justify-around gap-4 border p-4 border-gray-500">
        <textarea
          className="w-[44rem] px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-black"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />{" "}
        <button
          disabled={!task}
          className={`
            ${task ? "bg-gray-200 text-black" : "bg-gray-300 text-gray-500 cursor-not-allowed"}
            w-24 h-10 text-md `}
          onClick={handleSubmit}
        >
          Submit
        </button>
      </div>
      <div className="mt-12 p-4 w-lvh">
        <TodoList todos={todos} setTodos={setTodos} />
      </div>
    </div>
  );
}
