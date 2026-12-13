const express = require('express');
const cors = require('cors');
const { randomUUID } = require('node:crypto');

const app = express();

app.use(cors());
app.use(express.json());

let tasks = [
  { id: 1, title: "Study React", completed: false },
  { id: 2, title: "Learn Express", completed: false },
  { id: 3, title: "Complete Assignment 1", completed: false }
];

// READ
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// CREATE
app.post('/api/tasks', (req, res) => {
  const { title } = req.body;

  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: "Title is required" });
  }

  const task = {
    id: randomUUID(),
    title: title.trim(),
    completed: false
  };

  tasks.push(task);
  res.status(201).json(task);
});

// UPDATE
app.patch('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => String(t.id) === req.params.id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  const { title, completed } = req.body;

  if (title !== undefined &&
      (typeof title !== 'string' || !title.trim())) {
    return res.status(400).json({ error: "Invalid title" });
  }

  if (completed !== undefined &&
      typeof completed !== 'boolean') {
    return res.status(400).json({ error: "Invalid status" });
  }

  if (title !== undefined) task.title = title.trim();
  if (completed !== undefined) task.completed = completed;

  res.json(task);
});

// DELETE
app.delete('/api/tasks/:id', (req, res) => {
  const index = tasks.findIndex(
    t => String(t.id) === req.params.id
  );

  if (index === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  tasks.splice(index, 1);
  res.status(204).end();
});

app.listen(3000, () => {
  console.log("Backend running on port 3000");
});