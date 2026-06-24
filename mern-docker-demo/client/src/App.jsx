import React, { useEffect, useState } from "react";
import { getTasks, addTask, deleteTask } from "./api";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  async function refresh() {
    setTasks(await getTasks());
  }
  useEffect(() => {
    refresh();
  }, []);

  async function handleAdd(e) {
    e.preventDefault();
    if (!title.trim()) return;
    await addTask(title.trim());
    setTitle("");
    refresh();
  }

  async function handleDelete(id) {
    await deleteTask(id);
    refresh();
  }

  return (
    <div style={{ maxWidth: 480, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>MERN + Docker Demo</h1>
      <form onSubmit={handleAdd} style={{ display: "flex", gap: 8 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New task..."
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {tasks.map((t) => (
          <li key={t._id} style={{ display: "flex", justifyContent: "space-between" }}>
            <span>{t.title}</span>
            <button onClick={() => handleDelete(t._id)}>delete</button>
          </li>
        ))}
      </ul>
      {tasks.length === 0 && <p>No tasks yet — add one above.</p>}
    </div>
  );
}
