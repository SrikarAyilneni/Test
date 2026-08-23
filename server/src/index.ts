import cors from "cors";
import express from "express";

import { TaskStore } from "./tasks.js";

const app = express();
app.use(cors());
app.use(express.json());

const store = new TaskStore();
store.add("Explore the Cloud Agent environment");
store.add("Run the app end to end");

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

app.get("/api/tasks", (_req, res) => {
  res.json(store.list());
});

app.post("/api/tasks", (req, res) => {
  try {
    const task = store.add(String(req.body?.title ?? ""));
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

app.post("/api/tasks/:id/toggle", (req, res) => {
  const task = store.toggle(req.params.id);
  if (!task) {
    res.status(404).json({ error: "Task not found" });
    return;
  }
  res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  const removed = store.remove(req.params.id);
  if (!removed) {
    res.status(404).json({ error: "Task not found" });
    return;
  }
  res.status(204).end();
});

const port = Number(process.env.PORT ?? 3001);
app.listen(port, () => {
  console.log(`API server listening on http://localhost:${port}`);
});
