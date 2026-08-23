import { useEffect, useMemo, useState } from "react";

import {
  createTask,
  deleteTask,
  fetchTasks,
  toggleTask,
  type Task,
} from "./api";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTasks()
      .then(setTasks)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const remaining = useMemo(
    () => tasks.filter((t) => !t.completed).length,
    [tasks],
  );

  async function handleAdd(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      return;
    }
    try {
      const created = await createTask(trimmed);
      setTasks((prev) => [...prev, created]);
      setTitle("");
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function handleToggle(id: string) {
    try {
      const updated = await toggleTask(id);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <main className="app">
      <section className="card">
        <header className="header">
          <h1>Task Manager</h1>
          <p className="subtitle">
            {loading
              ? "Loading tasks…"
              : `${remaining} of ${tasks.length} remaining`}
          </p>
        </header>

        <form className="add-form" onSubmit={handleAdd}>
          <input
            aria-label="New task"
            className="input"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button className="add-button" type="submit">
            Add
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        <ul className="task-list">
          {tasks.map((task) => (
            <li
              key={task.id}
              className={`task ${task.completed ? "completed" : ""}`}
            >
              <label className="task-label">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggle(task.id)}
                />
                <span className="task-title">{task.title}</span>
              </label>
              <button
                aria-label={`Delete ${task.title}`}
                className="delete-button"
                onClick={() => handleDelete(task.id)}
              >
                ✕
              </button>
            </li>
          ))}
          {!loading && tasks.length === 0 && (
            <li className="empty">No tasks yet — add your first one above.</li>
          )}
        </ul>
      </section>
    </main>
  );
}
