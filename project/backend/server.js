const express = require('express');
const cors = require('cors');
const { randomUUID } = require('node:crypto');

const app = express();

app.use(cors());
app.use(express.json());

let users = [
  {
    id: "u-1",
    username: "student",
    password: "123",
    name: "Student",
    email: "student@aitu.edu"
  }
];

let tasks = [
  { id: "t-1", userId: "u-1", title: "Study React", completed: false },
  { id: "t-2", userId: "u-1", title: "Learn Express", completed: false },
  { id: "t-3", userId: "u-1", title: "Complete Assignment 1", completed: false }
];

function toSafeUser(user) {
  const copy = { ...user };
  delete copy.password;
  return copy;
}

// REGISTER
app.post('/api/auth/register', (req, res) => {
  const { username, password, name, email } = req.body;

  if (!username?.trim() || !password?.trim() || !name?.trim()) {
    return res.status(400).json({ error: "Username, password, and name are required" });
  }

  const exists = users.some(
    u => u.username.toLowerCase() === username.trim().toLowerCase()
  );

  if (exists) {
    return res.status(409).json({ error: "Username already taken" });
  }

  const newUser = {
    id: randomUUID(),
    username: username.trim(),
    password: password.trim(),
    name: name.trim(),
    email: email?.trim() || ""
  };

  users.push(newUser);
  res.status(201).json(toSafeUser(newUser));
});

// LOGIN
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;

  if (!username?.trim() || !password?.trim()) {
    return res.status(400).json({ error: "Username and password are required" });
  }

  const user = users.find(
    u =>
      u.username.toLowerCase() === username.trim().toLowerCase() &&
      u.password === password.trim()
  );

  if (!user) {
    return res.status(401).json({ error: "Invalid username or password" });
  }

  res.json(toSafeUser(user));
});

// UPDATE PROFILE
app.patch('/api/auth/profile/:id', (req, res) => {
  const user = users.find(u => String(u.id) === req.params.id);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  const { name, email } = req.body;

  if (name !== undefined && (typeof name !== 'string' || !name.trim())) {
    return res.status(400).json({ error: "Name cannot be empty" });
  }

  if (email !== undefined && typeof email !== 'string') {
    return res.status(400).json({ error: "Invalid email format" });
  }

  if (name !== undefined) user.name = name.trim();
  if (email !== undefined) user.email = email.trim();

  res.json(toSafeUser(user));
});

// READ TASKS
app.get('/api/tasks', (req, res) => {
  const { userId } = req.query;

  if (!userId) {
    return res.status(400).json({ error: "userId is required" });
  }

  const userTasks = tasks.filter(t => String(t.userId) === String(userId));
  res.json(userTasks);
});

// CREATE TASK
app.post('/api/tasks', (req, res) => {
  const { title, userId } = req.body;

  if (!userId) {
    return res.status(400).json({ error: "userId is required" });
  }

  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: "Title is required" });
  }

  const task = {
    id: randomUUID(),
    userId: String(userId),
    title: title.trim(),
    completed: false
  };

  tasks.push(task);
  res.status(201).json(task);
});

// UPDATE TASK
app.patch('/api/tasks/:id', (req, res) => {
  const { title, completed, userId } = req.body;
  const task = tasks.find(
    t => String(t.id) === req.params.id && (!userId || String(t.userId) === String(userId))
  );

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  if (title !== undefined && (typeof title !== 'string' || !title.trim())) {
    return res.status(400).json({ error: "Invalid title" });
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    return res.status(400).json({ error: "Invalid status" });
  }

  if (title !== undefined) task.title = title.trim();
  if (completed !== undefined) task.completed = completed;

  res.json(task);
});

// DELETE TASK
app.delete('/api/tasks/:id', (req, res) => {
  const { userId } = req.query;
  const index = tasks.findIndex(
    t => String(t.id) === req.params.id && (!userId || String(t.userId) === String(userId))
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