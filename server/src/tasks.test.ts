import assert from "node:assert/strict";
import { test } from "node:test";

import { TaskStore } from "./tasks.js";

test("adds and lists tasks in creation order", () => {
  const store = new TaskStore();
  const first = store.add("first");
  const second = store.add("second");

  const titles = store.list().map((t) => t.title);
  assert.deepEqual(titles, ["first", "second"]);
  assert.equal(first.completed, false);
  assert.notEqual(first.id, second.id);
});

test("rejects empty titles", () => {
  const store = new TaskStore();
  assert.throws(() => store.add("   "), /must not be empty/);
});

test("toggles completion state", () => {
  const store = new TaskStore();
  const task = store.add("toggle me");

  assert.equal(store.toggle(task.id)?.completed, true);
  assert.equal(store.toggle(task.id)?.completed, false);
  assert.equal(store.toggle("missing"), undefined);
});

test("removes tasks", () => {
  const store = new TaskStore();
  const task = store.add("remove me");

  assert.equal(store.remove(task.id), true);
  assert.equal(store.remove(task.id), false);
  assert.deepEqual(store.list(), []);
});
