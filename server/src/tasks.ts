import { randomUUID } from "node:crypto";

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

/**
 * In-memory task store. Kept intentionally simple so the demo app has no
 * external database dependency while still exercising a real create/read/
 * update/delete flow end to end.
 */
export class TaskStore {
  private tasks = new Map<string, Task>();

  list(): Task[] {
    return [...this.tasks.values()].sort((a, b) =>
      a.createdAt.localeCompare(b.createdAt),
    );
  }

  add(title: string): Task {
    const trimmed = title.trim();
    if (!trimmed) {
      throw new Error("Task title must not be empty");
    }
    const task: Task = {
      id: randomUUID(),
      title: trimmed,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    this.tasks.set(task.id, task);
    return task;
  }

  toggle(id: string): Task | undefined {
    const task = this.tasks.get(id);
    if (!task) {
      return undefined;
    }
    task.completed = !task.completed;
    return task;
  }

  remove(id: string): boolean {
    return this.tasks.delete(id);
  }
}
