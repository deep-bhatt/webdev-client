"use client";

import { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";
import * as client from "./client";

export default function Todos() {
  const [todos, setTodos] = useState<client.Todo[]>([]);
  const [title, setTitle] = useState("Learn Mongoose");
  const [message, setMessage] = useState("");

  const findAll = async () => {
    const all = await client.fetchTodos();
    setTodos(all);
    setMessage(`Retrieved ${all.length} todos`);
  };

  const findCompleted = async () => {
    const done = await client.fetchTodos(true);
    setTodos(done);
    setMessage(`Completed: ${done.length}`);
  };

  const createTodo = async () => {
    if (!title.trim()) return;
    await client.createTodo({ title, completed: false });
    await findAll();
  };

  const saveTodo = async (todo: client.Todo) => {
    await client.updateTodo(todo);
    setTodos(todos.map((t) => (t._id === todo._id ? todo : t)));
  };

  const removeTodo = async (todoId: string) => {
    await client.deleteTodo(todoId);
    await findAll();
  };

  useEffect(() => {
    const load = async () => {
      try {
        setTodos(await client.fetchTodos());
      } catch {
        setMessage("Could not reach the server");
      }
    };
    load();
  }, []);

  return (
    <div id="wd-lab6-todos">
      <h3>Persistent Todos</h3>
      <div className="mb-2 flex flex-wrap gap-2">
        <button
          type="button"
          id="wd-lab6-fetch-todos"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          onClick={findAll}
        >
          Find all
        </button>
        <button
          type="button"
          id="wd-lab6-fetch-completed"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          onClick={findCompleted}
        >
          Find completed
        </button>
        <button
          type="button"
          id="wd-lab6-create-todo"
          className="rounded bg-green-600 px-3 py-1.5 text-sm text-white"
          onClick={createTodo}
        >
          Create
        </button>
      </div>
      <input
        id="wd-lab6-todo-title"
        className="mb-2 rounded border border-neutral-300 px-2 py-1"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <div id="wd-lab6-todo-message" className="mb-2 text-sm text-neutral-600">
        {message}
      </div>
      <ul className="mb-2 max-w-lg">
        {todos.map((todo) => (
          <li key={todo._id} className="flex items-center gap-2 border-b border-neutral-200 py-1">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={(e) => saveTodo({ ...todo, completed: e.target.checked })}
            />
            <input
              className="flex-1 rounded border border-transparent px-1 hover:border-neutral-300"
              defaultValue={todo.title}
              onBlur={(e) => {
                if (e.target.value !== todo.title) saveTodo({ ...todo, title: e.target.value });
              }}
            />
            <FaTrash
              className="cursor-pointer text-red-600"
              onClick={() => removeTodo(todo._id)}
            />
          </li>
        ))}
      </ul>
      <a id="wd-lab6-todos-link" className="text-blue-700 underline" href={client.TODOS_API}>
        Open /lab6/todos
      </a>
      <hr />
    </div>
  );
}
