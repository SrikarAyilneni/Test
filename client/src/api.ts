export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

const BASE = "/api";

export async function fetchTasks(): Promise<Task[]> {
  const res = await fetch(`${BASE}/tasks`);
  if (!res.ok) {
    throw new Error("Failed to load tasks");
  }
  return res.json();
}

export async function createTask(title: string): Promise<Task> {
  const res = await fetch(`${BASE}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) {
    throw new Error("Failed to create task");
  }
  return res.json();
}

export async function toggleTask(id: string): Promise<Task> {
  const res = await fetch(`${BASE}/tasks/${id}/toggle`, { method: "POST" });
  if (!res.ok) {
    throw new Error("Failed to toggle task");
  }
  return res.json();
}

export async function deleteTask(id: string): Promise<void> {
  const res = await fetch(`${BASE}/tasks/${id}`, { method: "DELETE" });
  if (!res.ok) {
    throw new Error("Failed to delete task");
  }
}
