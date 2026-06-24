import Task from "../models/Task.js";

export async function listTasks(_req, res) {
  const tasks = await Task.find().sort({ createdAt: -1 });
  res.json(tasks);
}

export async function createTask(req, res) {
  try {
    const task = await Task.create({ title: req.body.title });
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateTask(req, res) {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { done: req.body.done },
    { new: true }
  );
  if (!task) return res.status(404).json({ error: "Not found" });
  res.json(task);
}

export async function deleteTask(req, res) {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ error: "Not found" });
  res.status(204).end();
}
